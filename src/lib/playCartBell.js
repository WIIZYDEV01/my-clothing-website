/** @type {AudioContext | null} */
let sharedAudioContext = null

/** @type {WeakMap<AudioContext, AudioBuffer>} */
const bellBuffers = new WeakMap()

/**
 * Build a short metallic bell ring (harmonics + decay) as an AudioBuffer.
 */
function createBellBuffer(ctx) {
  const duration = 0.55
  const rate = ctx.sampleRate
  const frameCount = Math.max(1, Math.floor(duration * rate))
  const buf = ctx.createBuffer(1, frameCount, rate)
  const data = buf.getChannelData(0)

  for (let i = 0; i < frameCount; i++) {
    const t = i / rate
    const strike = 1 - Math.exp(-t * 180)
    const env = Math.exp(-t * 4.2) * strike
    data[i] =
      env *
      (0.55 * Math.sin(2 * Math.PI * 831.35 * t) +
        0.28 * Math.sin(2 * Math.PI * 1662.7 * t) +
        0.14 * Math.sin(2 * Math.PI * 2494 * t))
  }
  return buf
}

function playBellNow(ctx) {
  let buffer = bellBuffers.get(ctx)
  if (!buffer) {
    buffer = createBellBuffer(ctx)
    bellBuffers.set(ctx, buffer)
  }

  const src = ctx.createBufferSource()
  src.buffer = buffer
  const gain = ctx.createGain()
  gain.gain.value = 1.2
  src.connect(gain)
  gain.connect(ctx.destination)
  const t0 = ctx.currentTime + 0.002
  src.start(t0)
  src.stop(t0 + 0.65)
}

/**
 * Unlock/resume AudioContext on first tap anywhere (Safari / Chrome gesture rules).
 */
export function primeCartBellAudio() {
  if (typeof window === 'undefined') return

  let done = false
  const unlock = () => {
    if (done) return
    done = true
    window.removeEventListener('pointerdown', unlock)
    window.removeEventListener('keydown', unlock)
    try {
      const AC = window.AudioContext || window.webkitAudioContext
      if (!AC) return
      sharedAudioContext = sharedAudioContext ?? new AC()
      void sharedAudioContext.resume()
    } catch {
      /* ignore */
    }
  }

  window.addEventListener('pointerdown', unlock, { passive: true })
  window.addEventListener('keydown', unlock, { passive: true })
}

/**
 * Bell-like ring when adding to cart. Waits for AudioContext.resume() — required on most browsers.
 */
export function playCartBell() {
  if (typeof window === 'undefined') return

  try {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return

    sharedAudioContext = sharedAudioContext ?? new AC()
    const ctx = sharedAudioContext

    const run = () => {
      try {
        playBellNow(ctx)
      } catch {
        /* ignore */
      }
    }

    if (ctx.state === 'running') {
      run()
    } else {
      void ctx.resume().then(run).catch(run)
    }
  } catch {
    /* ignore */
  }
}
