const paths = {
  folder: 'M2 6Q2 4 4 4H10L12 7H20Q22 7 22 9V18Q22 20 20 20H4Q2 20 2 18Z',
  down: 'm6 9 6 6 6-6',
  close: 'M6 6L18 18M6 18L18 6',
  keyboard: 'M2 5H22V19H2ZM6 9h.2m3.8 0h.2m3.8 0h.2m3.8 0h.2M6 12h.2m3.8 0h.2m3.8 0h.2m3.8 0h.2M8 15h8',
  settings: 'M3 7h4m4 0h10M3 17h10m4 0h4M7 7a2 2 0 1 0 4 0a2 2 0 1 0-4 0M13 17a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
  reverse: 'M3 8h17l-4-4M21 16H4l4 4',
  upload: 'M12 15V3m-5 5 5-5 5 5M4 15v5h16v-5',
  mic: 'M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0ZM5 10a7 7 0 0 0 14 0M12 17v4m-3 0h6',
  play: 'M6 4 20 12 6 20Z',
  stop: 'M5 5H19V19H5Z',
  swing: 'M2 12Q7 0 12 12T22 12',
  undo: 'M4 10h10a6 6 0 0 1 0 12H9M9 5l-5 5 5 5',
  trash: 'M3 6h18M9 3h6M6 6l1 15h10l1-15M10 10v7m4-7v7',
}
export function icon(name) {
  return (
    '<svg aria-hidden="true" viewBox="0 0 24 24" fill="' +
    (['play', 'stop'].includes(name) ? 'currentColor' : 'none') +
    '" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    paths[name] +
    '"/></svg>'
  )
}
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('')
const circle = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}"/>`
const lines = (n, fn) => repeat(n, (i) => '<path d="' + fn(i) + '"/>')
const shapes = [
  '<path fill-rule="evenodd" d="M24 2a22 22 0 1 0 .01 0M24 9a15 15 0 1 0 .01 0"/>' + circle(24, 24, 10),
  '<clipPath id="disc">' +
    circle(24, 24, 22) +
    '</clipPath><g clip-path="url(#disc)" transform="rotate(-33 24 24)">' +
    repeat(8, (i) => `<rect y="${i * 6 + 1}" width="48" height="4"/>`) +
    '</g>',
  lines(3, (i) => `M3 ${32 - i * 9}l21 -10 21 10v6l-21-10-21 10Z`),
  repeat(12, (i) => `<rect x="22" y="2" width="4" height="16" transform="rotate(${i * 30} 24 24)"/>`),
  lines(4, (i) => `M${3 + i * 10} 40l${i - 1} -${22 + (i % 2) * 12}h7l${1 - i} ${22 + (i % 2) * 12}Z`),
  '<path d="M2 35 35 2h11L13 35Zm12 11 32-32v11L25 46Z"/>',
  repeat(
    3,
    (i) =>
      `<ellipse cx="24" cy="${12 + i * 11}" rx="21" ry="7" fill="none" stroke="currentColor" stroke-width="3"/>`,
  ),
  repeat(5, (i) => repeat(5, (j) => circle(i * 9 + 6, j * 9 + 6, 1.4 + ((i + j) % 4) * 0.72))),
  lines(3, (i) => `M2 ${14 + i * 10}q11 -13 22 -3t22 -3v7q-11 13-22 3t-22 3Z`),
  lines(4, (i) => `M${4 + i * 10} 40v-30l7 -4v30Z`),
  '<path d="m24 1 5 18 18 5-18 5-5 18-5-18-18-5 18-5Z"/>',
  '<path d="M2 36Q18 33 19 7Q24 -2 29 7Q30 33 46 36Z"/>' + circle(24, 40, 5),
]
export const glyph = (i) =>
  '<svg aria-hidden="true" viewBox="0 0 48 48" fill="currentColor">' + shapes[i] + '</svg>'
