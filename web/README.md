# 台南匹克球中毒俱樂網 — React 版

原本的單一 `台南匹克球中毒俱樂部.dc.html` 已改寫成 Vite + React 元件架構。

## 開發

```bash
cd web
npm install      # 第一次才需要
npm run dev      # 開發伺服器 http://localhost:5173
npm run build    # 打包到 dist/
npm run preview  # 預覽打包結果
```

## 結構

```
web/
├── index.html              入口 HTML（載入字型 + #root）
└── src/
    ├── main.jsx            React 進入點
    ├── App.jsx             組裝所有區塊
    ├── styles/global.css   全站樣式（原本的 inline style 都移到這）
    ├── hooks/
    │   └── useScrollReveal.js   捲動淡入效果
    └── components/
        ├── Nav.jsx         導覽列（漢堡選單用 React state）
        ├── Hero.jsx        首屏
        ├── HeroCanvas.jsx  漂浮匹克球背景動畫（canvas）
        ├── PaddleScene.jsx 球拍 + 球動畫
        ├── Scoring.jsx     即時計分
        ├── Clubs.jsx       球團資訊
        ├── ClubCard.jsx    球團卡片共用外框
        ├── Venues.jsx      場地資訊
        ├── Rules.jsx       規則說明
        └── Footer.jsx      頁尾
```

原始檔案（`台南匹克球中毒俱樂部.dc.html`、`support.js`、`image-slot.js`）保留未動，可隨時對照。
