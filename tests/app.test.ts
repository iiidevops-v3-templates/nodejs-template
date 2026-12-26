import assert from 'node:assert/strict'
import { after, test } from 'node:test'

import { buildApp } from '../src/app.ts'

const app = buildApp()
after(() => app.close())

test('health', async () => {
  const response = await app.inject('/health')
  assert.equal(response.statusCode, 200)
  assert.deepEqual(response.json(), { status: 'ok' })
})

for (const [url, message] of [
  ['/hello', 'Hello, World!'],
  ['/hello?name=Amy', 'Hello, Amy!'],
]) {
  test(`${url} says ${message}`, async () => {
    const response = await app.inject(url)
    assert.deepEqual(response.json(), { message })
  })
}

test('hello rejects an empty name and a long one', async () => {
  for (const name of ['', 'a'.repeat(51)]) {
    const response = await app.inject({ url: '/hello', query: { name } })
    assert.equal(response.statusCode, 400)
  }
})
