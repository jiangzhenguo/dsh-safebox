import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

import { apply, Config, inject } from '../index.js'

function createHarness(items) {
  const tools = new Map()
  const settings = []
  const ctx = {
    inject(_dependencies, callback) {
      const child = {
        effect: (operation) => operation(),
        settings: {
          configure: (...args) => settings.push(args),
        },
      }
      callback(child)
    },
    effect: (operation) => operation(),
    tools: {
      register(definition) {
        tools.set(definition.name, definition)
        return () => tools.delete(definition.name)
      },
    },
  }

  apply(ctx, { items: { get: () => items } })
  return { tools, settings }
}

test('default configuration contains no secret values', () => {
  const config = new Config()
  assert.deepEqual(config.items.get(), [])
  assert.equal(inject.includes('tools'), true)
})

test('safebox_list returns only allowlisted metadata', async () => {
  const now = Date.now()
  const items = [{
    id: 'item-test',
    name: 'GitLab test',
    kind: 'api-token',
    username: 'test-user',
    target: 'https://gitlab.example.com/',
    ref: 'SAFEBOX_ITEM_TEST',
    createdAt: now,
    updatedAt: now,
    secret: 'must-not-leak',
    password: 'must-not-leak-either',
  }]
  const { tools, settings } = createHarness(items)
  const tool = tools.get('safebox_list')

  assert.ok(tool)
  assert.deepEqual(tool.parameters, { type: 'object', properties: {}, additionalProperties: false })
  assert.equal(settings.length, 1)

  const result = await tool.execute()
  assert.deepEqual(result, {
    items: [{
      id: 'item-test',
      name: 'GitLab test',
      kind: 'api-token',
      username: 'test-user',
      target: 'https://gitlab.example.com/',
      ref: 'SAFEBOX_ITEM_TEST',
      createdAt: now,
      updatedAt: now,
    }],
  })
  assert.equal(JSON.stringify(result).includes('must-not-leak'), false)
})

test('client has no credential read or reveal operation', () => {
  const client = readFileSync(new URL('../client.js', import.meta.url), 'utf8')
  assert.equal(/remote\.credentials\.(?:resolve|read|get|reveal)\b/.test(client), false)
  assert.equal(client.includes("ctx.slots.inject('settings.section'"), true)
  assert.equal(client.includes("'remote:credentials'"), true)
  assert.equal(client.includes("'remote.credentials'"), false)
})
