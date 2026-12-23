/**
 * The studio's own facts. Everything that prints the name or an address imports
 * it from here, so a change is one edit and no page can be missed.
 */
export const BRAND = 'Mossimo Studio'
export const SITE_URL = 'https://mossimo.studio'

/** Where visitors write: the contact sections, the footer and the legal pages. */
export const EMAIL = 'contact@mossimo.studio'

/** Printed once, at the foot of every page. */
export const FOUNDER = { name: 'Mossimo Bianco', email: 'moss@mossimo.studio' }

/**
 * Paste the studio's Instagram link between the quotes and the "Message us on
 * Instagram" button appears in every contact section, in both languages. While
 * it is empty the button is not drawn, so the site never ships a dead link.
 */
export const INSTAGRAM_URL = ''
