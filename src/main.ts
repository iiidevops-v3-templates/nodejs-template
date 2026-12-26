import { buildApp } from './app.ts'

const app = buildApp({ logger: true })

// Finish the open requests when the container stops
for (const signal of ['SIGINT', 'SIGTERM']) {
  process.once(signal, () => app.close())
}

await app.listen({ host: process.env.HOST ?? 'localhost', port: Number(process.env.PORT ?? 8080) })
