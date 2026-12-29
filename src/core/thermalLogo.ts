export type ThermalStyle = { width: number; threshold: number; invert: boolean }
export type ThermalLogo = { png: string; width: number; height: number; bytes: Uint8Array }

export function thermalStyle(input?: Partial<ThermalStyle>): ThermalStyle {
  return {
    width: Math.max(35, Math.min(100, Math.round(Number(input?.width) || 85))),
    threshold: Math.max(40, Math.min(240, Math.round(Number(input?.threshold) || 165))),
    invert: input?.invert === true,
  }
}

// Trim empty borders, preserve aspect ratio and use identical dots for PNG and ESC/POS.
export async function thermalLogo(url: string | undefined, paper: '58mm' | '80mm', options?: ThermalStyle): Promise<ThermalLogo | null> {
  if (!url || typeof document === 'undefined') return null
  const image = new Image()
  image.crossOrigin = 'anonymous'
  image.referrerPolicy = 'no-referrer'
  let timer: ReturnType<typeof setTimeout> | undefined
  try {
    image.src = url
    await Promise.race([image.decode(), new Promise((_, reject) => { timer = setTimeout(reject, 4000) })])
    const style = thermalStyle(options)
    const canvas = document.createElement('canvas')
    const scale = Math.min(1, 1400 / Math.max(image.naturalWidth, image.naturalHeight))
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale))
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale))
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) return null
    ctx.fillStyle = style.invert ? 'black' : 'white'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height)
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data
    let left = canvas.width, top = canvas.height, right = -1, bottom = -1
    for (let y = 0; y < canvas.height; y++) for (let x = 0; x < canvas.width; x++) {
      const i = (y * canvas.width + x) * 4
      const level = (299 * data[i] + 587 * data[i + 1] + 114 * data[i + 2]) / 1000
      const ink = style.invert ? 255 - level : level
      data[i] = ink
      if (ink >= style.threshold) continue
      left = Math.min(left, x); right = Math.max(right, x)
      top = Math.min(top, y); bottom = Math.max(bottom, y)
    }
    if (right < left) return null
    const w = right - left + 1, h = bottom - top + 1
    const max = paper === '58mm' ? 384 : 576
    const ratio = Math.min(max * style.width / 100 / w, (paper === '58mm' ? 216 : 288) / h)
    const width = Math.max(1, Math.round(w * ratio)), height = Math.max(1, Math.round(h * ratio))
    const stride = Math.ceil(width / 8)
    const bytes = new Uint8Array(8 + stride * height)
    bytes.set([29, 118, 48, 0, stride, 0, height & 255, height >> 8])
    const sourceWidth = canvas.width
    canvas.width = width
    canvas.height = height
    const pixels = ctx.createImageData(width, height)
    for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
      const sx = left + Math.floor((x + 0.5) * w / width)
      const sy = top + Math.floor((y + 0.5) * h / height)
      const black = data[4 * (sy * sourceWidth + sx)] < style.threshold
      if (black) bytes[8 + y * stride + (x >> 3)] |= 128 >> (x % 8)
      const i = 4 * (y * width + x)
      pixels.data.fill(black ? 0 : 255, i, i + 3)
      pixels.data[i + 3] = 255
    }
    ctx.putImageData(pixels, 0, 0)
    return { png: canvas.toDataURL(), width, height, bytes }
  } catch { return null }
  finally { clearTimeout(timer) }
}
