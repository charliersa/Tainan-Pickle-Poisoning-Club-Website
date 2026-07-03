const COMPARE_ROWS = [
  { label: '得分', a: '只有發球方', b: '贏球即得分' },
  { label: '報分', a: '三個數字', b: '兩個數字' },
  { label: '位置', a: '得分時交換', b: '固定不換' },
]

export default function Rules() {
  return (
    <section id="rules" className="sec rules">
      <div className="inner">
        <div className="reveal section-head">
          <div className="badge badge--solid">賽制說明</div>
          <h2 className="section-title section-title--dark">匹克球規則</h2>
        </div>

        <div className="rules-grid">
          {/* 11 分制 */}
          <div className="reveal card-hover rule-card">
            <div className="rule-card__bar"></div>
            <div className="rule-card__body">
              <div className="rule-card__head">
                <div className="rule-card__num">11</div>
                <div>
                  <div className="rule-card__title">分發球得分制</div>
                  <div className="rule-card__subtitle">傳統 · Side-Out Scoring</div>
                </div>
              </div>

              <div className="rule-blocks">
                <div className="rule-block">
                  <div className="rule-block__label">得分條件</div>
                  <p className="rule-block__text">
                    只有<strong className="hl">發球方</strong>贏得該球才能得分。接發球方贏球時改換人發球（Side-out）。先得 <strong className="hl">11 分且領先 2 分</strong>獲勝。
                  </p>
                </div>

                <div className="rule-block">
                  <div className="rule-block__label">雙打報分口訣</div>
                  <div className="rule-block__chant">發球方分 – 對方分 – 發球員代號</div>
                  <p className="rule-block__eg">例：6 – 4 – 1　開局每隊只有一次發球機會，代號直接報 <strong className="hl">2</strong></p>
                </div>

                <div className="rule-block">
                  <div className="rule-block__label">發球位置</div>
                  <div className="serve-grid">
                    <div className="serve-cell">
                      <div className="serve-cell__label">偶數分</div>
                      <div className="serve-cell__val">右半區發球</div>
                    </div>
                    <div className="serve-cell">
                      <div className="serve-cell__label">奇數分</div>
                      <div className="serve-cell__val">左半區發球</div>
                    </div>
                  </div>
                </div>

                <div className="rule-block">
                  <div className="rule-block__label">必知特殊規則</div>
                  <div className="rule-list">
                    <div>
                      <strong className="hl">雙落地規則（Two-Bounce Rule）</strong><br />
                      發球後接方須讓球落地再回擊；回擊後發球方也須讓球落地。第三拍起才可截擊。
                    </div>
                    <div>
                      <strong className="hl">廚房區限制（The Kitchen）</strong><br />
                      網前 7 英尺的非截擊區，球沒落地前不能在此截擊。
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 15 分制 */}
          <div className="reveal card-hover rule-card">
            <div className="rule-card__bar rule-card__bar--alt"></div>
            <div className="rule-card__body">
              <div className="rule-card__head">
                <div className="rule-card__num">15</div>
                <div>
                  <div className="rule-card__title">分落地得分制</div>
                  <div className="rule-card__subtitle">Rally Scoring</div>
                </div>
              </div>

              <div className="rule-blocks">
                <div className="rule-block">
                  <div className="rule-block__label">得分條件</div>
                  <p className="rule-block__text">
                    <strong className="hl">不論哪方發球，贏得那球就得 1 分！</strong>先得 <strong className="hl">15 分且領先 2 分</strong>獲勝。常見於 MLP 美國匹克球大聯盟。
                  </p>
                </div>

                <div className="rule-block">
                  <div className="rule-block__label">雙打報分口訣（超簡單！）</div>
                  <div className="rule-block__chant">發球方分 – 接發球方分</div>
                  <p className="rule-block__eg">例：8 – 6（只需兩個數字）</p>
                </div>

                <div className="rule-block">
                  <div className="rule-block__label">球員位置（固定不換）</div>
                  <div className="serve-grid">
                    <div className="serve-cell">
                      <div className="serve-cell__label">偶數分</div>
                      <div className="serve-cell__val">右半區球員發球</div>
                    </div>
                    <div className="serve-cell">
                      <div className="serve-cell__label">奇數分</div>
                      <div className="serve-cell__val">左半區球員發球</div>
                    </div>
                  </div>
                </div>

                <div className="rule-block rule-block--compare">
                  <div className="compare-title">11分制 vs 15分落地制 速比</div>
                  <div className="compare-grid">
                    <div className="compare-th">項目</div>
                    <div className="compare-th compare-th--c">11分傳統制</div>
                    <div className="compare-th compare-th--c">15分落地制</div>
                    {COMPARE_ROWS.map((r) => (
                      <FragmentRow key={r.label} row={r} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function FragmentRow({ row }) {
  return (
    <>
      <div className="compare-td">{row.label}</div>
      <div className="compare-td compare-td--c">{row.a}</div>
      <div className="compare-td compare-td--c compare-td--hl">{row.b}</div>
    </>
  )
}
