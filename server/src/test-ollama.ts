// server/src/test-ollama.ts
// Quick test to make sure Ollama is installed and running locally.
// Run with: npm run test:ollama

import { Ollama } from 'ollama'

async function main() {
  const ollama = new Ollama()
  
  try {
    console.log("Checking Ollama connection...")
    const models = await ollama.list()
    console.log("✅ Ollama is running. Available models:")
    for (const m of models.models) {
      console.log(`   - ${m.name} (${(m.size / 1e9).toFixed(2)} GB)`)
    }
  } catch (error) {
    console.error("❌ Ollama is not running. Start the Ollama app and try again.")
    console.error(error)
  }
}

main()