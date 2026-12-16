// Signature element of the identity: an 8-point khatam (zellige) star.
// Used as the eyebrow marker before every section title across the site,
// echoing the tile borders found on Moroccan institutional buildings.
export default function ZelligeMark({ size = 22, color = 'currentColor' }) {
  return (
    <svg className="zellige-mark" width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M20 2 L24.5 13.5 L37 13 L27 20.5 L31 33 L20 25.5 L9 33 L13 20.5 L3 13 L15.5 13.5 Z"
        fill={color}
      />
    </svg>
  )
}
