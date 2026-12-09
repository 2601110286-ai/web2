import { won } from '../destinations.js';

export default function DestinationCard({ item, onAdd, onDetail }) {
  return (
    <article className="destination-card">
      <div className="card-visual" style={{ background: item.color }}>
        <img src={item.image} alt={item.name} onError={event => { event.currentTarget.style.display = 'none'; }} />
        <div className="visual-icon">{item.icon}</div>
      </div>
      <div className="card-body">
        <div className="meta">
          <span className="tag">{item.tag}</span>
          <span className="cost">{won(item.cost)}</span>
        </div>
        <h3>{item.name}</h3>
        <p>{item.desc}</p>
        <div className="card-actions">
          <button className="dark-btn" onClick={() => onAdd(item)}>코스 담기</button>
          <button className="line-btn" onClick={() => onDetail(item)}>자세히</button>
        </div>
      </div>
    </article>
  );
}
