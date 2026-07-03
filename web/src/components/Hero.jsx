import HeroCanvas from './HeroCanvas.jsx'
import PaddleScene from './PaddleScene.jsx'

export default function Hero() {
  return (
    <section className="hero">
      <HeroCanvas />
      <PaddleScene />

      <div className="inner hero__inner">
        <div className="hero__badge">
          <div className="hero__badge-dot"></div>
          <span className="hero__badge-text">台南 · TAINAN</span>
        </div>

        <h1 className="hero__title">匹克球</h1>
        <h1 className="hero__title hero__title--accent">中毒俱樂網</h1>

        <p className="hero__desc">
          台南在地匹克球資訊整合平台。匯集各球團資訊、場地介紹、賽制說明，讓你輕鬆找到適合的球友和球場。
        </p>
        <p className="hero__tagline">Pick. Play. Fun. – 歡迎你加入！</p>

        <div className="hero__actions">
          <a href="#clubs" className="btn btn--primary">查看球團</a>
          <a href="#scoring" className="btn btn--ghost">即時計分</a>
        </div>
      </div>
    </section>
  )
}
