import { Hono } from 'hono'
import { serve } from '@hono/node-server'

const app = new Hono()

app.get('/', (c) => {
  return c.text('Hello Hono! The server is running perfectly.')
})

export default app

if (process.env.NODE_ENV !== 'production') {
  const port = 3000
  serve({
    fetch: app.fetch,
    port
  }, (info) => {
    console.log(`\n🚀 Server is running on http://localhost:${info.port}\n`)
  })
}