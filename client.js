window.__ModuleLoader__.load({
  id: '@jiangzhenguo/dsh-safebox',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const NS = 'safebox'
    const ENTRY_ID = 'safebox'
    const KINDS = ['account', 'api-token', 'secret-text']

    const zh = {
      nav: 'Safebox 密钥',
      title: 'Safebox 密钥管理',
      intro: '在本机管理账号密码、API Token 和加密文本。秘密值只写入本机凭据存储，不会显示在页面、聊天或模型上下文中。',
      agentNote: 'Agent 只能读取密钥引用和已确认的使用目标，不能读取秘密值。新增或修改使用目标需由你在这里保存确认。',
      add: '新增密钥',
      import: '本地导入',
      importHint: '导入 JSON 数组或 { "items": [...] }；每项包含 name、kind、secret，可选 username、target。选择文件后还需确认。',
      empty: '还没有密钥。新增一条，或从本地 JSON 文件导入。',
      loading: '正在读取本机密钥列表…',
      name: '名称',
      namePlaceholder: '例如：生产环境 API',
      kind: '类型',
      'kind.account': '账号密码',
      'kind.api-token': 'API Token',
      'kind.secret-text': '加密文本',
      username: '账号',
      usernamePlaceholder: '用户名或邮箱（可选）',
      target: '使用目标',
      targetPlaceholder: '例如：https://api.example.com（可选）',
      secret: '秘密值',
      secretCreatePlaceholder: '输入后只保存，不再回显',
      secretEditPlaceholder: '留空表示保留当前秘密值',
      save: '确认保存',
      saving: '保存中…',
      cancel: '取消',
      edit: '编辑',
      remove: '删除',
      reference: '密钥引用',
      noTarget: '未设置使用目标',
      deleteTitle: '删除这条密钥？',
      deleteDescription: '将删除本机保存的秘密值和引用元数据，此操作不能撤销。',
      confirmDelete: '确认删除',
      importTitle: '确认导入本地文件',
      importCount: '将导入 {count} 条密钥。文件中的秘密值只会写入本机凭据存储。',
      confirmImport: '确认导入',
      importInvalid: '无法导入：请选择符合格式要求的 JSON 文件，每条名称和秘密值都不能为空。',
      saved: '已保存。',
      deleted: '已删除。',
      imported: '导入完成。',
      error: '操作失败，请重试。若仍失败，请检查本机凭据存储是否可写。',
      closeEditor: '收起编辑',
    }

    const en = {
      nav: 'Safebox secrets',
      title: 'Safebox secret manager',
      intro: 'Manage account passwords, API tokens, and secret text on this machine. Values are written only to the local credential store and never appear in this page, chat, or model context.',
      agentNote: 'The agent can read only secret references and confirmed usage targets, never secret values. Adding or changing a usage target requires your explicit save here.',
      add: 'Add secret',
      import: 'Import locally',
      importHint: 'Import a JSON array or { "items": [...] }. Each item needs name, kind, and secret; username and target are optional. You confirm after choosing a file.',
      empty: 'No secrets yet. Add one or import a local JSON file.',
      loading: 'Reading the local secret list…',
      name: 'Name',
      namePlaceholder: 'For example, Production API',
      kind: 'Type',
      'kind.account': 'Account password',
      'kind.api-token': 'API token',
      'kind.secret-text': 'Secret text',
      username: 'Account',
      usernamePlaceholder: 'Username or email (optional)',
      target: 'Usage target',
      targetPlaceholder: 'For example, https://api.example.com (optional)',
      secret: 'Secret value',
      secretCreatePlaceholder: 'Write-only: saved values are never shown',
      secretEditPlaceholder: 'Leave blank to keep the current secret',
      save: 'Confirm and save',
      saving: 'Saving…',
      cancel: 'Cancel',
      edit: 'Edit',
      remove: 'Delete',
      reference: 'Secret reference',
      noTarget: 'No usage target set',
      deleteTitle: 'Delete this secret?',
      deleteDescription: 'This removes the local secret value and its reference metadata. This cannot be undone.',
      confirmDelete: 'Confirm deletion',
      importTitle: 'Confirm local import',
      importCount: 'Import {count} secrets. Their values are written only to the local credential store.',
      confirmImport: 'Confirm import',
      importInvalid: 'Cannot import: choose a valid JSON file with a non-empty name and secret for every item.',
      saved: 'Saved.',
      deleted: 'Deleted.',
      imported: 'Import complete.',
      error: 'The operation failed. Try again, and check that the local credential store is writable.',
      closeEditor: 'Close editor',
    }

    const css = `
      .dsh-safebox-section{box-sizing:border-box;width:100%;max-width:760px;color:var(--dsw-alias-label-primary);display:flex;flex-direction:column;gap:14px;font-size:14px;line-height:22px}
      .dsh-safebox-section *{box-sizing:border-box}
      .dsh-safebox-title{margin:0;font-size:18px;font-weight:600;line-height:26px}
      .dsh-safebox-intro,.dsh-safebox-note{margin:0;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:20px}
      .dsh-safebox-note{border-left:2px solid var(--dsw-alias-border-l3);padding-left:10px}
      .dsh-safebox-toolbar,.dsh-safebox-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
      .dsh-safebox-button{border:0;border-radius:var(--dsw-radius-md);min-height:34px;padding:6px 12px;font:inherit;font-size:13px;cursor:pointer;background:var(--dsw-alias-interactive-bg);color:var(--dsw-alias-label-primary)}
      .dsh-safebox-button:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}
      .dsh-safebox-button:focus-visible,.dsh-safebox-input:focus-visible{outline:var(--dsw-focus-ring-width,2px) solid var(--dsw-focus-ring-color,var(--dsw-alias-state-business-primary));outline-offset:1px}
      .dsh-safebox-button:disabled{opacity:.55;cursor:default}
      .dsh-safebox-primary{background:var(--dsw-alias-state-business-primary);color:var(--dsw-alias-label-on-color,var(--dsw-alias-label-primary))}
      .dsh-safebox-primary:hover:not(:disabled){background:var(--dsw-alias-state-business-primary)}
      .dsh-safebox-danger{color:var(--dsw-alias-state-error-primary)}
      .dsh-safebox-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px}
      .dsh-safebox-card,.dsh-safebox-editor,.dsh-safebox-confirm{border:.5px solid var(--dsw-alias-settings-card-stroke,var(--dsw-alias-border-l2));border-radius:var(--dsw-radius-xl);background:var(--dsw-alias-settings-card-fill,var(--dsw-alias-bg-layer-1));padding:14px;display:flex;flex-direction:column;gap:12px}
      .dsh-safebox-cardHead{display:flex;align-items:center;gap:8px;min-width:0}
      .dsh-safebox-cardName{font-weight:600;overflow-wrap:anywhere}
      .dsh-safebox-tag{border:.5px solid var(--dsw-alias-border-l3);border-radius:var(--dsw-radius-xs);color:var(--dsw-alias-label-secondary);padding:0 6px;font-size:11px;line-height:18px;white-space:nowrap}
      .dsh-safebox-cardHead .dsh-safebox-actions{margin-left:auto}
      .dsh-safebox-meta{margin:0;display:grid;grid-template-columns:max-content minmax(0,1fr);gap:4px 12px;font-size:12px;line-height:20px}
      .dsh-safebox-meta dt{color:var(--dsw-alias-label-secondary)}
      .dsh-safebox-meta dd{margin:0;overflow-wrap:anywhere}
      .dsh-safebox-ref{font-family:var(--ds-font-family-code,monospace)}
      .dsh-safebox-field{display:flex;flex-direction:column;gap:5px}
      .dsh-safebox-label{color:var(--dsw-alias-label-secondary);font-size:12px;line-height:18px}
      .dsh-safebox-input{width:100%;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-md);background:var(--dsw-alias-bg-input,var(--dsw-alias-bg-layer-1));color:var(--dsw-alias-label-primary);padding:8px 10px;font:inherit;font-size:13px;line-height:20px}
      textarea.dsh-safebox-input{min-height:88px;resize:vertical;font-family:var(--ds-font-family-code,monospace)}
      .dsh-safebox-confirmTitle{margin:0;font-size:14px;font-weight:600}
      .dsh-safebox-confirmText{margin:0;color:var(--dsw-alias-label-secondary);font-size:13px}
      .dsh-safebox-importNames{margin:0;padding-left:20px;max-height:140px;overflow:auto;color:var(--dsw-alias-label-secondary);font-size:12px}
      .dsh-safebox-status{margin:0;color:var(--dsw-alias-label-secondary);font-size:13px}
      .dsh-safebox-error{margin:0;color:var(--dsw-alias-state-error-primary);font-size:13px}
      .dsh-safebox-success{margin:0;color:var(--dsw-alias-state-success-primary);font-size:13px}
      .dsh-safebox-file{display:none}
    `

    function LockIcon({ size = 16 }) {
      return h('svg', {
        width: size, height: size, viewBox: '0 0 20 20', fill: 'none',
        stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round',
        strokeLinejoin: 'round', 'aria-hidden': true,
      },
      h('rect', { x: 4, y: 8.5, width: 12, height: 9, rx: 2 }),
      h('path', { d: 'M6.5 8.5V6a3.5 3.5 0 0 1 7 0v2.5M10 12v2.2' }))
    }

    function Field({ label, children }) {
      return h('label', { className: 'dsh-safebox-field' },
        h('span', { className: 'dsh-safebox-label' }, label), children)
    }

    function Editor({ initial, busy, onCancel, onSave, t }) {
      const editing = initial !== undefined
      const [name, setName] = React.useState(initial?.name ?? '')
      const [kind, setKind] = React.useState(initial?.kind ?? 'account')
      const [username, setUsername] = React.useState(initial?.username ?? '')
      const [target, setTarget] = React.useState(initial?.target ?? '')
      const [secret, setSecret] = React.useState('')
      const valid = name.trim().length > 0 && (!editing || secret.length === 0 || secret.length <= 65536) && (editing || secret.length > 0)
      const inputProps = { className: 'dsh-safebox-input', disabled: busy }
      return h('form', {
        className: 'dsh-safebox-editor',
        onSubmit: (event) => {
          event.preventDefault()
          if (valid && !busy) onSave({ name: name.trim(), kind, username: username.trim(), target: target.trim(), secret })
        },
      },
      h(Field, { label: t('name') }, h('input', {
        ...inputProps, value: name, maxLength: 200, required: true,
        placeholder: t('namePlaceholder'), onChange: (event) => setName(event.target.value),
      })),
      h(Field, { label: t('kind') }, h('select', {
        ...inputProps, value: kind, onChange: (event) => setKind(event.target.value),
      }, KINDS.map((value) => h('option', { key: value, value }, t(`kind.${value}`))))),
      kind === 'account' && h(Field, { label: t('username') }, h('input', {
        ...inputProps, value: username, maxLength: 500,
        autoComplete: 'username', placeholder: t('usernamePlaceholder'),
        onChange: (event) => setUsername(event.target.value),
      })),
      h(Field, { label: t('target') }, h('input', {
        ...inputProps, value: target, maxLength: 2000,
        placeholder: t('targetPlaceholder'), onChange: (event) => setTarget(event.target.value),
      })),
      h(Field, { label: t('secret') },
        kind === 'secret-text'
          ? h('textarea', {
              ...inputProps, value: secret, maxLength: 65536,
              required: !editing, autoComplete: 'new-password',
              placeholder: t(editing ? 'secretEditPlaceholder' : 'secretCreatePlaceholder'),
              onChange: (event) => setSecret(event.target.value),
            })
          : h('input', {
              ...inputProps, value: secret, maxLength: 65536, required: !editing,
              type: 'password', autoComplete: 'new-password',
              placeholder: t(editing ? 'secretEditPlaceholder' : 'secretCreatePlaceholder'),
              onChange: (event) => setSecret(event.target.value),
            })),
      h('div', { className: 'dsh-safebox-actions' },
        h('button', { type: 'button', className: 'dsh-safebox-button', disabled: busy, onClick: onCancel }, t('cancel')),
        h('button', { type: 'submit', className: 'dsh-safebox-button dsh-safebox-primary', disabled: busy || !valid }, busy ? t('saving') : t('save'))))
    }

    function newIdentity() {
      const id = `item-${globalThis.crypto.randomUUID()}`
      return { id, ref: `SAFEBOX_${id.replaceAll('-', '_').toUpperCase()}` }
    }

    function currentItems(form) {
      return form.getSnapshot().value?.items ?? []
    }

    async function checked(result) {
      const answer = await result
      if (!answer.ok) throw answer.error
      return answer.value
    }

    function readImport(text) {
      if (text.length > 1000000) throw new Error('import too large')
      const root = JSON.parse(text)
      const rows = Array.isArray(root) ? root : root?.items
      if (!Array.isArray(rows) || rows.length === 0 || rows.length > 100) throw new Error('invalid items')
      return rows.map((row) => {
        if (typeof row !== 'object' || row === null || Array.isArray(row)) throw new Error('invalid item')
        const name = typeof row.name === 'string' ? row.name.trim() : ''
        const kind = KINDS.includes(row.kind) ? row.kind : ''
        const secret = typeof row.secret === 'string' ? row.secret : ''
        const username = row.username === undefined ? '' : typeof row.username === 'string' ? row.username.trim() : ''
        const target = row.target === undefined ? '' : typeof row.target === 'string' ? row.target.trim() : ''
        if (!name || name.length > 200 || !kind || !secret || secret.length > 65536 || username.length > 500 || target.length > 2000) throw new Error('invalid item')
        return { name, kind, secret, username, target }
      })
    }

    function SafeboxSection({ form, credentials, t }) {
      const subscribe = React.useCallback((listener) => form.subscribe(listener), [form])
      const getSnapshot = React.useCallback(() => form.getSnapshot(), [form])
      const snapshot = React.useSyncExternalStore(subscribe, getSnapshot)
      const items = snapshot.value?.items ?? []
      const [editor, setEditor] = React.useState(null)
      const [deleteId, setDeleteId] = React.useState(null)
      const [pendingImport, setPendingImport] = React.useState(null)
      const [busy, setBusy] = React.useState(false)
      const [error, setError] = React.useState('')
      const [notice, setNotice] = React.useState('')
      const fileInput = React.useRef(null)

      const run = async (operation, success) => {
        setBusy(true)
        setError('')
        setNotice('')
        try {
          await operation()
          setNotice(success)
        } catch {
          setError('error')
        } finally {
          setBusy(false)
        }
      }

      const create = (draft) => run(async () => {
        const identity = newIdentity()
        const now = Date.now()
        const item = { ...identity, ...draft, secret: undefined, createdAt: now, updatedAt: now }
        delete item.secret
        await checked(credentials.set(identity.ref, draft.secret))
        try {
          if (!await form.set('items', [...currentItems(form), item])) throw new Error('settings write refused')
        } catch (error) {
          await checked(credentials.unset(identity.ref)).catch(() => {})
          throw error
        }
        setEditor(null)
      }, 'saved')

      const update = (initial, draft) => run(async () => {
        if (draft.secret) await checked(credentials.set(initial.ref, draft.secret))
        const next = currentItems(form).map((item) => item.id === initial.id
          ? { ...item, name: draft.name, kind: draft.kind, username: draft.username, target: draft.target, updatedAt: Date.now() }
          : item)
        if (!next.some((item) => item.id === initial.id)) throw new Error('item missing')
        if (!await form.set('items', next)) throw new Error('settings write refused')
        setEditor(null)
      }, 'saved')

      const remove = (item) => run(async () => {
        const previous = currentItems(form)
        if (!await form.set('items', previous.filter((candidate) => candidate.id !== item.id))) throw new Error('settings write refused')
        try {
          await checked(credentials.unset(item.ref))
        } catch (error) {
          await form.set('items', previous)
          throw error
        }
        setDeleteId(null)
      }, 'deleted')

      const chooseImport = async (event) => {
        const file = event.target.files?.[0]
        event.target.value = ''
        if (!file) return
        setError('')
        setNotice('')
        try {
          if (file.size > 1000000) throw new Error('import too large')
          setPendingImport(await readImport(await file.text()))
        } catch {
          setPendingImport(null)
          setError('importInvalid')
        }
      }

      const importConfirmed = () => run(async () => {
        const drafts = pendingImport ?? []
        if (drafts.length === 0) throw new Error('nothing to import')
        const now = Date.now()
        const additions = drafts.map((draft) => {
          const item = { ...newIdentity(), ...draft, secret: undefined, createdAt: now, updatedAt: now }
          delete item.secret
          return item
        })
        const stored = []
        try {
          for (let index = 0; index < drafts.length; index++) {
            await checked(credentials.set(additions[index].ref, drafts[index].secret))
            stored.push(additions[index].ref)
          }
          if (!await form.set('items', [...currentItems(form), ...additions])) throw new Error('settings write refused')
        } catch (error) {
          await Promise.all(stored.map((ref) => checked(credentials.unset(ref)).catch(() => {})))
          throw error
        }
        setPendingImport(null)
      }, 'imported')

      return h('section', { className: 'dsh-safebox-section' },
        h('style', null, css),
        h('h2', { className: 'dsh-safebox-title' }, t('title')),
        h('p', { className: 'dsh-safebox-intro' }, t('intro')),
        h('p', { className: 'dsh-safebox-note' }, t('agentNote')),
        h('div', { className: 'dsh-safebox-toolbar' },
          h('button', {
            type: 'button', className: 'dsh-safebox-button dsh-safebox-primary', disabled: busy,
            onClick: () => { setEditor(editor?.mode === 'create' ? null : { mode: 'create' }); setDeleteId(null); setError(''); setNotice('') },
          }, editor?.mode === 'create' ? t('closeEditor') : t('add')),
          h('button', {
            type: 'button', className: 'dsh-safebox-button', disabled: busy,
            onClick: () => { fileInput.current?.click(); setDeleteId(null); setError(''); setNotice('') },
          }, t('import')),
          h('input', { ref: fileInput, className: 'dsh-safebox-file', type: 'file', accept: '.json,application/json', onChange: chooseImport, tabIndex: -1 })),
        h('p', { className: 'dsh-safebox-status' }, t('importHint')),
        error && h('p', { className: 'dsh-safebox-error', role: 'alert' }, t(error)),
        notice && h('p', { className: 'dsh-safebox-success', role: 'status' }, t(notice)),
        editor && h(Editor, {
          key: editor.mode === 'edit' ? editor.item.id : 'create',
          initial: editor.item, busy, t,
          onCancel: () => setEditor(null),
          onSave: (draft) => editor.mode === 'edit' ? update(editor.item, draft) : create(draft),
        }),
        pendingImport && h('div', { className: 'dsh-safebox-confirm', role: 'group', 'aria-label': t('importTitle') },
          h('h3', { className: 'dsh-safebox-confirmTitle' }, t('importTitle')),
          h('p', { className: 'dsh-safebox-confirmText' }, t('importCount', { count: pendingImport.length })),
          h('ul', { className: 'dsh-safebox-importNames' }, pendingImport.map((item, index) => h('li', { key: `${index}-${item.name}` }, item.name))),
          h('div', { className: 'dsh-safebox-actions' },
            h('button', { type: 'button', className: 'dsh-safebox-button', disabled: busy, onClick: () => setPendingImport(null) }, t('cancel')),
            h('button', { type: 'button', className: 'dsh-safebox-button dsh-safebox-primary', disabled: busy, onClick: importConfirmed }, busy ? t('saving') : t('confirmImport')))),
        snapshot.status === 'loading'
          ? h('p', { className: 'dsh-safebox-status' }, t('loading'))
          : items.length === 0
            ? h('p', { className: 'dsh-safebox-status' }, t('empty'))
            : h('ul', { className: 'dsh-safebox-list' }, items.map((item) => h('li', { key: item.id },
                h('article', { className: 'dsh-safebox-card' },
                  h('div', { className: 'dsh-safebox-cardHead' },
                    h('span', { className: 'dsh-safebox-cardName' }, item.name),
                    h('span', { className: 'dsh-safebox-tag' }, t(`kind.${item.kind}`)),
                    h('div', { className: 'dsh-safebox-actions' },
                      h('button', { type: 'button', className: 'dsh-safebox-button', disabled: busy, onClick: () => { setEditor({ mode: 'edit', item }); setDeleteId(null); setError(''); setNotice('') } }, t('edit')),
                      h('button', { type: 'button', className: 'dsh-safebox-button dsh-safebox-danger', disabled: busy, onClick: () => { setDeleteId(item.id); setEditor(null); setError(''); setNotice('') } }, t('remove')))),
                  h('dl', { className: 'dsh-safebox-meta' },
                    h('dt', null, t('reference')), h('dd', { className: 'dsh-safebox-ref' }, item.ref),
                    item.username && h(React.Fragment, { key: 'username' }, h('dt', null, t('username')), h('dd', null, item.username)),
                    h('dt', null, t('target')), h('dd', null, item.target || t('noTarget'))),
                  deleteId === item.id && h('div', { className: 'dsh-safebox-confirm' },
                    h('h3', { className: 'dsh-safebox-confirmTitle' }, t('deleteTitle')),
                    h('p', { className: 'dsh-safebox-confirmText' }, t('deleteDescription')),
                    h('div', { className: 'dsh-safebox-actions' },
                      h('button', { type: 'button', className: 'dsh-safebox-button', disabled: busy, onClick: () => setDeleteId(null) }, t('cancel')),
                      h('button', { type: 'button', className: 'dsh-safebox-button dsh-safebox-danger', disabled: busy, onClick: () => remove(item) }, t('confirmDelete')))))))))
    }

    return {
      inject: ['slots', 'locale', 'configForms', 'remote', 'remote.credentials'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'safebox: dictionaries')
        const t = ctx.locale.bind(NS)
        ctx.slots.inject('settings.section', () => ctx.slots.register({
          name: 'settings.section', id: ENTRY_ID, order: 60,
          label: () => t('nav'), locale: NS,
          inject: () => ({ form: ctx.configForms.get(ENTRY_ID), credentials: ctx.remote.credentials }),
        }, SafeboxSection))
        ctx.slots.inject('settings.section.icon', () => ctx.slots.register({
          name: 'settings.section.icon', id: ENTRY_ID, locale: NS,
        }, LockIcon))
      },
    }
  },
})
