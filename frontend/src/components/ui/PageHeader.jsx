import ZelligeMark from './ZelligeMark.jsx'
import './PageHeader.css'

export default function PageHeader({ title, subtitle }) {
  return (
    <div className="page-header">
      <div className="container page-header__inner">
        <ZelligeMark size={28} color="var(--orange)" />
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </div>
  )
}
