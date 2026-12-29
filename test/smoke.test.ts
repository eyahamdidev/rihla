// Smoke test of the current curriculum data and its supporting files.
// It checks structure and invariants only. It does not judge academic content.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { subjects, allChapters } from '../src/data/subjects';

const ROOT = process.cwd();
const EXPECTED_IDS = [
  'maths',
  'svt',
  'physique',
  'chimie',
  'francais',
  'anglais',
  'arabe',
  'histoire',
  'geographie',
  'civique',
  'technologie',
  'it',
];
const ARABIC_IDS = ['arabe', 'histoire', 'geographie', 'civique'];

test('subject list is the expected 12 and excludes Islamic Education', () => {
  assert.deepEqual(
    subjects.map((s) => s.id),
    EXPECTED_IDS,
  );
  assert.equal(subjects.length, 12);
  const names = subjects.map((s) => `${s.id} ${s.name}`).join(' ').toLowerCase();
  assert.ok(!names.includes('pensee'), 'pensee must not be exported');
  assert.ok(!names.includes('islam'), 'islamic education must not be exported');
  assert.ok(!names.includes('التفكير'), 'islamic thought must not be exported');
});

test('chapter counts are consistent and numbered 1..N', () => {
  let total = 0;
  for (const s of subjects) {
    const chapters = allChapters(s);
    assert.equal(s.chapterCount, chapters.length, `${s.id} chapterCount`);
    assert.deepEqual(
      chapters.map((c) => c.n),
      chapters.map((_, i) => i + 1),
      `${s.id} chapter numbers`,
    );
    for (const c of chapters) assert.ok(c.title.trim().length > 0, `${s.id} ch${c.n} empty title`);
    assert.equal(new Set(chapters.map((c) => c.n)).size, chapters.length, `${s.id} duplicate numbers`);
    total += chapters.length;
  }
  assert.equal(total, 163);
});

test('Arabic content is flagged RTL and Latin content is not', () => {
  for (const s of subjects) {
    const chapters = allChapters(s);
    if (ARABIC_IDS.includes(s.id)) {
      assert.ok(
        chapters.every((c) => c.ar === true),
        `${s.id} chapters must be flagged Arabic`,
      );
    } else {
      assert.ok(
        chapters.every((c) => !c.ar),
        `${s.id} chapters must not be flagged Arabic`,
      );
    }
  }
});

test('only the four wired subjects declare a lesson, and ids match', () => {
  const withLesson = subjects.filter((s) => s.lesson).map((s) => s.id);
  assert.deepEqual(withLesson, ['maths', 'svt', 'histoire', 'it']);
  for (const s of subjects) {
    if (s.lesson) assert.equal(s.lesson.id, s.id, `${s.id} lesson id`);
  }
});

test('every hasRag subject has a valid corpus file and no one else does', () => {
  for (const s of subjects) {
    const file = join(ROOT, 'src', 'data', 'corpus', `${s.id}.json`);
    if (!s.hasRag) {
      assert.ok(!existsSync(file), `${s.id} is not hasRag but has a corpus file`);
      continue;
    }
    assert.ok(existsSync(file), `${s.id} corpus file missing`);
    const corpus = JSON.parse(readFileSync(file, 'utf8')) as {
      book?: unknown;
      lang?: unknown;
      chunks?: unknown;
    };
    assert.equal(typeof corpus.book, 'string', `${s.id} corpus book`);
    assert.ok(corpus.lang === 'fr' || corpus.lang === 'en' || corpus.lang === 'ar', `${s.id} corpus lang`);
    assert.ok(Array.isArray(corpus.chunks) && corpus.chunks.length > 0, `${s.id} corpus chunks`);
    for (const chunk of corpus.chunks as unknown[]) {
      assert.ok(Array.isArray(chunk) && chunk.length === 2, `${s.id} chunk shape`);
      const [page, text] = chunk as [number, string];
      assert.ok(Number.isInteger(page) && page > 0, `${s.id} chunk page`);
      assert.ok(typeof text === 'string' && text.length > 0, `${s.id} chunk text`);
    }
  }
});
