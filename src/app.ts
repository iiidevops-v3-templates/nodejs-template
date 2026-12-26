import Fastify, { type FastifyServerOptions } from 'fastify'

export function buildApp(options: FastifyServerOptions = {}) {
  const app = Fastify(options)

  // The container's health check calls this
  app.get('/health', () => ({ status: 'ok' }))

  // An example of an API endpoint: replace it with your own
  app.get<{ Querystring: { name: string } }>(
    '/hello',
    {
      schema: {
        querystring: {
          type: 'object',
          properties: { name: { type: 'string', minLength: 1, maxLength: 50, default: 'World' } },
        },
      },
    },
    (request) => ({ message: `Hello, ${request.query.name}!` }),
  )

  return app
}
