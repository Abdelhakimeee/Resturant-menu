import { useState, type ImgHTMLAttributes } from 'react'

type SmartImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  alt: string
}

/**
 * Image with a styled fallback, so the layout stays clean
 * when an image file is missing or fails to load.
 */
export default function SmartImage({ alt, className = '', ...props }: SmartImageProps) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-brand-100 to-saffron/40 text-4xl ${className}`}
      >
        <span aria-hidden="true">🍽️</span>
      </div>
    )
  }

  return (
    <img
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
      {...props}
    />
  )
}
