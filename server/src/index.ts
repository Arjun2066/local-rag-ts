import { Hono } from 'hono'
import { serve } from '@hono/node-server'

const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello Hono! The server is running perfectly.')
})

// 1. Vercel looks for this default export to deploy your API
export default app

// 2. This block ONLY runs on your local laptop so you can test it
if (process.env.NODE_ENV !== 'production') {
  const port = 3000
  serve({
    fetch: app.fetch,
    port
  }, (info) => {
    console.log(`\n🚀 Server is running on http://localhost:${info.port}\n`)
  })
}