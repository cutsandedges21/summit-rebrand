/**
 * The studio's logo, for the posters.
 *
 * public/brand/logo.svg is vector on a transparent ground, so it drops onto the
 * paper as it is and stays sharp at any print size. Every place a poster shows
 * the mark uses this one file.
 */
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { ROOT } from './tokens.mjs'

export const LOGO = pathToFileURL(resolve(ROOT, 'public/brand/logo.svg')).href
