/*
 * A small turtle (Logo) interpreter for the IT lesson.
 * Commands are in French or English. Units: turtle steps.
 * Angles in degrees. Heading 0 = east, turning right adds to the heading.
 */

export interface Seg {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export interface TurtleResult {
  segments: Seg[];
  error: string | null;
  steps: number;
}

interface Cmd {
  name: string;
  arg?: number;
  body?: Cmd[];
}

const ALIASES: Record<string, string> = {
  avance: 'avance',
  avancer: 'avance',
  av: 'avance',
  forward: 'avance',
  fd: 'avance',
  recule: 'recule',
  reculer: 'recule',
  rec: 'recule',
  backward: 'recule',
  back: 'recule',
  bk: 'recule',
  droite: 'droite',
  dr: 'droite',
  right: 'droite',
  rt: 'droite',
  tournedroite: 'droite',
  gauche: 'gauche',
  ga: 'gauche',
  left: 'gauche',
  lt: 'gauche',
  tournegauche: 'gauche',
  repete: 'repete',
  repeter: 'repete',
  repeat: 'repete',
  leve: 'leve',
  penup: 'leve',
  pu: 'leve',
  pose: 'pose',
  pendown: 'pose',
  pd: 'pose',
  efface: 'efface',
  clear: 'efface',
  cs: 'efface',
};

type Tok = { kind: 'word' | 'num'; v: string } | { kind: '[' } | { kind: ']' };

function lex(code: string): Tok[] {
  // Remove comments (# ...) and join lines.
  const clean = code
    .split('\n')
    .map((l) => l.replace(/#.*$/, ''))
    .join(' ')
    .toLowerCase();
  const out: Tok[] = [];
  const re = /\[|\]|-?\d+(?:[.,]\d+)?|[a-zàâçéèêëîïôûùüÿ]+/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(clean))) {
    const v = m[0];
    if (v === '[') out.push({ kind: '[' });
    else if (v === ']') out.push({ kind: ']' });
    else if (/^-?\d/.test(v)) out.push({ kind: 'num', v: v.replace(',', '.') });
    else out.push({ kind: 'word', v });
  }
  return out;
}

function parse(tokens: Tok[], pos: { i: number }, depth: number): Cmd[] {
  const cmds: Cmd[] = [];
  while (pos.i < tokens.length) {
    const t = tokens[pos.i];
    if (t.kind === ']') {
      if (depth === 0) throw new Error('Crochet ] en trop.');
      pos.i++;
      return cmds;
    }
    if (t.kind === '[') throw new Error('Crochet [ inattendu.');
    if (t.kind === 'num') throw new Error(`Nombre inattendu : ${t.v}`);
    const name = ALIASES[t.v];
    if (!name) throw new Error(`Je ne connais pas la commande « ${t.v} ».`);
    pos.i++;
    if (name === 'repete') {
      const n = tokens[pos.i];
      if (!n || n.kind !== 'num') throw new Error('Après « repete », écris un nombre. Exemple : repete 4 [ ... ]');
      pos.i++;
      const open = tokens[pos.i];
      if (!open || open.kind !== '[') throw new Error('Après le nombre, ouvre un bloc avec [ .');
      pos.i++;
      if (depth > 6) throw new Error('Trop de « repete » imbriqués.');
      const body = parse(tokens, pos, depth + 1);
      const count = Math.round(Number(n.v));
      if (count < 0 || count > 200) throw new Error('Le nombre de répétitions doit être entre 0 et 200.');
      cmds.push({ name, arg: count, body });
      continue;
    }
    if (name === 'avance' || name === 'recule' || name === 'droite' || name === 'gauche') {
      const n = tokens[pos.i];
      if (!n || n.kind !== 'num') throw new Error(`Après « ${name} », écris un nombre.`);
      pos.i++;
      cmds.push({ name, arg: Number(n.v) });
      continue;
    }
    cmds.push({ name });
  }
  if (depth > 0) throw new Error('Il manque un crochet ] .');
  return cmds;
}

export const MAX_STEPS = 6000;

export function runTurtle(code: string): TurtleResult {
  let segments: Seg[] = [];
  try {
    const tokens = lex(code);
    if (!tokens.length) return { segments, error: null, steps: 0 };
    const cmds = parse(tokens, { i: 0 }, 0);
    let x = 0;
    let y = 0;
    let heading = 0; // degrees, clockwise on screen
    let pen = true;
    let steps = 0;

    const exec = (list: Cmd[], depth: number) => {
      for (const c of list) {
        if (++steps > MAX_STEPS) throw new Error('Ton dessin est trop long. Vérifie tes boucles.');
        const rad = (heading * Math.PI) / 180;
        switch (c.name) {
          case 'avance':
          case 'recule': {
            const d = c.name === 'avance' ? c.arg! : -c.arg!;
            const nx = x + Math.cos(rad) * d;
            const ny = y + Math.sin(rad) * d;
            if (pen) segments.push({ x1: x, y1: y, x2: nx, y2: ny });
            x = nx;
            y = ny;
            break;
          }
          case 'droite':
            heading += c.arg!;
            break;
          case 'gauche':
            heading -= c.arg!;
            break;
          case 'leve':
            pen = false;
            break;
          case 'pose':
            pen = true;
            break;
          case 'efface':
            segments = [];
            break;
          case 'repete': {
            if (depth > 6) throw new Error('Trop de « repete » imbriqués.');
            for (let i = 0; i < c.arg!; i++) exec(c.body!, depth + 1);
            break;
          }
        }
      }
    };
    exec(cmds, 0);
    return { segments, error: null, steps };
  } catch (e) {
    return { segments, error: e instanceof Error ? e.message : 'Erreur dans le programme.', steps: 0 };
  }
}

/* ---------- Goal checking ---------- */

const key = (v: number) => Math.round(v * 10) / 10;

export function sameDrawing(a: Seg[], b: Seg[]): boolean {
  if (!a.length || a.length !== b.length) return false;
  const norm = (s: Seg) => {
    const p = `${key(s.x1)},${key(s.y1)}|${key(s.x2)},${key(s.y2)}`;
    const q = `${key(s.x2)},${key(s.y2)}|${key(s.x1)},${key(s.y1)}`;
    return p < q ? p : q;
  };
  const bagA = new Map<string, number>();
  for (const s of a) {
    const k = norm(s);
    bagA.set(k, (bagA.get(k) ?? 0) + 1);
  }
  for (const s of b) {
    const k = norm(s);
    const n = bagA.get(k) ?? 0;
    if (!n) return false;
    bagA.set(k, n - 1);
  }
  return true;
}

/* Builders for the target drawings (start at 0,0, facing east). */
export function poly(points: [number, number][], close = true): Seg[] {
  const segs: Seg[] = [];
  for (let i = 0; i < points.length - 1; i++) {
    segs.push({ x1: points[i][0], y1: points[i][1], x2: points[i + 1][0], y2: points[i + 1][1] });
  }
  if (close && points.length > 2) {
    const a = points[points.length - 1];
    const b = points[0];
    segs.push({ x1: a[0], y1: a[1], x2: b[0], y2: b[1] });
  }
  return segs;
}

export function regular(n: number, side: number, turn = 360 / n): Seg[] {
  return star({ n, side, turn });
}

export function star({ n, side, turn }: { n: number; side: number; turn: number }): Seg[] {
  // Simulates the turtle path for `repeat n [ forward side, right turn ]`.
  let x = 0;
  let y = 0;
  let h = 0;
  const segs: Seg[] = [];
  for (let i = 0; i < n; i++) {
    const r = (h * Math.PI) / 180;
    const nx = x + Math.cos(r) * side;
    const ny = y + Math.sin(r) * side;
    segs.push({ x1: x, y1: y, x2: nx, y2: ny });
    x = nx;
    y = ny;
    h += turn;
  }
  return segs;
}
