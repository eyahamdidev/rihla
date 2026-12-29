/*
 * Le Bibliothécaire — extractive RAG over the official CNP books.
 *
 * No language model writes the answer. We retrieve the best chunk of the
 * book (BM25), then quote the sentences of that chunk that match the
 * question. If nothing in the book matches, the librarian says so.
 */

export interface Corpus {
  book: string;
  lang: string;
  chunks: [number, string][];
}

export interface RagResult {
  found: boolean;
  quote: string;
  page: number;
  book: string;
  lang: string;
  matched: string[];
  steps?: { text: string; formula?: string }[];
  solution?: string;
}

interface Doc {
  page: number;
  text: string;
  tf: Map<string, number>;
  len: number;
  tokens: Map<string, number>;
}

interface Index {
  book: string;
  lang: string;
  docs: Doc[];
  df: Map<string, number>;
  avgdl: number;
}

// @ts-ignore - import.meta.glob is a Vite feature
const loaders = import.meta.glob<Corpus>('../data/corpus/*.json', { import: 'default' });

const STOP = new Set(
  (
    // French
    'le la les un une des de du d et ou a au aux ce cette ces cet est sont etre pour par sur dans que qui quoi dont avec sans son sa ses leur leurs il elle on nous vous je tu ne pas plus se y l j qu c n s me te lui en fait comme mais si tout tous toute toutes aussi tres bien peu etre ete avoir ont ai as avez avons avez fait faire dit ' +
    // English
    'the an of and to in is are was were be been being for on with as by at from that this these those it its his her their they we you i not or but if do does did have has had can could will would should about into over than then them there here what which who whom how why when where ' +
    // Arabic (normalised and without the article)
    'من في علي الي عن مع هذا هذه هذين التي الذي الذين اللذين كان كانت يكون تكون ما لا ان او ثم هو هي هم هن نحن انت انت انا قد لم لن كل بعض غير بين عند منذ حتي الا اما بل كما كذلك حيث كيف لماذا متي اين هل نعم يا اي وكذلك وهو وهي فلما لما ذلك تلك هنا هناك ' +
    // extra stripped forms
    'تي ذي لتي لذي ك ذ لك'
  ).split(/\s+/),
);

const DIACRITICS = /[\u064B-\u0652\u0670\u0640\u06D6-\u06ED]/g;

export function normalise(s: string): string {
  return s
    .toLowerCase()
    .replace(DIACRITICS, '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/[ىئ]/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ة/g, 'ه');
}

function stem(t: string): string {
  if (/[\u0600-\u06FF]/.test(t)) {
    return t.length > 4 ? t.replace(/^ال/, '') : t;
  }
  return t;
}

export function tokenize(s: string): string[] {
  const cut = s
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[\u061F\u060C\u061B\u00AB\u00BB]/g, ' ');
  const out: string[] = [];
  for (const raw of normalise(cut).split(/[^a-z0-9\u0600-\u06FF]+/)) {
    if (raw.length < 2) continue;
    const t = stem(raw);
    if (t.length < 2 || STOP.has(t)) continue;
    out.push(t);
  }
  return out;
}

function makeIndex(corpus: Corpus): Index {
  const df = new Map<string, number>();
  const docs: Doc[] = [];
  let total = 0;
  for (const [page, text] of corpus.chunks) {
    const tokens = tokenize(text);
    const tf = new Map<string, number>();
    for (const t of tokens) tf.set(t, (tf.get(t) ?? 0) + 1);
    tf.forEach((_, term) => df.set(term, (df.get(term) ?? 0) + 1));
    total += tokens.length;
    docs.push({ page, text, tf, len: tokens.length, tokens: tf });
  }
  return { book: corpus.book, lang: corpus.lang, docs, df, avgdl: docs.length ? total / docs.length : 1 };
}

const corpusCache = new Map<string, Promise<Corpus | null>>();
const indexCache = new Map<string, Index>();

function corpusPath(subjectId: string): string | undefined {
  return Object.keys(loaders).find((k) => k.endsWith(`/${subjectId}.json`));
}

export function hasCorpus(subjectId: string): boolean {
  return corpusPath(subjectId) !== undefined;
}

export async function loadIndex(subjectId: string): Promise<Index | null> {
  const cached = indexCache.get(subjectId);
  if (cached) return cached;
  const path = corpusPath(subjectId);
  if (!path) return null;
  let p = corpusCache.get(subjectId);
  if (!p) {
    p = loaders[path]().catch(() => null) as Promise<Corpus | null>;
    corpusCache.set(subjectId, p);
  }
  const corpus = await p;
  if (!corpus) return null;
  const idx = makeIndex(corpus);
  indexCache.set(subjectId, idx);
  return idx;
}

const K1 = 1.4;
const B = 0.62;
const MIN_SCORE = 2.35;

function idf(idx: Index, term: string): number {
  const n = idx.docs.length;
  const df = idx.df.get(term) ?? 0;
  if (!df) return 0;
  return Math.log(1 + (n - df + 0.5) / (df + 0.5));
}

function splitSentences(text: string): string[] {
  return text
    .split(/(?<=[.!?؟…])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

/* ---------- Equation solver (maths) ---------- */

function fmtNum(n: number): string {
  if (Number.isInteger(n)) return String(n);
  const r = Math.round(n * 10000) / 10000;
  return String(r).replace('.', ',');
}

function extractEquation(q: string): string | null {
  const eqIdx = q.indexOf('=');
  if (eqIdx === -1) return null;
  let start = eqIdx;
  while (start > 0 && /[0-9xXyYtT+\-*/().,\s]/.test(q[start - 1])) {
    start--;
  }
  let end = eqIdx + 1;
  while (end < q.length && /[0-9xXyYtT+\-*/().,\s]/.test(q[end])) {
    end++;
  }
  const eq = q.slice(start, end).replace(/\s+/g, '');
  if (/[a-zA-Z]/.test(eq) && eq.includes('=')) return eq;
  return null;
}

function parseSide(side: string, varName: string): { coeff: number; constVal: number } | null {
  let coeff = 0;
  let constVal = 0;
  let s = side;
  if (!s.startsWith('+') && !s.startsWith('-')) s = '+' + s;
  const terms = s.match(/[+-][^+-]+/g);
  if (!terms) return null;
  for (const term of terms) {
    const sign = term[0] === '-' ? -1 : 1;
    const body = term.slice(1);
    if (body.includes(varName)) {
      const numPart = body.replace(varName, '').trim();
      let num: number;
      if (numPart === '' || numPart === '+') num = 1;
      else if (numPart === '-') num = -1;
      else num = parseFloat(numPart.replace(',', '.'));
      if (isNaN(num)) return null;
      coeff += sign * num;
    } else {
      const num = parseFloat(body.replace(',', '.'));
      if (isNaN(num)) return null;
      constVal += sign * num;
    }
  }
  return { coeff, constVal };
}

function solveLinearEquation(eq: string): { steps: { text: string; formula?: string }[]; solution: string } | null {
  const parts = eq.split('=');
  if (parts.length !== 2) return null;
  const varMatch = eq.match(/[a-zA-Z]/);
  if (!varMatch) return null;
  const varName = varMatch[0];
  const left = parseSide(parts[0], varName);
  const right = parseSide(parts[1], varName);
  if (!left || !right) return null;
  const a = left.coeff - right.coeff;
  const d = right.constVal - left.constVal;
  if (a === 0) return null;
  const solution = d / a;
  const solutionStr = fmtNum(solution);
  const aStr = fmtNum(a);
  const dStr = fmtNum(d);
  const eqDisplay = eq.replace(/([a-zA-Z])/g, '$1').replace(/-/g, '−');

  const steps: { text: string; formula?: string }[] = [];
  steps.push({
    text: `On identifie l'équation : ${eqDisplay}. Elle est du premier degré : de la forme ax + b = 0, avec a = ${aStr} et b = ${fmtNum(left.constVal - right.constVal)}.`,
  });
  if (left.constVal !== 0 || right.coeff !== 0) {
    steps.push({
      text: `On regroupe les termes en ${varName} d'un côté et les constantes de l'autre (on ajoute le même terme aux deux membres, ce qui donne une équation équivalente) : ${aStr}${varName} = ${dStr}.`,
      formula: `${aStr}${varName} = ${dStr}`,
    });
  }
  steps.push({
    text: `On divise les deux membres par ${aStr}, nombre non nul (on ne modifie pas une égalité en multipliant par un même nombre non nul) : ${varName} = ${dStr} ÷ ${aStr} = ${solutionStr}.`,
    formula: `${varName} = ${solutionStr}`,
  });
  const check = fmtNum(a * solution + (left.constVal - right.constVal));
  steps.push({
    text: `Solution : ${varName} = ${solutionStr}. Vérification : ${aStr} × ${solutionStr} + (${fmtNum(left.constVal - right.constVal)}) = ${check} = 0. ✓`,
    formula: `${varName} = ${solutionStr}`,
  });
  return { steps, solution: solutionStr };
}

export async function ask(subjectId: string, question: string): Promise<RagResult | null> {
  const idx = await loadIndex(subjectId);
  if (!idx) return null;

  // For maths: detect and solve linear equations step-by-step using book methods.
  if (subjectId === 'maths') {
    const eq = extractEquation(question);
    if (eq) {
      const solved = solveLinearEquation(eq);
      if (solved) {
        const quote =
          '◊L\u2019équation ax + b = 0 où x est l\u2019inconnue réelle et a un réel non nul donné, admet une unique solution x = - b / a. Lorsqu\u2019on ajoute un même terme aux deux membres d\u2019une équation, on obtient une équation qui lui est équivalente. Lorsqu\u2019on multiplie les deux membres d\u2019une équation par un même nombre non nul, on obtient une équation qui lui est équivalente.';
        return {
          found: true,
          quote,
          page: 198,
          book: idx.book,
          lang: idx.lang,
          matched: ['equation', 'solution'],
          steps: solved.steps,
          solution: solved.solution,
        };
      }
    }
  }

  const qTerms = Array.from(new Set(tokenize(question)));
  const empty: RagResult = { found: false, quote: '', page: 0, book: idx.book, lang: idx.lang, matched: [] };
  if (!qTerms.length || !idx.docs.length) return empty;

  const qIdf = new Map<string, number>();
  for (const t of qTerms) qIdf.set(t, idf(idx, t));
  const totalIdf = qTerms.reduce((s, t) => s + (qIdf.get(t) ?? 0), 0);
  if (totalIdf <= 0) return empty;

  let best = -1;
  let bestDoc: Doc | null = null;
  for (const doc of idx.docs) {
    let score = 0;
    for (const t of qTerms) {
      const w = qIdf.get(t) ?? 0;
      if (!w) continue;
      const tf = doc.tf.get(t) ?? 0;
      if (!tf) continue;
      score += w * ((tf * (K1 + 1)) / (tf + K1 * (1 - B + (B * doc.len) / idx.avgdl)));
    }
    if (score > best) {
      best = score;
      bestDoc = doc;
    }
  }
  if (!bestDoc || best < MIN_SCORE) return empty;

  const matched = qTerms.filter((t) => bestDoc!.tf.has(t));
  // Be strict: if the important words of the question are absent from the
  // best chunk or unknown to the book, the book probably does not answer it.
  if (matched.length === 0) return empty;
  const soft = new Set([
    'comment', 'pourquoi', 'quelle', 'quel', 'quelles', 'quels', 'chez', 'quand', 'combien', 'explique', 'expliquer', 'definis', 'definir', 'defini', 'definir', 'difference', 'differente', 'role', 'donne', 'donner', 'cite', 'citer', 'est', 'sont',
    'كيف', 'لماذا', 'متي', 'اين', 'هل', 'اشرح', 'عرف', 'عدد', 'ما', 'بين', 'اذكر', 'فسر',
  ]);
  const present = qTerms.filter((t) => (idx.df.get(t) ?? 0) > 0);
  const unknown = qTerms.filter((t) => (idx.df.get(t) ?? 0) === 0 && !soft.has(t));
  const hardMissing = present.filter((t) => !bestDoc!.tf.has(t) && !soft.has(t));
  const presentWeight = present.reduce((s, t) => s + (qIdf.get(t) ?? 0), 0);
  const matchedWeight = matched.reduce((s, t) => s + (qIdf.get(t) ?? 0), 0);
  const coverage = presentWeight > 0 ? matchedWeight / presentWeight : 0;
  if (hardMissing.length > 0 && coverage < 0.3) return empty;
  if (unknown.length > 0 && unknown.length > Math.max(1, present.length * 0.5)) return empty;

  // Quote the sentences that match the question best, in book order.
  const sentences = splitSentences(bestDoc.text);
  const scored = sentences.map((s, i) => {
    const toks = new Set(tokenize(s));
    let sc = 0;
    for (const t of matched) if (toks.has(t)) sc += qIdf.get(t) ?? 0;
    return { s, i, sc };
  });
  const picks = scored
    .filter((x) => x.sc > 0)
    .sort((a, b) => b.sc - a.sc || a.i - b.i)
    .slice(0, 3);
  const chosen: typeof picks = [];
  let len = 0;
  for (const p of picks) {
    if (chosen.length >= 2) break;
    if (chosen.length && len + p.s.length > 420) break;
    chosen.push(p);
    len += p.s.length;
  }
  chosen.sort((a, b) => a.i - b.i);
  const quote = chosen.map((c) => c.s).join(' ').trim();

  return { found: true, quote, page: bestDoc.page, book: idx.book, lang: idx.lang, matched };
}
