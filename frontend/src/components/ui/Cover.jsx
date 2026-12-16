import { useEffect, useState } from 'react'
import './Cover.css'

// Image with graceful fallback: the element keeps its gradient background
// (from the className) when there is no image or it fails to load.
export default function Cover({ src, className = '', alt = '' }) {
  const [failed, setFailed] = useState(false)
  useEffect(() => setFailed(false), [src])
  return (
    <div className={`cover ${className}`}>
      {src && !failed && <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />}
    </div>
  )
}
