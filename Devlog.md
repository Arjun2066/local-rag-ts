# Developer Log

## Day 3 — December 16, 2026
**Goal:** Install Ollama, pull models, and verify the TypeScript ↔ Ollama bridge.

- [x] Installed Ollama (v0.40.22).
- [x] Pulled `qwen3.5:4b` (3.3 GB) — generation model.
- [x] Pulled `nomic-embed-text` (274 MB) — embedding model.
- [x] Fixed missing `ollama` npm dependency (`npm install ollama`).
- [x] Verified connection via `npm run test:ollama` — both models listed.

**Next up:** Install `pdf-parse` + `chromadb`, write `src/query.ts`, run the PDF pipeline (`npm run query`).

---

## Day 2 — December 13, 2026
**Goal:** Prepare the AI connection layer.

- [x] Created `src/test-ollama.ts` to verify local LLM connections.
- [x] Added the `test:ollama` script to `package.json`.
**Next up:** Install Ollama and pull models. Run the PDF parsing script (`npm run query`).*

---

## Day 1 — December 12, 2026
**Goal:** Scaffold the backend and set up the development environment.

- [x] Initialized Git repo and created README.
- [x] Scaffolded Hono server.
- [x] Fixed Windows PowerShell execution policy errors to run `npm` scripts.
- [x] Implemented dual-environment setup in `src/index.ts` (runs locally on Node, exports for Vercel).
- [x] Successfully tested the local dev server on port 3000.

**Bugs fixed:** `EADDRINUSE` port conflict, `npx.ps1` execution block.