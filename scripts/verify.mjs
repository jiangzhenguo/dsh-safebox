import { execFileSync } from 'node:child_process'
import { readFileSync, statSync } from 'node:fs'

const pkg = JSON.parse(readFileSync('package.json', 'utf8'))
const patch = readFileSync('cordis.patch.yml', 'utf8')
const client = readFileSync('client.js', 'utf8')

for (const file of ['index.js', 'client.js', 'scripts/verify.mjs']) {
  execFileSync(process.execPath, ['--check', file], { stdio: 'inherit' })
}

for (const file of ['index.js', 'client.js', 'cordis.patch.yml', 'icon.svg', 'locale/en.json', 'locale/zh.json', 'README.md']) {
  statSync(file)
}

for (const locale of ['en', 'zh']) {
  const messages = JSON.parse(readFileSync(`locale/${locale}.json`, 'utf8'))
  if (!messages.meta?.title || !messages.meta?.description) {
    throw new Error(`Missing plugin display metadata in locale/${locale}.json`)
  }
}

if (pkg.name !== '@jiangzhenguo/dsh-safebox') throw new Error('Unexpected package name')
if (!pkg.keywords?.includes('dsh-plugin')) throw new Error('Missing required dsh-plugin keyword')
if (pkg.repository?.url !== 'git+https://github.com/jiangzhenguo/dsh-safebox.git') {
  throw new Error('Repository URL does not match the GitHub project')
}
if (!pkg.engines?.dsh) throw new Error('Missing DSH compatibility declaration')
if (pkg.dependencies?.['@deepseek-ai/dsh-tools']) throw new Error('Unresolved dsh-tools dependency returned')
if (pkg.dsh?.bundle?.patch !== './cordis.patch.yml') throw new Error('Invalid bundle patch declaration')
if (pkg.exports?.['./client'] !== './client.js') throw new Error('Invalid client export')
if (!patch.includes('"id": "safebox"') || !patch.includes('"name": "@jiangzhenguo/dsh-safebox"')) {
  throw new Error('Bundle identity does not match package.json')
}
if (!client.includes("id: '@jiangzhenguo/dsh-safebox'") || !client.includes("const ENTRY_ID = 'safebox'")) {
  throw new Error('Client identity does not match the bundle')
}
if (statSync('icon.svg').size > 256 * 1024) throw new Error('Plugin icon exceeds 256 KiB')

console.log('Safebox manifest and static checks passed')
