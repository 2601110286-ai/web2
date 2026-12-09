import { Link } from 'react-router-dom';
import { won } from '../destinations.js';

export default function PlannerPage({ course, recommendation, onRemove, onRandom, onAdd }) {
  const total = course.reduce((sum, item) => sum + item.cost, 0);
  const progress = Math.min(course.length * 25, 100);

  return (
    <section className="inner-page">
      <div className="section-head">
        <h2>My Travel Course</h2>
        <p>담아둔 여행지를 확인하고 예상 여행 비용을 정리해보세요.</p>
      </div>
      <div className="planner-panel">
        <div className="panel">
          <h2>선택한 여행지 ({course.length}개)</h2>
          <div className="course-list">
            {course.length === 0
              ? <div className="empty-course"><p>아직 담은 여행지가 없습니다.</p><Link to="/">여행지 둘러보기</Link></div>
              : course.map(item => (
                <div className="course-item" key={item.id}>
                  <div><strong>{item.icon} {item.name}</strong><br /><span>{won(item.cost)}</span></div>
                  <button className="remove-btn" aria-label={item.name + ' 삭제'} onClick={() => onRemove(item.id)}>×</button>
                </div>
              ))}
          </div>
          <div className="progress-wrap" role="progressbar" aria-label="코스 구성 진행도" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
            <div className="progress-bar" style={{ width: progress + '%' }}></div>
          </div>
          <div className="budget-line"><span>예상 여행 비용</span><strong>{won(total)}</strong></div>
        </div>
        <div className="panel">
          <h2>Random Trip Pick</h2>
          <div className="recommend-card" aria-live="polite">
            {recommendation ? (
              <><strong>{recommendation.icon} {recommendation.name}</strong><br />{recommendation.desc}<br /><span className="cost">{won(recommendation.cost)}</span></>
            ) : '랜덤 추천 버튼을 누르면 오늘의 여행지가 나타납니다.'}
          </div>
          <div className="recommend-actions">
            <button className="primary-btn" onClick={onRandom}>랜덤 추천</button>
            {recommendation && <button className="ghost-btn" onClick={() => onAdd(recommendation)}>코스 담기</button>}
          </div>
        </div>
      </div>
      <Link className="back-link" to="/">← 여행지 더 둘러보기</Link>
    </section>
  );
}
