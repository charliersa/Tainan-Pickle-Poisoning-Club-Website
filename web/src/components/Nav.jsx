import { useState } from 'react'

const LINKS = [
  { href: '#clubs', label: '球團資訊' },
  { href: '#scoring', label: '即時計分' },
  { href: '#venues', label: '場地資訊' },
  { href: '#rules', label: '規則說明' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <>
      <nav className="nav">
        <div className="nav__brand">
          <div className="nav__logo"><span>🏓</span></div>
          <span className="nav__title">台南匹克球中毒俱樂網</span>
        </div>

        <div className="nav-links">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="nav__link">{l.label}</a>
          ))}
          <a href="#venues" className="nav__link nav__link--cta">場地預約</a>
        </div>

        <button
          className="hamburger"
          aria-label="選單"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span></span><span></span><span></span>
        </button>
      </nav>

      <div className={`mobile-menu${open ? ' open' : ''}`}>
        {LINKS.map((l) => (
          <a key={l.href} href={l.href} onClick={close}>{l.label}</a>
        ))}
        <a href="#venues" onClick={close}>場地預約 →</a>
      </div>
    </>
  )
}
