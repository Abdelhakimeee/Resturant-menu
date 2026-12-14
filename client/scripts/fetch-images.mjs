/**
 * Downloads free-license photos (Unsplash License) and saves them
 * as compressed WebP files in public/images.
 *
 * Usage: npm run images          (skips files that already exist)
 *        npm run images -- --force
 */
import { existsSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'images')
const force = process.argv.includes('--force')

// [output path, Unsplash photo id, width]
const images = [
  ['hero.webp', 'photo-1517248135467-4c7edcad34c4', 1600],
  ['interior.webp', 'photo-1555396273-367ea4eb4db5', 1000],
  ['dishes/harira.webp', 'photo-1547592166-23ac45744acd', 800],
  ['dishes/briouats.webp', 'photo-1601050690597-df0568f70950', 800],
  ['dishes/chicken-tagine.webp', 'photo-1541518763669-27fef04b14ea', 800],
  ['dishes/pastilla.webp', 'photo-1604908176997-125f25cc6f3d', 800],
  ['dishes/mint-tea.webp', 'photo-1556679343-c7306c1976bc', 800],
  ['dishes/orange-juice.webp', 'photo-1600271886742-f049cd451bba', 800],
  ['dishes/avocado-smoothie.webp', 'photo-1623065422902-30a2d299bbe4', 800],
]

let failed = 0

for (const [file, id, width] of images) {
  const target = join(root, file)
  if (existsSync(target) && !force) {
    console.log(`skip  ${file}`)
    continue
  }

  try {
    const res = await fetch(`https://images.unsplash.com/${id}?w=${width}&q=80&fm=jpg`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    mkdirSync(dirname(target), { recursive: true })
    await sharp(Buffer.from(await res.arrayBuffer()))
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 75 })
      .toFile(target)
    console.log(`saved ${file}`)
  } catch (error) {
    failed++
    console.error(`fail  ${file}: ${error.message}`)
  }
}

console.log(failed ? `\n${failed} image(s) failed. The site shows a placeholder for them.` : '\nAll images ready.')
