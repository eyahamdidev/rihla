/* Dev probe for the RAG (run with bun). Builds a fs-based copy of rag.ts and tests queries. */
import { readFileSync, writeFileSync, unlinkSync, readdirSync } from 'node:fs';

let src = readFileSync('src/lib/rag.ts', 'utf8');
const files = readdirSync('src/data/corpus').filter((f) => f.endsWith('.json'));
const map = files
  .map((f) => `'../data/corpus/${f}': async () => JSON.parse(readFileSync('src/data/corpus/${f}', 'utf8'))`)
  .join(',\n  ');
src = src.replace(/const loaders = import\.meta\.glob[^;]+;/, `import { readFileSync } from 'node:fs';\nconst loaders: Record<string, () => Promise<Corpus>> = {\n  ${map}\n};`);
const probe = 'src/lib/_probe_rag.ts';
writeFileSync(probe, src);
const { ask } = await import('../src/lib/_probe_rag.ts');

const tests: [string, string, boolean][] = [
  ['maths', "Qu'est-ce qu'une fonction linéaire ?", true],
  ['maths', 'comment calculer le coefficient a quand on connait f(3)=15', true],
  ['maths', 'Activités numériques', true],
  ['maths', 'Qui a gagné la coupe du monde de football en 2022 ?', false],
  ['maths', 'Comment cuisiner le couscous ?', false],
  ['svt', "Quelle est la zone d'absorption de l'eau chez la plante ?", true],
  ['svt', "qu'est-ce que l'osmose ?", true],
  ['svt', 'potomètre', true],
  ['svt', 'La photosynthèse chlorophyllienne', true],
  ['svt', 'Comment réparer une voiture ?', false],
  ['histoire', 'ما هي خصال حنبعل؟', true],
  ['histoire', 'لماذا عبر حنبعل جبال الألب؟', true],
  ['histoire', 'متى وقعت معركة زاما؟', true],
  ['histoire', 'كيف نحضر الكسكسي؟', false],
  ['physique', "Qu'est-ce que l'électrisation ?", true],
  ['francais', 'Le texte descriptif', true],
  ['anglais', 'blood donation', true],
];

for (const [subj, q, expect] of tests) {
  const r = await ask(subj, q);
  const ok = r && r.found === expect ? 'OK ' : 'BAD';
  console.log(`\n[${ok}] ${subj} | ${q} | found=${r?.found} page=${r?.page} matched=${r?.matched.join(',')}`);
  if (r?.found) console.log('   ' + r.quote.slice(0, 230));
}
unlinkSync(probe);
