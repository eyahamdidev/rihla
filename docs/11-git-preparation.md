# Git Preparation (Phase 2)

## 1. Repository root found

`git rev-parse --show-toplevel` returned `C:/Users/eyaha/Documents`. That root
contains unrelated projects (BI_Flow, Law_Rag, OpenMAIC, PFE_2027, startup, ...)
and credential files (`*.kdbx`, `pwd.kdbx`, `POLARIS.kdbx`, `Mots de passe.kdbx`).

Committing from that root would have included unrelated folders and secrets.

## 2. Action taken

A dedicated repository was initialised inside `C:/Users/eyaha/Documents/AI_ED/`
with `git init --initial-branch=main`. The parent `Documents/.git` is not
touched.

## 3. Secrets and generated files found in AI_ED

- `VITE` (stray file): contained a full environment dump including a Cursor API
  key. Excluded by `.gitignore`.
- `FRE` (empty stray file). Excluded.
- `backend/server.py.bak`, `src/components/Librarian.tsx.bak`. Excluded.
- `tools/.books/` (20 PDFs, ~169 MB) and `tools/.ocr/` (OCR JSON). Excluded
  (generated/derived; rebuilt by the tools).
- `node_modules/`, `dist/`, `*.log`, `tsconfig.tsbuildinfo`. Excluded.
- No `.env` file exists in AI_ED.

## 4. Proposed commit scope

67 files, all inside `AI_ED/`:
- `.gitignore`
- `docs/` (Phase 1 + Phase 2 documents)
- `scripts/smoke.mjs`
- `test/smoke.test.ts`
- `package.json`, `package-lock.json`, `tsconfig.json`
- `index.html`, `vite.config.ts`
- `src/` (application code)
- `backend/server.py`
- `tools/` (build scripts; `.books` and `.ocr` excluded)

Excluded (by `.gitignore`): `node_modules/`, `dist/`, `tools/.books/`,
`tools/.ocr/`, `*.log`, `VITE`, `FRE`, `*.bak`, `tsconfig.tsbuildinfo`,
`backend/__pycache__/`, `screenshots/`.

## 5. Status

Files are staged. No commit has been created. Awaiting Eya's approval to run
`git commit` and to create the GitHub repository via `gh`.
