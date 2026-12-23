/**
 * The palette, read out of the site's own stylesheet at render time.
 *
 * Posters are the one brand surface nobody can hotfix. A poster printed with a
 * yellow that is one step off the logo is wrong for as long as it stays on the
 * wall, so none of these values are typed in here — they are parsed from
 * src/index.css, which is where the site gets them, where they were
 * sampled from the studio's first logo.
 *
 * tests/unit/tokens.test.js already reads the same file the same way. If the
 * @theme block is ever restructured, that test and this parser fail together,
 * which is the intended coupling.
 */
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const HERE = dirname(fileURLToPath(import.meta.url))
export const ROOT = resolve(HERE, '..')

const css = readFileSync(resolve(ROOT, 'src/index.css'), 'utf8')

const read = (name) => {
  const hit = css.match(new RegExp(`${name}\\s*:\\s*([^;]+);`))
  if (!hit) {
    // Loud, not a fallback. A silent default here would print thousands of
    // posters in a colour nobody chose.
    throw new Error(`posters/tokens.mjs: ${name} is not defined in src/index.css`)
  }
  return hit[1].trim()
}

export const COLOR = {
  paper: read('--color-paper'),
  paperClay: read('--color-paper-clay'),
  ink: read('--color-ink'),
  inkMuted: read('--color-ink-muted'),
  inkFaint: read('--color-ink-faint'),
  rule: read('--color-rule'),
  accent: read('--color-accent'),
  // blush is deliberately NOT exported. #ff98e2 is a wide-gamut screen pink
  // that converts to a dull, chalky mauve in CMYK. It is the site's colour
  // event; on paper it is a printing defect. Paper, ink and accent all convert
  // cleanly, and those are the three the posters are built from.
}

export const FONT = {
  display: read('--font-display'),
  sans: read('--font-sans'),
}

// The same families the site loads, requested at print weights. Instrument
// Serif carries the italic axis the headlines lean on (see index.html's note —
// the site requests ital@0;1 for exactly this reason).
export const FONT_LINK =
  'https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Instrument+Sans:wght@400;500;600&display=swap'
