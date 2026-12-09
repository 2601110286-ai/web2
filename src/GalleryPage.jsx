import { destinations } from '../destinations.js';

const gallery = [
  [1, 'Jeju Ocean Road', '푸른 바다를 따라 달리는 해안 코스'],
  [2, 'Seoul Night Walk', '빛나는 도시 야경 산책'],
  [4, 'Forest Day', '천천히 걷는 숲 여행'],
  [3, 'Cafe Trip', '바다 근처에서 쉬어가는 카페 코스'],
  [6, 'Slow Picnic', '로컬 분위기를 느끼는 하루']
];

export default function GalleryPage({ onDetail }) {
  return (
    <section className="inner-page">
      <div className="section-head">
        <h2>Trip Gallery</h2>
        <p>가고 싶은 장면을 한눈에 모아두었습니다. 사진을 선택하면 여행지의 정보를 확인할 수 있습니다.</p>
      </div>
      <div className="photo-grid">
        {gallery.map(([id, title, caption]) => {
          const item = destinations.find(place => place.id === id);
          return (
            <button className="photo-tile" key={id} style={{ background: item.color }} onClick={() => onDetail(item)} aria-label={title + ' 상세 정보'}>
              <img src={item.image} alt={title} onError={event => { event.currentTarget.style.display = 'none'; }} />
              <div className="photo-caption"><strong>{title}</strong><span>{caption}</span></div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
