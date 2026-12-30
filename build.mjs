// Combine the four local modules into an isolated script for file:// use.
import { readFileSync, writeFileSync } from 'node:fs'
import { Script } from 'node:vm'
import { createHash } from 'node:crypto'
const hash = (data) => "'sha256-" + createHash('sha256').update(data).digest('base64') + "'"
const read = (file) => readFileSync(file, 'utf8')
const script = ['audio.js', 'graphics.js', 'project.js', 'app.js']
  .map((file) =>
    read(file)
      .replace(/^import \{[^}]*\} from [^\n]+/gm, '')
      .replace(/^export /gm, ''),
  )
  .join('\n')
const js = '(()=>{"use strict";\n' + script + '\n})()'
new Script(js, {filename:'Forma.html'})
const html = read('index.html')
  .replace("script-src 'self'", 'script-src ' + hash(js))
  .replace("style-src 'self'", 'style-src ' + hash(read('style.css')))
  .replace(/<link rel="stylesheet"[^>]*>/, () => '<style>' + read('style.css') + '</style>')
  .replace(/<script type="module"[^>]*><\/script>/, () => '<script>' + js + '</script>')
writeFileSync('Forma.html', html)
