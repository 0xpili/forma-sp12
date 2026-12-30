import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
const files = new Set([
  'index.html',
  'Forma.html',
  'audio.js',
  'project.js',
  'graphics.js',
  'app.js',
  'style.css',
])
const types = { html: 'text/html', js: 'text/javascript', css: 'text/css' }
const host = '127.0.0.1',
  port = 8123
createServer(async (req, res) => {
  const name = req.url === '/' ? 'index.html' : req.url.slice(1)
  if (req.headers.host !== host + ':' + port || !files.has(name) || !['GET', 'HEAD'].includes(req.method)) {
    res.writeHead(404).end()
    return
  }
  try {
    const bytes = await readFile(new URL(name, import.meta.url))
    res.writeHead(200, {
      'Content-Type': types[name.split('.').pop()] + '; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Cache-Control': 'no-store',
      'Permissions-Policy': 'microphone=(self), camera=()',
    })
    res.end(bytes)
  } catch {
    res.writeHead(500).end()
  }
}).listen(port, host, () => console.log('Forma at http://127.0.0.1:8123'))
