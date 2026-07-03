const SCORING_URL = 'https://pickball-production.up.railway.app/'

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

          <a href={SCORING_URL} target="_blank" rel="noreferrer" className="btn btn--primary btn--lg">
            <span className="btn__emoji">🏓</span>
            前往即時計分系統
            <span className="btn__arrow">↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}
