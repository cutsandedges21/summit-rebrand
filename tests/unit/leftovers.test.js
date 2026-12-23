import { describe, it, expect } from 'vitest'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { extname, join, resolve } from 'node:path'

// Things the site used to say and must not say again, checked in the source
// rather than on a page so an unlisted route cannot hide one.
const RETIRED = {
  'old business name': /mossimo studios|summit sites/i,
  'Gmail address': /@gmail\.com/i,
  'internal address': /mossimostudio\.team/i,
  'old bundle': /care\s?\+|careplus|care_plus/i,
  'old timeline': /\b(2|two)\s?(-|–|—|to)\s?(4|four)\s+weeks/i,
  'old claims': /\b6\+|\b70\+|seventy businesses/i,
  'old prices': /\$(129|249|649|750|2,200|3,500|6,900)\b/,
  'missed-call texts, which the studio does not offer': /missed.call|appel manqué/i,
  'old logo': /logo-(lockup|wordmark)/i,
}

const root = resolve(__dirname, '../..')
const TEXT = new Set(['.js', '.jsx', '.mjs', '.css', '.html', '.md', '.json', '.webmanifest', '.svg'])
const walk = (dir) =>
  readdirSync(join(root, dir), { withFileTypes: true }).flatMap((e) => {
    const path = join(dir, e.name)
    if (e.isDirectory()) return e.name === 'out' ? [] : walk(path)
    return TEXT.has(extname(e.name)) ? [path] : []
  })

const files = [
  'index.html',
  ...['src', 'public', 'posters'].filter((d) => existsSync(join(root, d))).flatMap(walk),
]

describe('nothing retired is left in the code', () => {
  for (const [name, pattern] of Object.entries(RETIRED)) {
    it(name, () => {
      const hits = files.filter((f) => pattern.test(readFileSync(join(root, f), 'utf8')))
      expect(hits).toEqual([])
    })
  }
})
