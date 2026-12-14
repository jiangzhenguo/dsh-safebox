import z from '@deepseek-ai/schemastery'

const itemSchema = z.object({
  id: z.string().pattern(/^item-[a-z0-9-]+$/),
  name: z.string().min(1).max(200),
  kind: z.union([z.const('account'), z.const('api-token'), z.const('secret-text')]),
  username: z.string().max(500),
  target: z.string().max(2000),
  ref: z.string().pattern(/^SAFEBOX_[A-Z0-9_]+$/),
  createdAt: z.number(),
  updatedAt: z.number(),
})

/** Only non-secret metadata is kept in configuration; values use the credential store. */
export const Config = z.object({
  items: z.array(itemSchema).default([]).volatile(),
})

export const inject = ['tools']

const output = {
  schema: {
    type: 'object',
    additionalProperties: false,
    properties: {
      items: {
        type: 'array',
        items: {
          type: 'object',
          additionalProperties: false,
          properties: {
            id: { type: 'string' },
            name: { type: 'string' },
            kind: { type: 'string', enum: ['account', 'api-token', 'secret-text'] },
            username: { type: 'string' },
            target: { type: 'string' },
            ref: { type: 'string' },
            createdAt: { type: 'number' },
            updatedAt: { type: 'number' },
          },
          required: ['id', 'name', 'kind', 'username', 'target', 'ref', 'createdAt', 'updatedAt'],
        },
      },
    },
    required: ['items'],
  },
  render: (_args, value) => [{ type: 'text', text: JSON.stringify(value) }],
}

function publicItem(item) {
  return {
    id: item.id,
    name: item.name,
    kind: item.kind,
    username: item.username,
    target: item.target,
    ref: item.ref,
    createdAt: item.createdAt,
    updatedAt: item.updatedAt,
  }
}

export function apply(ctx, config) {
  // Keep the hand-built management section instead of an auto-generated Config page.
  ctx.inject(['settings'], (child) => {
    child.effect(() => child.settings.configure({ auto: false }, ctx.fiber))
  })

  ctx.effect(() => ctx.tools.register({
    name: 'safebox_list',
    description: 'List Safebox secret references and their user-confirmed usage targets. Returns metadata only, never secret values. Creating or importing secrets and adding usage targets are user-only actions in Settings.',
    parameters: { type: 'object', properties: {}, additionalProperties: false },
    output,
    execute: () => Promise.resolve({
      items: config.items.get().map(publicItem),
    }),
    isConcurrencySafe: () => true,
  }), 'safebox: read-only reference tool')
}
