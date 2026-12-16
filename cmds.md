# Run Commands — Local RAG Assistant

All commands needed to start the project from scratch.

---

## Prerequisites (one-time)

```powershell
# Check Ollama is installed
ollama --version          # should print version, e.g. 0.40.22

# Check both models are pulled
ollama list               # should show qwen3.5:4b and nomic-embed-text


# Terminal 1 — Start Chroma Server (MUST stay open)

# Go to the folder where the Python venv lives
cd "C:\Users\Arjun Verma"

# Activate the Python 3.12 venv
.\chroma-venv\Scripts\Activate.ps1
# If PowerShell blocks it, run once in the same window:
# Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass

# Start Chroma server on port 8000, data persisted in ./chroma-data
chroma run --host localhost --port 8000 --path ./chroma-data
# Expected: "Connect to Chroma at: http://localhost:8000"


# Terminal 2 — Run the RAG Pipeline

# Go to the server folder (where package.json lives)
cd "C:\Users\Arjun Verma\local-rag-ts\server"

# Default question
npm run query

# Ask a specific question (note the -- separator)
npm run query -- "What license does Apache 2.0 use?"

# Start Hono API Server Locally
cd "C:\Users\Arjun Verma\local-rag-ts\server"
npm run dev               # → http://localhost:3000
# If port 3000 is busy:
npx kill-port 3000        # then npm run dev again

# Test Ollama Connection Only
cd "C:\Users\Arjun Verma\local-rag-ts\server"
npm run test:ollama       # lists available Ollama models