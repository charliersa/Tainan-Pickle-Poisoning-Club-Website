import ClubCard from './ClubCard.jsx'

export default function Clubs() {
  return (
    <section id="clubs" className="sec clubs">
      <div className="clubs__deco"></div>
      <div className="inner">
        <div className="reveal section-head">
          <div className="badge badge--solid">匹克球台南區分布</div>
          <h2 className="section-title section-title--dark">台南各球團資訊</h2>
        </div>

        <div className="clubs-grid">
          {/* PRF 玩轉基地 */}
          <ClubCard
            name="🎉 PRF 玩轉基地"
            owner="團主：荳子"
            info={[
              { icon: '📍', text: '南一中籃球場最角落' },
              { icon: '🕖', text: '每週三晚上 7:00 – 9:30' },
              { icon: '💰', text: '費用：100元' },
            ]}
          >
            <div className="club-card__section">
              <p className="club-card__intro">以教學 → 提升球技 → 實戰為主要目標</p>
              <div className="check-list">
                <CheckItem>揪團暢打、團課學習增進球技</CheckItem>
                <CheckItem>分享球技心得、裝備資訊討論</CheckItem>
                <CheckItem>俱樂部限定活動、DUPR 積分賽</CheckItem>
                <CheckItem>單打挑戰賽</CheckItem>
              </div>
            </div>
            <div className="note-box">
              <p className="note-box__text">⭕ 新入群朋友注意：暱稱請改為一般認識的名字或照片改為本人，以便會員們互相辨識。</p>
            </div>
          </ClubCard>

          {/* 樂拍匹克球團-JoyPaddle */}
          <ClubCard
            name="🏓 樂拍匹克球團-JoyPaddle"
            owner="團主：其誠、Jeff"
            info={[
              { icon: '📍', text: '南一中籃球場最角落' },
              { icon: '📅', text: '每週日 22:00 開放報名當週打球' },
              { icon: '💰', text: '暢打 100 元 / 借拍另收 50 元維護費' },
            ]}
          >
            <div className="club-card__section">
              <p className="club-card__section-label">場地說明</p>
              <div className="club-card__lines">
                <div>🏟 場內共兩區匹克球場，各 3 片</div>
                <div>▸ A 區：入門後左側走到底（左見健身房地下車道）</div>
                <div>▸ B 區：入門後右側走到底（左見南一中排球場）</div>
                <div className="club-card__lines-dim">⚠️ A區下午近5點有西曬，建議備帽、墨鏡、水壺</div>
              </div>
            </div>
            <div className="note-box note-box--sm">
              <p className="note-box__text">登記報名請使用與 LINE 相同的名字；取消時在接龍後打上取消週幾、取消幾位。請穿球鞋，有帶小朋友需家長陪同（每 15 分鐘輪替）。</p>
            </div>
          </ClubCard>

          {/* 小陳匹克球歡樂團 */}
          <ClubCard
            name="🎯 台南一中 · 小陳匹克球歡樂團"
            owner="場控：小陳"
            info={[
              { icon: '📍', text: '南一中籃球場最角落' },
              { icon: '🕖', text: '週一、二、四、五 晚上 7:00 – 9:00　週六 下午 1:30 – 3:30' },
            ]}
          >
            <div className="club-card__section club-card__section--stack">
              <div className="court">
                <div className="court__name">A 場 — 老手暢打區</div>
                <div className="court__price">💰 100 元</div>
              </div>
              <div className="court">
                <div className="court__name">B 場 — 新手暢打區</div>
                <div className="court__price">💰 100 元</div>
              </div>
              <div className="court court--highlight">
                <div className="court__name">C 場 — 新手教學區</div>
                <div className="court__price">💰 1,200 元 / 四堂課</div>
                <div className="court__note">送八折暢打一個月</div>
              </div>
            </div>
            <div className="tags">
              <span className="tag">免費借拍</span>
              <span className="tag">新拍優惠</span>
              <span className="tag">每月會內賽</span>
            </div>
          </ClubCard>
        </div>
      </div>
    </section>
  )
}

function CheckItem({ children }) {
  return (
    <div className="check-item">
      <span className="check-item__mark">✅</span>
      <span>{children}</span>
    </div>
  )
}
