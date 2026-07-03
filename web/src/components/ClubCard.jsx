// Shared card chrome for a club: top bar, label, name, owner, info list.
// Section-specific content is passed as children.
export default function ClubCard({ label = '球團', name, owner, info = [], children }) {
  return (
    <div className="reveal card-hover club-card">
      <div className="club-card__bar"></div>
      <div className="club-card__body">
        <div className="club-card__label">{label}</div>
        <h3 className="club-card__name">{name}</h3>
        <p className="club-card__owner">{owner}</p>
        <div className="info-list">
          {info.map((it, i) => (
            <div className="info-item" key={i}>
              <span className="info-item__icon">{it.icon}</span>
              <span>{it.text}</span>
            </div>
          ))}
        </div>
        {children}
      </div>
    </div>
  )
}
