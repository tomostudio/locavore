// Stops a production build while an article still has review markers in it,
// such as "[CHECK WITH ALEXA: closing time]". Preview and local builds only
// list them, so drafts can still be shared for review.
const fs = require('fs')
const path = require('path')

const ROOT = path.join(__dirname, '..', 'pages')
const MARKER = /\[CHECK\s+WITH\s+ALEXA[^\]]*\]/g

const files = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) return files(full)
    return /\.(jsx?|tsx?|mdx?)$/.test(entry.name) ? [full] : []
  })

const found = files(ROOT).flatMap((file) => {
  const source = fs.readFileSync(file, 'utf8')
  return [...source.matchAll(MARKER)].map((match) => ({
    file: path.relative(process.cwd(), file),
    line: source.slice(0, match.index).split('\n').length,
    text: match[0].replace(/\s+/g, ' '),
  }))
})

if (found.length === 0) process.exit(0)

const production = process.env.VERCEL_ENV === 'production'
const list = found.map((m) => `  ${m.file}:${m.line}  ${m.text}`).join('\n')
console[production ? 'error' : 'warn'](
  `${found.length} review marker(s) left in pages:\n${list}` +
    (production ? '\nProduction build stopped: resolve these first.' : ''),
)
process.exit(production ? 1 : 0)
