// Bundle the TypeScript smoke test with esbuild (already installed through Vite)
// then run it with Node's built-in test runner. No extra test framework.
import { build } from 'esbuild';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const dir = mkdtempSync(join(tmpdir(), 'rihla-smoke-'));
const outfile = join(dir, 'smoke.test.mjs');

try {
  await build({
    entryPoints: ['test/smoke.test.ts'],
    bundle: true,
    platform: 'node',
    format: 'esm',
    outfile,
    logLevel: 'error',
  });
  const result = spawnSync(process.execPath, ['--test', outfile], { stdio: 'inherit' });
  process.exitCode = result.status ?? 1;
} finally {
  rmSync(dir, { recursive: true, force: true });
}
