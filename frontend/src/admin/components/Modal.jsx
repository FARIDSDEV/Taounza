import { useEffect } from 'react'
import { FaTimes } from 'react-icons/fa'

export default function Modal({ title, onClose, children, wide }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="adm-modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={`adm-modal ${wide ? 'adm-modal--wide' : ''}`} role="dialog" aria-modal="true">
        <div className="adm-modal__head">
          <h3>{title}</h3>
          <button onClick={onClose} aria-label="close"><FaTimes /></button>
        </div>
        <div className="adm-modal__body">{children}</div>
      </div>
    </div>
  )
}
