// Original one-shot voices. A seeded noise source keeps projects reproducible.
export const names = [
  'Kick',
  'Snare',
  'Closed Hat',
  'Open Hat',
  'Clap',
  'Rim',
  'Tom',
  'Shaker',
  'Bass',
  'Chord',
  'Pluck',
  'Bell',
]
export const kits = ['Studio', 'Circuit', 'Dusk']
export const sounds = [
  ...names,
  'Sub Kick',
  'Snap',
  'Tick',
  'Static',
  'Burst',
  'Clave',
  'Zap',
  'Cabasa',
  'Acid',
  'Stab',
  'Pulse',
  'Chime',
  'Soft Kick',
  'Brush',
  'Dust',
  'Ride',
  'Slap',
  'Wood',
  'Conga',
  'Rain',
  'Upright',
  'Velvet',
  'Kalimba',
  'Glass',
]
export const rate = 44100
export function synth(i) {
  const samples = new Float32Array(
    Math.floor(rate * [0.62, 0.38, 0.13, 0.58, 0.4, 0.16, 0.5, 0.22, 1, 1.3, 0.68, 1.6][i % 12]),
  )
  let seed = 821 + Math.floor(i / 12),
    previous = 0,
    low = 0,
    peak = 1e-9
  const sin = (cycles) => Math.sin(2 * Math.PI * cycles)
  for (let j = 0; j < samples.length; j++) {
    const t = j / rate,
      env = (k) => Math.exp(-k * t)
    const noise = (seed = (seed * 16807) % 2147483647) / 1073741824 - 1
    const high = (noise - previous) * 0.5
    previous = noise
    low += 0.24 * (noise - low)
    let v
    switch (i) {
      case 0:
        v =
          Math.tanh(1.6 * sin(49 * t + 3 * (1 - env(52))) + low * 0.42 * env(10)) * env(6.6) +
          high * 0.44 * env(110)
        break
      case 1:
        v = (noise - low * 0.8) * env(13) + sin(182 * t + 1.2 * (1 - env(70))) * env(24)
        break
      case 2:
      case 3:
        v = (high + 0.14 * sin(7612 * t) * sin(5127 * t)) * env(i === 2 ? 43 : 8)
        break
      case 4:
        v = (noise * 0.45 + low) * (0.75 * env(10) + Math.exp(-130 * (t % 0.012)) * (t < 0.048))
        break
      case 5:
        v = (sin(560 * t) + 0.5 * sin(1760 * t) + noise * env(75)) * env(42)
        break
      case 6:
        v = sin(104 * t + 2.7 * (1 - env(27))) * env(10)
        break
      case 7:
        v = high * t * env(37)
        break
      case 8:
        v = Math.tanh(1.5 * sin(65.406 * t) + 0.45 * sin(130.812 * t) * env(7)) * env(3)
        break
      case 9:
        v = (sin(261.63 * t) + sin(311.13 * t) + sin(392 * t) + sin(466.16 * t)) * env(2.7)
        break
      case 10:
        v = sin(523.25 * t + 0.32 * sin(1046.5 * t) * env(15)) * env(9)
        break
      case 11:
        v = (sin(784 * t) + 0.55 * sin(2105 * t) * env(5) + 0.26 * sin(3131 * t) * env(9)) * env(3)
        break
      // Circuit • hard transients, swept oscillators and FM
      case 12:
        v = Math.tanh(2 * sin(43.65 * t + 2.5 * (1 - env(90)))) * env(5) + high * 0.8 * env(210)
        break
      case 13:
        v = (high + 0.6 * noise) * env(18) + sin(245 * t + env(47)) * env(32)
        break
      case 14:
        v = (high + sin(6500 * t) * sin(1820 * t)) * env(64)
        break
      case 15:
        v = (high + sin(4810 * t) * sin(3170 * t) * 0.35) * env(6)
        break
      case 16:
        v = high * (env(8) + 1.5 * Math.exp(-90 * (t % 0.024)) * (t < 0.096))
        break
      case 17:
        v = (sin(1110 * t) + 0.4 * sin(1770 * t)) * env(39)
        break
      case 18:
        v = sin(72 * t + 26 * (1 - env(18))) * env(10)
        break
      case 19:
        v = high * (1 - sin(25 * t)) * env(21)
        break
      case 20:
        v = Math.tanh(2 * sin(65.406 * t + 0.51 * sin(130.81 * t) * env(7))) * env(6)
        break
      case 21:
        v = [261.63, 329.63, 392, 493.88].reduce((a, f) => a + Math.tanh(1.7 * sin(f * t)), 0) * env(8)
        break
      case 22:
        v = (sin(392 * t) + sin(394 * t) + 0.32 * sin(1176 * t)) * env(7)
        break
      case 23:
        v = sin(659.25 * t + 0.42 * sin(923 * t) * env(4)) * env(4)
        break
      // Dusk • mellow attacks, resonant wood and detuned keys
      case 24:
        v = (sin(55 * t + 1.6 * (1 - env(68))) + 0.22 * low * env(56)) * env(9)
        break
      case 25:
        v = low * env(9) + 0.22 * sin(154 * t) * env(21)
        break
      case 26:
        v = (high * 0.25 + noise) * t * env(79)
        break
      case 27:
        v = (high * 0.4 + sin(3060 * t) * sin(2190 * t) * 0.19 + sin(1064 * t) * 0.13) * env(7)
        break
      case 28:
        v = (noise * 0.4 + low) * env(20) + 0.21 * sin(365 * t) * env(35)
        break
      case 29:
        v = (sin(699 * t) + 0.35 * sin(1480 * t) + 0.26 * noise) * env(32)
        break
      case 30:
        v = (sin(196 * t + 0.5 * (1 - env(71))) + 0.3 * sin(316 * t)) * env(13)
        break
      case 31:
        v = (noise - low) * t * t * env(41)
        break
      case 32:
        v =
          (sin(65.406 * t) +
            0.49 * sin(130.91 * t) * env(3) +
            0.22 * sin(196.4 * t) * env(6) +
            0.34 * low * env(39)) *
          env(4)
        break
      case 33:
        v =
          [130.81, 196, 233.08, 293.66, 311.13].reduce(
            (a, f) => a + sin(f * t + 0.14 * sin(2 * f * t) * env(3)),
            0,
          ) *
          (1 - env(75)) *
          env(3)
        break
      case 34:
        v = (sin(523.25 * t) + 0.26 * sin(2664 * t) * env(20) + 0.33 * low * env(41)) * env(6)
        break
      case 35:
        v = (sin(587.33 * t) + sin(589 * t) + 0.34 * sin(1759 * t) * env(3)) * (1 - env(102)) * env(3)
    }
    samples[j] = v * Math.min(1, j / 24, (samples.length - j) / 500)
    peak = Math.max(peak, Math.abs(samples[j]))
  }
  return samples.map((v) => v / peak)
}

export const waves = ['Sine', 'Triangle', 'Saw', 'Square']
export const noteNames = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B']
export function oscillator(shape, note, attack) {
  const samples = new Float32Array(Math.floor(rate * 1.5))
  const step = (130.81278 * 2 ** (note / 12)) / rate
  // Smooth discontinuities at both edges of pulse waves and the saw reset.
  function edge(x) {
    if (x < step) return -((x / step - 1) ** 2)
    if (x > 1 - step) return ((x - 1) / step + 1) ** 2
    return 0
  }
  for (let j = 0; j < samples.length; j++) {
    const phase = (j * step) % 1
    let v
    switch (shape) {
      case 0:
        v = Math.sin(2 * Math.PI * phase)
        break
      case 1:
        v = 1 - 4 * Math.abs(phase - 0.5)
        break
      case 2:
        v = 2 * phase - 1 - edge(phase)
        break
      case 3:
        v = ((phase < 0.5 ? 1 : -1) + edge(phase) - edge((phase + 0.5) % 1)) * 0.67
        break
    }
    samples[j] = v * 0.75 * Math.min(1, j / (rate * (0.002 + attack * 0.005)), (samples.length - j) / 900)
  }
  return samples
}

export const interval = (step, bpm, swing) => (15 / bpm) * (1 + ((step % 2 ? -1 : 1) * swing) / 100)
export function voice(ctx, out, buffer, p, time) {
  const source = ctx.createBufferSource(),
    gain = ctx.createGain(),
    filter = ctx.createBiquadFilter()
  source.buffer = buffer
  const speed = 2 ** (p.pitch / 12)
  source.playbackRate.value = speed
  filter.frequency.value = Math.min(ctx.sampleRate * 0.48, 100 * 200 ** (p.filter / 100))
  filter.Q.value = -3
  const length = (((p.end - p.start) / 1000) * buffer.duration) / speed
  const offset = ((p.reverse ? 1000 - p.end : p.start) / 1000) * buffer.duration
  const level = p.volume / 100
  const attack = Math.min(length * 0.15, 0.001)
  gain.gain.setValueAtTime(0, time)
  gain.gain.linearRampToValueAtTime(level, time + attack)
  gain.gain.exponentialRampToValueAtTime(
    Math.max(0.00001, level * Math.exp(-8 * (1 - p.decay / 100))),
    time + length - Math.min(0.005, length * 0.25),
  )
  gain.gain.linearRampToValueAtTime(0, time + length)
  source.connect(filter).connect(gain).connect(out)
  source.start(time, offset)
  source.stop(time + length)
  return { source, length }
}

export function wav(buffer) {
  const bytes = new ArrayBuffer(44 + buffer.length * 4),
    view = new DataView(bytes)
  const string = (offset, s) => [...s].forEach((c, i) => view.setUint8(offset + i, c.charCodeAt(0)))
  const u32 = (i, v) => view.setUint32(i, v, true),
    u16 = (i, v) => view.setUint16(i, v, true)
  string(0, 'RIFF')
  u32(4, bytes.byteLength - 8)
  string(8, 'WAVEfmt ')
  u32(16, 16)
  u16(20, 1)
  u16(22, 2)
  u32(24, buffer.sampleRate)
  u32(28, buffer.sampleRate * 4)
  u16(32, 4)
  u16(34, 16)
  string(36, 'data')
  u32(40, bytes.byteLength - 44)
  for (let c = 0; c < 2; c++)
    buffer
      .getChannelData(c)
      .forEach((v, i) => u16(44 + 4 * i + 2 * c, Math.round(Math.max(-1, Math.min(1, v)) * 32767)))
  return new Blob([bytes], { type: 'audio/wav' })
}
