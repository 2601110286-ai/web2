import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { destinations } from '../destinations.js';
import DestinationCard from '../components/DestinationCard.jsx';

const filters = [
  ['all', '전체'], ['ocean', '바다'], ['city', '도시'],
  ['nature', '자연'], ['healing', '힐링']
];

export default function DestinationsPage({ onAdd, onDetail, onRandom }) {
  const [keyword, setKeyword] = useState('');
  const [filter, setFilter] = useState('all');
  const destinationSection = useRef(null);
  const navigate = useNavigate();

  const filtered = destinations.filter(item => {
    const matchFilter = filter === 'all' || item.type === filter;
    const text = `${item.name} ${item.desc} ${item.keywords}`.toLowerCase();
    return matchFilter && text.includes(keyword.trim().toLowerCase());
  });

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">기분에 맞춰 완성하는 여행 코스</span>
          <h1>Mood Trip Planner</h1>
          <p>바다, 도시, 숲, 카페처럼 오늘 끌리는 분위기를 골라 나만의 여행 코스를 만들어보세요. 마음에 드는 장소를 담으면 예상 비용까지 한 번에 정리됩니다.</p>
          <div className="hero-actions">
            <button className="primary-btn" onClick={() => destinationSection.current?.scrollIntoView({ behavior: 'smooth' })}>여행지 둘러보기</button>
            <button className="ghost-btn" onClick={() => { onRandom(); navigate('/planner'); }}>랜덤 추천 받기</button>
          </div>
        </div>
        <div className="map-card" aria-label="여행 지도 일러스트">
          <div className="route"></div>
          <div className="pin">🌊</div>
          <div className="pin">🏙</div>
          <div className="pin">⛰</div>
          <div className="weather-chip">
            <div>
              <strong>오늘의 추천 루트</strong>
              <span>필터와 검색으로 나만의 코스를 만들어보세요.</span>
            </div>
            <button className="primary-btn" onClick={() => onAdd(destinations[0])}>담기</button>
          </div>
        </div>
      </section>

      <section id="destinations" ref={destinationSection}>
        <div className="section-head">
          <h2>Choose Your Mood</h2>
          <p>지금 떠나고 싶은 분위기를 고르고, 마음에 드는 여행지를 코스에 담아보세요.</p>
        </div>
        <div className="controls">
          <input className="search-box" type="search" value={keyword} onChange={event => setKeyword(event.target.value)} placeholder="여행지 이름이나 키워드를 검색하세요" aria-label="여행지 검색" />
          <div className="filter-wrap">
            {filters.map(([value, label]) => (
              <button key={value} className={`filter-btn ${filter === value ? 'active' : ''}`} aria-pressed={filter === value} onClick={() => setFilter(value)}>{label}</button>
            ))}
          </div>
        </div>
        <div className="destination-grid">
          {filtered.length > 0
            ? filtered.map(item => <DestinationCard key={item.id} item={item} onAdd={onAdd} onDetail={onDetail} />)
            : <p className="empty-message">검색 결과가 없습니다.</p>}
        </div>
      </section>
    </>
  );
}
