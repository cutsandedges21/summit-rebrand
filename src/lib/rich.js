import { createElement } from 'react'

/**
 * Headings are stored as plain strings so both languages can sit side by side.
 * This turns one into the elements <Textify> expects: "*run*" is the italic, the
 * same marker posters/copy.mjs uses, and a newline is an authored line break.
 *
 * Keep the space before the newline. The break itself is not whitespace, so
 * without it the two lines run together when the heading is read as text.
 */
export const rich = (text) =>
  text.split('\n').flatMap((line, i) => [
    i > 0 && createElement('br', { key: `br-${i}` }),
    ...line
      .split('*')
      .map((run, j) => (j % 2 ? createElement('em', { key: `em-${i}-${j}` }, run) : run)),
  ])
