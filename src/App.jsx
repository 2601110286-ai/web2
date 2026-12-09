import { useState, useEffect, useRef, useCallback } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import DetailModal from './components/DetailModal.jsx';
import DestinationsPage from './pages/DestinationsPage.jsx';
import PlannerPage from './pages/PlannerPage.jsx';
import GalleryPage from './pages/GalleryPage.jsx';
import { destinations } from './destinations.js';
import './App.css';

export default function App() {
  // 여러 페이지에서 공통으로 사용하는 데이터는 App에서 관리한다.
  const [course, setCourse] = useState([]);
  const [recommendation, setRecommendation] = useState(null);
  const [selected, setSelected] = useState(null);
  const [toast, setToast] = useState('');
  const toastTimer = useRef(null);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    setSelected(null);
  }, [location.pathname]);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  function showToast(message) {
    clearTimeout(toastTimer.current);
    setToast(message);
    toastTimer.current = setTimeout(() => setToast(''), 1700);
  }

  function addCourse(item) {
    if (course.some(place => place.id === item.id)) {
      showToast('이미 코스에 담긴 여행지입니다.');
      return;
    }
    setCourse(previous => previous.some(place => place.id === item.id) ? previous : [...previous, item]);
    showToast(item.name + ' 코스에 추가 완료');
  }

  function removeCourse(id) {
    setCourse(previous => previous.filter(item => item.id !== id));
    showToast('코스에서 삭제되었습니다.');
  }

  function randomPick() {
    const item = destinations[Math.floor(Math.random() * destinations.length)];
    setRecommendation(item);
    showToast('랜덤 여행지가 선택되었습니다.');
  }

  const closeModal = useCallback(() => setSelected(null), []);

  return (
    <>
      <Header count={course.length} />
      <main>
        <Routes>
          <Route path="/" element={<DestinationsPage onAdd={addCourse} onDetail={setSelected} onRandom={randomPick} />} />
          <Route path="/planner" element={<PlannerPage course={course} recommendation={recommendation} onRemove={removeCourse} onRandom={randomPick} onAdd={addCourse} />} />
          <Route path="/gallery" element={<GalleryPage onDetail={setSelected} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer>Mood Trip Planner</footer>
      <DetailModal item={selected} onClose={closeModal} onAdd={addCourse} />
      <div className={`toast ${toast ? 'show' : ''}`} role="status">{toast}</div>
    </>
  );
}
