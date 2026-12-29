# Process Cleanup (Phase 2)

## 1. What was found

On 2026-12-29, port 8765 had 20 listening processes, all running
`C:\Python314\python.exe` with command lines:
- `python.exe server.py` (7 processes, started 18/12/2026 20:38-20:45)
- `python.exe backend/server.py` (4 processes)
- `python.exe ./backend/server.py` (9 processes)

All were the Rihla backend (`backend/server.py`), started from different shells
between 20:38 and 21:37 on 18/12/2026. They were duplicate instances of the
same server (Python's `HTTPServer.allow_reuse_address = 1` lets several binds
succeed on Windows).

No unrelated process was listening on 8765.

## 2. Action taken

All 20 duplicate processes were stopped with `Stop-Process`. Then one controlled
instance was started:

- Command: `python backend/server.py` (cwd `AI_ED`)
- PID: 34060 (later 36412 after restart; current controlled instance on
  127.0.0.1:8765)
- Verified: `POST /api/ask` with subject "maths" returned a valid answer.

## 3. Final state

- Port 8765: one listener (the controlled Rihla backend).
- Ollama (`qwen3:1.7b`) on port 11434: untouched.
- Vite dev server on 5177: untouched.
- No unrelated process was terminated.
