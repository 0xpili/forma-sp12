import test from 'node:test'
import assert from 'node:assert/strict'
import { oscillator, sounds, synth, interval, wav, voice } from './audio.js'
import { initial, validate } from './project.js'

test('All 36 voices are deterministic, audible, finite, and normalized', () => {
  assert.equal(sounds.length, 36)
  sounds.forEach((_, i) => {
    const data = synth(i)
    assert.deepEqual(data, synth(i))
    assert(data.some((x) => Math.abs(x) > 0.6))
    assert(data.every((x) => Math.abs(x) <= 1))
  })
})
test('Swing keeps the length of the bar at every tempo', () => {
  for (let bpm = 40; bpm <= 240; bpm++)
    for (let swing = 0; swing <= 50; swing++) {
      let length = 0
      for (let i = 0; i < 16; i++) length += interval(i, bpm, swing)
      assert(Math.abs(length - 240 / bpm) < 1e-12)
    }
})
test('Project validation rejects bad trim, invalid tempo and malformed patterns', () => {
  assert.deepEqual(validate(JSON.parse(JSON.stringify(initial()))), initial())
  for (const corrupt of [
    (p) => (p.pads[1].end = 0),
    (p) => (p.bpm = 0),
    (p) => (p.pads[0].audio = 'abc='),
    (p) => (p.pads[0].audio = 'A'.repeat(7056004)),
    (p) => (p.pads[1].sound = 36),
    (p) => (p.extra = true),
    (p) => p.patterns.pop(),
    (p) => (p.patterns[2][3] = 65536),
  ]) {
    const p = initial()
    corrupt(p)
    assert.throws(() => validate(p))
  }
})
test('Stereo PCM WAV has correct header, channel order and clipping', async () => {
  const file = wav({ sampleRate: 44100, length: 2, getChannelData: (c) => (c ? [0.5, -2] : [0, 2]) })
  const v = new DataView(await file.arrayBuffer())
  assert.equal(v.getUint32(24, true), 44100)
  assert.equal(v.getUint32(40, true), 8)
  assert.equal(v.byteLength, 52)
  assert.deepEqual(
    [44, 46, 48, 50].map((i) => v.getInt16(i, true)),
    [0, 16384, 32767, -32767],
  )
})
test('Reversed trim keeps the same region and octave pitch halves its duration', () => {
  const gain = { setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {} }
  let start, stop
  const node = {
    connect() {
      return this
    },
    gain,
    frequency: {},
    Q: {},
    playbackRate: {},
    start(...args) {
      start = args
    },
    stop(t) {
      stop = t
    },
  }
  const ctx = {
    sampleRate: 44100,
    createBufferSource: () => node,
    createGain: () => node,
    createBiquadFilter: () => node,
  }
  voice(
    ctx,
    node,
    { duration: 10 },
    { ...initial().pads[0], start: 100, end: 700, reverse: true, pitch: 12 },
    3,
  )
  assert.deepEqual(start, [3, 3])
  assert.equal(stop, 6)
})

test('Each synth shape respects attack and remains bounded at both ends of the keyboard', () => {
  for (let shape = 0; shape < 4; shape++)
    for (const note of [0, 11]) {
      const a = oscillator(shape, note, 100)
      assert.equal(Math.abs(a[0]), 0)
      assert(a.every((v) => Number.isFinite(v) && Math.abs(v) <= 1))
      assert(a.subarray(0, 1000).every((v) => Math.abs(v) < 0.05))
      assert(a.some((v) => Math.abs(v) > 0.4))
    }
  const p = initial()
  Object.assign(p.pads[0], { shape: 1, attack: 10, note: 3, previousDecay: 100 })
  assert.deepEqual(validate(p), p)
  p.pads[0].note = 12
  assert.throws(() => validate(p))
})
