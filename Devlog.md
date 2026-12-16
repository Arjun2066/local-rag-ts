# Developer Log

## Day 4 — December 16, 2026
**Goal:** Build the complete RAG pipeline — PDF → chunks → embeddings → ChromaDB → cited answer.

- [x] Installed `pdf-parse` v2 + `chromadb` + `@chroma-core/default-embed`.
- [x] Migrated `pdf-parse` from v1 (CommonJS) to v2 class API (`new PDFParse({ data })` → `.getText()` → `.destroy()`).
- [x] Fixed ChromaDB Windows x64 limitation by running the Python Chroma server (`py -3.12` venv → `chroma run --host localhost --port 8000`).
- [x] Wrote `src/query.ts` — end-to-end pipeline: PDF load → 13 chunks → 13 embeddings (`nomic-embed-text`) → store in ChromaDB → retrieve top-3 → generate answer with `qwen3.5:4b`.
- [x] **First grounded answer + source chunks working.**

**Bugs fixed:** `pdf-parse` ESM default export error → `createRequire` → v2 class API; `ChromaValueError: Invalid URL` (path deprecated); `Unsupported Windows architecture: x64` → Python Chroma server; Python 3.15 has no `onnxruntime` wheel → Python 3.12 venv.

**Next up:** Refactor into modules (`ingest.ts`, `retrieve.ts`, `generate.ts`); test refusal on out-of-context questions; start eval skeleton (10 questions, hit rate).

---

## Day 3 — December 15, 2026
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

**Next up:** Install Ollama and pull models. Run the PDF parsing script (`npm run query`).

---

## Day 1 — December 12, 2026
**Goal:** Scaffold the backend and set up the development environment.

- [x] Initialized Git repo and created README.
- [x] Scaffolded Hono server.
- [x] Fixed Windows PowerShell execution policy errors to run `npm` scripts.
- [x] Implemented dual-environment setup in `src/index.ts` (runs locally on Node, exports for Vercel).
- [x] Successfully tested the local dev server on port 3000.

**Bugs fixed:** `EADDRINUSE` port conflict, `npx.ps1` execution block.