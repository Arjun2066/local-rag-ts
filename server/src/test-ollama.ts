// server/src/test-ollama.ts
// Quick test to make sure Ollama is installed and running locally.
// Run with: npx tsx src/test-ollama.ts

import { Ollama } from 'ollama'

async function main() {
  const ollama = new Ollama({ host: 'http://127.0.0.1:11434' })
  
  try {
    console.log("Checking Ollama connection...")
    const models = await ollama.list()
    console.log("✅ Ollama is running. Available models:", models.models.map(m => m.name))
  } catch (error) {
    console.error("❌ Ollama is not running. Did you start the app?")
  }
}

main()