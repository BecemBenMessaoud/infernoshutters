/**
 * Builds a square favicon from the flame artwork and writes the
 * PNG / ICO sizes Google and Apple require.
 * Run: node scripts/generate-favicons.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const publicDir = join(root, 'public')

const source = readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'favicon-artwork.svg'), 'utf8')
const inner = source.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')

// Flame artwork is 500×600 and spills slightly past the left edge.
// Place it centered in a 512 square with a little padding.
const squareSvg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <rect width="512" height="512" fill="#0b1d3d"/>
  <svg x="70" y="20" width="372" height="472" viewBox="-16 0 524 620">
${inner}
  </svg>
</svg>
`

writeFileSync(join(publicDir, 'favicon.svg'), squareSvg)

const master = await sharp(Buffer.from(squareSvg)).resize(512, 512).png().toBuffer()

async function png(size) {
  return sharp(master).resize(size, size).png().toBuffer()
}

const sizes = {
  16: await png(16),
  32: await png(32),
  48: await png(48),
  180: await png(180),
  192: await png(192),
  512: master,
}

writeFileSync(join(publicDir, 'favicon-48.png'), sizes[48])
writeFileSync(join(publicDir, 'apple-touch-icon.png'), sizes[180])
writeFileSync(join(publicDir, 'icon-192.png'), sizes[192])
writeFileSync(join(publicDir, 'icon-512.png'), sizes[512])
writeFileSync(join(publicDir, 'favicon.ico'), toIco([
  { size: 16, buffer: sizes[16] },
  { size: 32, buffer: sizes[32] },
  { size: 48, buffer: sizes[48] },
]))

const meta = await sharp(sizes[48]).metadata()
if (meta.width !== 48 || meta.height !== 48) {
  throw new Error(`favicon-48.png is ${meta.width}x${meta.height}`)
}

console.log('Wrote square favicon.svg, favicon.ico, favicon-48.png, apple-touch-icon.png, icon-192.png, icon-512.png')

function toIco(images) {
  const count = images.length
  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(count, 4)

  let offset = 6 + count * 16
  const entries = images.map((image) => {
    const entry = Buffer.alloc(16)
    entry.writeUInt8(image.size >= 256 ? 0 : image.size, 0)
    entry.writeUInt8(image.size >= 256 ? 0 : image.size, 1)
    entry.writeUInt16LE(1, 4)
    entry.writeUInt16LE(32, 6)
    entry.writeUInt32LE(image.buffer.length, 8)
    entry.writeUInt32LE(offset, 12)
    offset += image.buffer.length
    return entry
  })

  return Buffer.concat([header, ...entries, ...images.map((image) => image.buffer)])
}
