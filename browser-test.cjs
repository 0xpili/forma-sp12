const { chromium } = require('playwright-core')
const assert = require('node:assert/strict')
const fs = require('node:fs/promises')
const { pathToFileURL } = require('node:url')
async function test() {
  const browser = await chromium.launch({
    channel: process.env.CHROME_BIN ? undefined : 'chrome',
    executablePath: process.env.CHROME_BIN,
    args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'],
  })
  try {
    const p = await browser.newPage({ hasTouch: true })
    p.setDefaultTimeout(4000)
    const errors = []
    p.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text())
    })
    p.on('request', (r) => {
      if (!['127.0.0.1', ''].includes(new URL(r.url()).hostname)) errors.push(r.url())
    })
    p.on('pageerror', (e) => {
      errors.push(e)
      console.error(e)
    })
    await p.goto(process.env.FORMA_URL || 'http://127.0.0.1:8123/')
    const key = (k) => p.keyboard.press(k),
      click = (s) => p.click(s),
      read = (s) => p.textContent(s)
    await key('Space')
    await p.waitForSelector('.current')
    await key('Space')
    await key('w')
    assert.equal(await read('#name'), 'Snare')
    const drag = async (s, deltaX, deltaY) => {
      const b = await p.locator(s).first().boundingBox()
      const x = b.x + b.width / 2,
        y = b.y + b.height / 2
      await p.mouse.move(x, y)
      await p.mouse.down()
      await p.mouse.move(x + deltaX, y + deltaY, { steps: 8 })
      await p.mouse.up()
    }
    await drag('.knob', 0, 48)
    assert.equal(await read('.knob small'), '50%')
    await p.click('canvas', { position: { x: 40, y: 30 } })
    assert(+(await p.inputValue('#start')) > 0)
    await click('#reverse')
    await key('3')
    await key('b')
    await click('#audition')
    await key('Space')
    assert.equal(await p.locator('.step.on').count(), 0)
    await key('2')
    await key('b')
    await key('z')
    await key('Space')
    assert.equal(await p.locator('.step.on').count(), 1)
    await key('1')
    async function download(label) {
      await click('#project')
      const [d] = await Promise.all([p.waitForEvent('download'), p.getByText(label, { exact: true }).click()])
      return fs.readFile(await d.path())
    }
    const wave = await download('Export pattern as WAV')
    assert.equal(wave.length, 44 + 4 * Math.round((44100 * 240) / 108))
    const samples = new Int16Array(wave.buffer, wave.byteOffset + 44, (wave.length - 44) / 2)
    const peak = samples.reduce((a, v) => Math.max(a, Math.abs(v)), 0)
    assert(peak > 1000)
    console.log('WAV peak', peak, 'frames', samples.length / 2)
    await p.setInputFiles('#file', { name: 'Beat.wav', mimeType: 'audio/wav', buffer: wave })
    await p.waitForFunction(() => document.querySelector('#name').textContent === 'Beat')
    await click('#mic')
    const finish = p.getByText('Stop & use sample')
    await finish.waitFor()
    await p.waitForTimeout(800)
    await finish.click()
    await p.waitForFunction(() => document.querySelector('#name').textContent === 'Mic 09')
    await click('#synth')
    await click('#shapes button:nth-child(3)')
    await click('#piano button:nth-child(8)')
    assert.equal(await read('#name'), 'Saw G3')
    const synthProject = JSON.parse(await download('Download project'))
    assert.equal(synthProject.pads[8].shape, 2)
    assert(synthProject.pads[8].audio)
    await click('#synth')
    assert.equal(await read('#name'), 'Mic 09')
    const backup = await download('Download project')
    assert(JSON.parse(backup).pads[8].audio.length > 2000)
    await p.waitForTimeout(500)
    await p.reload()
    await p.waitForSelector('.pad b:text("Mic 09")')
    await p.setInputFiles('#backup', { name: 'kit.forma', mimeType: 'application/json', buffer: backup })
    await p.waitForSelector('output:text("Project loaded")')
    await click('#sounds')
    await p.getByText('Circuit', { exact: true }).click()
    await p.getByText('Load Circuit kit · keep recordings').click()
    assert.equal(await read('#name'), 'Sub Kick')
    assert.equal(await read('.pad:nth-child(9) b'), 'Mic 09')
    await click('#sounds')
    await p.getByText('Dusk', { exact: true }).click()
    await p.getByText('Kalimba', { exact: true }).click()
    await click('#assign')
    assert.equal(await read('#name'), 'Kalimba')
    await click('#undo')
    assert.equal(await read('#name'), 'Sub Kick')
    await p.setInputFiles('#backup', {
      name: 'broken.forma',
      mimeType: 'application/json',
      buffer: Buffer.from('{}'),
    })
    await p.waitForSelector('output:text("Cannot open")')
    assert.equal(await read('#name'), 'Sub Kick')
    await p.evaluate(() => {
      navigator.mediaDevices.getUserMedia = async () => {
        throw new Error('Denied')
      }
    })
    await click('#mic')
    await p.waitForSelector('h2:text("Microphone unavailable")')
    await click('#close')
    const cdp = await p.context().newCDPSession(p)
    for (const width of [1366, 1024, 768, 390, 320]) {
      await p.setViewportSize({ width, height: 844 })
      assert(await p.evaluate(() => document.body.scrollWidth <= innerWidth))
      const points = await p.evaluate(() =>
        Array.from(document.querySelectorAll('.pad'))
          .slice(0, 2)
          .map((el) => {
            const b = el.getBoundingClientRect()
            return { x: b.x + 30, y: b.y + 30 }
          }),
      )
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: points })
      assert.equal(await p.locator('.pad.hit').count(), 2)
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
      await p.waitForTimeout(150)
    }
    await p.goto(pathToFileURL('Forma.html').href)
    await key('r')
    assert.equal(await read('#name'), 'Open Hat')
    assert.deepEqual(errors, [])
    console.log('Browser checks passed')
  } finally {
    await browser.close()
  }
}
test().catch((e) => {
  console.error(e)
  process.exitCode = 1
})
