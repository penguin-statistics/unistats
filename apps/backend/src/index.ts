import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { RPCHandler } from '@orpc/server/fetch'
import { auth } from './auth'
import { router } from './router'

const app = new Hono()

app.use(
  '*',
  cors({
    origin: ['http://localhost:5173'],
    credentials: true,
  })
)

app.on(['GET', 'POST'], '/api/auth/**', (c) => {
  return auth.handler(c.req.raw)
})

const rpcHandler = new RPCHandler(router)

app.all('/rpc/*', async (c) => {
  const { response } = await rpcHandler.handle(c.req.raw, {
    prefix: '/rpc',
    context: {},
  })
  return response ?? new Response('Not found', { status: 404 })
})

app.get('/', (c) => {
  return c.json({ message: 'Penguin Unistats API' })
})

const port = Number(process.env['PORT']) || 3000
console.log(`Server running on http://localhost:${port}`)

export default {
  port,
  fetch: app.fetch,
}
