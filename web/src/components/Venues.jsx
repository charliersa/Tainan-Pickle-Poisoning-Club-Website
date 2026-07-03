export default function Venues() {
  return (
    <section id="venues" className="sec venues">
      <div className="inner">
        <div className="reveal section-head section-head--sm">
          <div className="eyebrow eyebrow--block">場館資訊</div>
          <h2 className="section-title">室內場地</h2>
        </div>

        <div className="reveal venues__card">
          <div className="venues__banner">
            <div className="venues__promo">試營運優惠 7/11 – 7/31</div>
            <h3 className="venues__name">🏸 羽潮匹克球｜永康勁拍館</h3>
            <p className="venues__sub">全新室內匹克球場</p>
          </div>

          <div className="venues__body">
            <div className="venues-grid">
              {/* 場館資訊 */}
              <div>
                <p className="venues__col-title">場館資訊</p>
                <div className="venue-info">
                  <div className="info-item">
                    <span className="info-item__icon">📍</span>
                    <span>台南市永康區中正南路 378-2 號</span>
                  </div>
                  <div className="info-item">
                    <span>📲</span>
                    <span><a href="https://badminton.yuchung.com.tw/index.php" target="_blank" rel="noreferrer" className="link">線上預約系統</a></span>
                  </div>
                  <div className="info-item">
                    <span>💬</span>
                    <span><a href="https://lin.ee/Pqf11k1" target="_blank" rel="noreferrer" className="link">LINE 官方帳號</a></span>
                  </div>
                </div>
              </div>

              {/* 時段價格 */}
              <div>
                <p className="venues__col-title">🔥 熱門時段（試營運優惠）</p>
                <div className="price-list">
                  <div className="price-row">
                    <span>平日 18:00 – 23:00</span>
                    <span className="price-val"><s className="price-old">$300</s> $250 / 半小時</span>
                  </div>
                  <div className="price-row">
                    <span>假日 09:00 – 23:00</span>
                    <span className="price-val"><s className="price-old">$300</s> $250 / 半小時</span>
                  </div>
                </div>
                <p className="venues__col-title venues__col-title--mt">🌙 離峰時段</p>
                <div className="price-row">
                  <span>其他時段</span>
                  <span className="price-val"><s className="price-old">$200</s> $150 / 半小時</span>
                </div>
              </div>

              {/* OPEN PLAY */}
              <div>
                <p className="venues__col-title">🎯 OPEN PLAY 暢打方案</p>
                <div className="openplay">
                  <div className="openplay__price"><s className="openplay__old">$150</s> $100</div>
                  <div className="openplay__time">週一至週五  13:00 – 16:00</div>
                  <div className="openplay__note">單人即可參加，長租另有優惠</div>
                </div>
                <div className="warn-box">
                  <p className="warn-box__text">⚠️ 試營運優惠至 7/31 止，之後恢復原價</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
