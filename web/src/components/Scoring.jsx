const SCORING_LINKS = [
  { href: 'https://pickball.onrender.com', emoji: '📺', label: '觀眾看板' },
  { href: 'https://pickball.onrender.com/register', emoji: '🎬', label: '選手報名' },
  { href: 'https://pickball.onrender.com/control', emoji: '📊', label: '計分操作' },
]

export default function Scoring() {
  return (
    <section id="scoring" className="sec scoring">
      <div className="inner">
        <div className="reveal scoring__head">
          <div className="scoring__eyebrow-row">
            <div className="eyebrow">即時計分系統</div>
            <div className="live-badge">
              <div className="live-dot"></div>
              <span className="live-text">LIVE</span>
            </div>
          </div>

          <h2 className="section-title scoring__title">即時計分</h2>
          <p className="scoring__desc">點擊下方按鈕前往即時計分系統。</p>

          <div className="scoring__links">
            {SCORING_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="btn btn--primary btn--lg"
              >
                <span className="btn__emoji">{l.emoji}</span>
                {l.label}
                <span className="btn__arrow">↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
