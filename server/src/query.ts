// server/src/query.ts
import fs from 'fs';
import { PDFParse } from 'pdf-parse';
import { Ollama } from 'ollama';
import { ChromaClient } from 'chromadb';

const ollama = new Ollama();
const chroma = new ChromaClient();

const GEN_MODEL = 'qwen3.5:4b';
const EMBED_MODEL = 'nomic-embed-text';
const CHUNK_SIZE = 500;
const CHUNK_OVERLAP = 50;
const TOP_K = 3;

function chunkText(text: string): string[] {
  const chunks: string[] = [];
  const step = CHUNK_SIZE - CHUNK_OVERLAP;
  for (let i = 0; i < text.length; i += step) {
    chunks.push(text.slice(i, i + CHUNK_SIZE));
  }
  return chunks.filter(c => c.trim().length > 0);
}

async function embed(texts: string[]): Promise<number[][]> {
  const res = await ollama.embed({ model: EMBED_MODEL, input: texts });
  return res.embeddings;
}

async function main() {
  console.log('📄 Loading test.pdf...');
  const buffer = fs.readFileSync('./test.pdf');
  const parser = new PDFParse({ data: new Uint8Array(buffer) });
  const parsed = await parser.getText();
  await parser.destroy();
  console.log('✅ PDF loaded');

  const chunks = chunkText(parsed.text);
  console.log(`✅ Split into ${chunks.length} chunks`);

  console.log('🔢 Embedding chunks with nomic-embed-text...');
  const embeddings = await embed(chunks);
  console.log(`✅ Generated ${embeddings.length} embeddings`);

  console.log('🗄️  Storing in ChromaDB...');
  const collection = await chroma.getOrCreateCollection({ name: 'test_docs' });
  await collection.add({
    ids: chunks.map((_, i) => `chunk-${i}`),
    embeddings,
    documents: chunks,
  });
  console.log('✅ Stored in ChromaDB');

  const question = process.argv[2] || 'What is this document about?';
  console.log(`\n❓ Question: "${question}"`);

  const qEmbedding = (await embed([question]))[0];
  const results = await collection.query({
    queryEmbeddings: [qEmbedding],
    nResults: TOP_K,
  });

  const retrieved = (results.documents[0] ?? []) as string[];
  console.log(`\n📚 Retrieved ${retrieved.length} relevant chunks`);

  const context = retrieved.join('\n\n---\n\n');
  const prompt = `Answer the question using ONLY the context below. If the answer is not in the context, say "I don't know based on the provided documents."\n\nContext:\n${context}\n\nQuestion: ${question}\n\nAnswer:`;

  console.log('🤖 Generating answer with qwen3.5:4b...\n');
  const response = await ollama.generate({ model: GEN_MODEL, prompt });

  console.log('=== ANSWER ===');
  console.log(response.response);
  console.log('\n=== SOURCES ===');
  retrieved.forEach((c, i) => {
    console.log(`\n[Chunk ${i + 1}] ${c.slice(0, 200)}...`);
  });
}

main().catch(err => {
  console.error('❌ Pipeline failed:', err);
  process.exit(1);
});