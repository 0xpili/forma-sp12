import { names, sounds } from './audio.js'
export const defaults = (name) => ({
  name,
  pitch: 0,
  filter: 100,
  decay: 100,
  volume: 80,
  start: 0,
  end: 1000,
  reverse: false,
})
export function initial() {
  const patterns = Array.from({ length: 4 }, () => Array(12).fill(0))
  patterns[0].splice(0, 4, 0x4589, 0x1010, 0x5555, 0x800)
  return { pads: names.map(defaults), patterns, pattern: 0, bpm: 108, swing: 0, master: 75, click: false }
}
const inside = (v, a, b) => Number.isInteger(v) && v >= a && v <= b
function validAudio(data) {
  if (data === undefined) return true
  if (
    typeof data !== 'string' ||
    !data.length ||
    data.length > 7056000 ||
    data.length % 4 !== 0 ||
    /[^A-Za-z0-9+/=]/.test(data)
  )
    return false
  const padding = data.endsWith('==') ? 2 : data.endsWith('=') ? 1 : 0
  return !data.slice(0, data.length - padding).includes('=') && ((data.length * 3) / 4 - padding) % 4 === 0
}
export function validate(p) {
  if (
    !p ||
    Object.keys(p).some(
      (k) => !['bpm', 'swing', 'master', 'click', 'pattern', 'patterns', 'pads'].includes(k),
    ) ||
    !inside(p.bpm, 40, 240) ||
    !inside(p.swing, 0, 50) ||
    !inside(p.master, 0, 100) ||
    typeof p.click !== 'boolean' ||
    !inside(p.pattern, 0, 3) ||
    !Array.isArray(p.patterns) ||
    p.patterns.length !== 4 ||
    !p.patterns.every((a) => Array.isArray(a) && a.length === 12 && a.every((x) => inside(x, 0, 65535))) ||
    !Array.isArray(p.pads) ||
    p.pads.length !== 12 ||
    !p.pads.every(
      (v) =>
        v &&
        Object.keys(v).every((k) =>
          [
            'name',
            'sound',
            'previousDecay',
            'shape',
            'note',
            'attack',
            'audio',
            'start',
            'end',
            'volume',
            'filter',
            'pitch',
            'reverse',
            'decay',
          ].includes(k),
        ) &&
        (v.shape === undefined
          ? v.note === undefined && v.attack === undefined && v.previousDecay === undefined
          : inside(v.previousDecay, 0, 100) &&
            inside(v.shape, 0, 3) &&
            inside(v.note, 0, 11) &&
            inside(v.attack, 0, 100)) &&
        (v.sound === undefined || inside(v.sound, 0, sounds.length - 1)) &&
        typeof v.name === 'string' &&
        v.name.length <= 64 &&
        typeof v.reverse === 'boolean' &&
        inside(v.start, 0, 999) &&
        inside(v.end, v.start + 1, 1000) &&
        inside(v.pitch, -24, 24) &&
        ['volume', 'filter', 'decay'].every((k) => inside(v[k], 0, 100)) &&
        validAudio(v.audio),
    )
  )
    throw Error('Invalid project')
  return p
}
export function storage() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open('forma', 1)
    req.onupgradeneeded = () => req.result.createObjectStore('projects')
    req.onsuccess = () => resolve(req.result)
    req.onerror = reject
  })
}
