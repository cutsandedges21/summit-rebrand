import { useState } from 'react'

/**
 * An image that may not have been made yet. The section ships before its
 * artwork does, and a browser's broken-image icon is the one thing that must
 * never reach a visitor, so a file that fails to load is replaced by `fallback`.
 *
 * In development the missing path is printed on the tile, which is how you find
 * out what to name the file. It never appears in a production build.
 */
export default function ImageSlot({ src, alt, ratio, fallback, className = '', style, fit = 'cover' }) {
  const [missing, setMissing] = useState(false)
  const box = { aspectRatio: ratio, ...style }

  if (missing) {
    return (
      <div role="img" aria-label={alt} className={`relative overflow-hidden ${className}`} style={box}>
        {fallback}
        {import.meta.env.DEV && (
          <span
            className={`rounded-[6px] bg-paper px-2 py-1 font-sans text-[10px] leading-snug break-all text-ink ${
              fit === 'cover' ? 'absolute inset-x-2 bottom-2' : ''
            }`}
          >
            {src}
          </span>
        )}
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setMissing(true)}
      className={`block ${fit === 'cover' ? 'object-cover' : 'object-contain'} ${className}`}
      style={box}
    />
  )
}
