# Developer Log

## Day 2 — December 12, 2026
**Goal:** Prepare the AI connection layer.

- [x] Created `src/test-ollama.ts` to verify local LLM connections.
- [x] Added the `test:ollama` script to `package.json`.
- [ ] *Next up: Install Ollama and pull the `llama3.2` model. Run the PDF parsing script (`npm run query`).*

---

## Day 1 — December 11, 2026
**Goal:** Scaffold the backend and set up the development environment.

- [x] Initialized Git repo and created README.
- [x] Scaffolded Hono server.
- [x] Fixed Windows PowerShell execution policy errors to run `npm` scripts.
- [x] Implemented dual-environment setup in `src/index.ts` (runs locally on Node, exports for Vercel).
- [x] Successfully tested the local dev server on port 3000.

**Bugs fixed:** `EADDRINUSE` port conflict, `npx.ps1` execution block.