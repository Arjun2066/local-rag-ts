<p align="center">
  <img src="rag.jpg" alt="Local RAG Assistant — Zero Data Leakage" width="100%" />
</p>

<p align="center">
  <img src="https://readme-typing-svg.demolab.com?font=Space+Grotesk&weight=700&size=40&pause=1000&color=3B82F6&center=true&vCenter=true&width=600&lines=Local+RAG+Assistant;Zero+Data+Leakage;100%25+Offline" alt="Local RAG Assistant" />
</p>

![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Hono](https://img.shields.io/badge/Hono-E36002?style=for-the-badge&logo=hono&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Ollama](https://img.shields.io/badge/Ollama-local_LLM-000000?style=for-the-badge)
![ChromaDB](https://img.shields.io/badge/ChromaDB-vector_store-FF6B35?style=for-the-badge)
![SQLite](https://img.shields.io/badge/SQLite-Drizzle-003B57?style=for-the-badge&logo=sqlite&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

---
![Status](https://img.shields.io/badge/status-in_development-yellow?style=for-the-badge)
![Privacy](https://img.shields.io/badge/data-100%25_local-brightgreen?style=for-the-badge&logo=shield&logoColor=white)
![Tests](https://img.shields.io/badge/tests-pending-lightgrey?style=for-the-badge)
---
<!--[![CI](https://github.com/Arjun2066/local-rag/actions/workflows/ci.yml/badge.svg)](https://github.com/Arjun2066/local-rag/actions/workflows/ci.yml)-->
---

A fully local document Q&A system — upload a PDF or Markdown file, ask a question,
and get a grounded answer with source citations. No data leaves your machine.

> **Status:** 🚧 Week 1 — pipeline in progress. See [Roadmap](#roadmap).

---

## Why this exists

Cloud LLM APIs are convenient but send your documents to someone else's server.
For private notes, internal docs, or anything sensitive, that's a non-starter.
This project runs the entire pipeline locally — LLM, embeddings, and vector
store — and measures whether the retrieval actually works instead of assuming it.

**Core claim:** zero data leakage, with evidence (eval numbers) that the system
is accurate, not just private.

---

## Features

- [ ] Load PDF / Markdown documents
- [ ] Chunking with configurable size + overlap
- [ ] Local embeddings + vector storage (ChromaDB)
- [ ] Grounded answers with **source citations**
- [ ] Refuses to answer when retrieval finds no relevant context
- [ ] Provider abstraction: local Ollama (default) or Groq (optional)
- [ ] Eval harness: Recall@K + faithfulness on a labeled question set
- [ ] Prompt-injection sanitization on retrieved chunks
- [ ] File upload limits (type + size) and env validation
- [ ] Rate limiting + retrieval/generation latency instrumentation

---

## Stack

| Layer | Choice |
|---|---|
| Language | TypeScript (strict) |
| Backend | Hono (Vercel template) |
| Frontend | Vite + React + TS |
| Local LLM | Ollama (`llama3.2` / `qwen2.5:3b`) |
| Embeddings | Ollama embedding model |
| Vector store | ChromaDB |
| DB (metadata) | SQLite + Drizzle ORM |
| Testing | Vitest + GitHub Actions |
| Deploy | Vercel (API + static frontend) |

---
## Architecture
```text
┌───────────────────┐                            ┌──────────────────────────────────────────┐
│     React UI      │ ─────── Upload Doc ──────► │          Hono API (TypeScript)           │
│    (Vite + TS)    │ ◄──── Answer + Cites ───── │                                          │
└───────────────────┘                            │  [Ingest]  parse ──► chunk ──► embed     │
                                                 │              │                   │       │
                                                 │              ▼                   ▼       │
                                                 │           SQLite              ChromaDB   │
                                                 │         (metadata)           (vectors)   │
                                                 │                                  ▲       │
                                                 │  [Query]   retrieve ──► sanitize ┘       │
                                                 │               │                          │
                                                 │               ▼                          │
                                                 │         Ollama (LLM + Embed)             │
                                                 │               │                          │
                                                 │               ▼                          │
                                                 │        generate ──► cite                 │
                                                 └──────────────────────────────────────────┘
```

---

## Getting started

### Prerequisites
- Node.js 20+
- [Ollama](https://ollama.com) installed and running
- A PDF or Markdown file to test with

### Setup

```bash
# 1. Clone
git clone https://github.com/Arjun2066/local-rag-assistant
cd local-rag-assistant

# 2. Backend
cd server
npm install
cp .env.example .env      # set OLLAMA_HOST, LLM_PROVIDER, etc.

# 3. Pull a local model
ollama pull llama3.2

# 4. Run the Day-1 pipeline (CLI)
npx tsx src/query.ts --file ../sample.pdf --q "What is this document about?"

# 5. (Later) run the API
npm run dev
Environment variables
Var	Default	Purpose
LLM_PROVIDER	ollama	ollama (local) or groq (cloud)
OLLAMA_HOST	http://localhost:11434	Ollama endpoint
OLLAMA_MODEL	llama3.2	Generation model
EMBED_MODEL	nomic-embed-text	Embedding model
CHROMA_URL	http://localhost:8000	ChromaDB endpoint
MAX_UPLOAD_MB	10	Upload size cap
All env vars are validated with Zod at startup — the server refuses to boot
with a missing or malformed config.

Evaluation
Numbers below will be filled in as the eval harness is built. No invented numbers.

Metric	Baseline (chunk=500)	Tuned (chunk=300)
Recall@5	TBD	TBD
Faithfulness	TBD	TBD
Refusal accuracy (no-context questions)	TBD	TBD
Injection-pattern detection rate	TBD	TBD
Method: 35 hand-labeled questions with known correct source chunks.
Recall@K and faithfulness are implemented from scratch in TypeScript
(no eval library) — see server/src/eval/.

Security notes
Prompt injection: retrieved chunks are scanned for instruction-override
patterns ("ignore previous instructions", system: etc.), wrapped in
delimiters, and tagged as untrusted before entering the prompt. Detections
are logged.

Uploads: PDF/Markdown only, 10 MB cap, MIME validated server-side.

Secrets: API keys live only in .env (gitignored); env is Zod-validated
at boot so misconfiguration fails loudly.

Roadmap
☑ Repo scaffold + plan
□ Week 1: CLI pipeline — PDF → chunk → embed → query with citation
□ Week 2: Chroma persistence, multi-doc, Hono API routes
□ Week 3: Eval harness (Recall@K + faithfulness), injection sanitizer
□ Week 4: React UI, rate limiting, latency instrumentation, deploy, README numbers
What this project does not do
No model training/fine-tuning — this is LLM systems engineering, not ML research.

No multi-user accounts in v1 — access to /ingest is gated by a single API key.

No OCR — scanned image-only PDFs are out of scope.

License
MIT

text

---

## How to use this today

1. **Paste it as-is** into `README.md` and commit. The unchecked boxes are your public scoreboard — you'll tick them off as you build, and the commit history will show it.
2. **Keep the "no invented numbers" line.** It protects you: a recruiter reading _TBD_ sees honesty, and when you fill them in later, the numbers are real.
3. **The "What this project does *not* do" section is a feature** — it signals engineering maturity and pre-empts "why didn't you…" questions.

**First commit:** this README + `.gitignore` (node_modules, .env, *.db) + `.env.example`. That's Day 1, step 0. Then scaffold the Hono server. Go. 🚀
