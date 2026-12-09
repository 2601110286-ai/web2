import { useEffect, useRef } from 'react';
import { won } from '../destinations.js';

export default function DetailModal({ item, onAdd, onClose }) {
  const closeButton = useRef(null);

  useEffect(() => {
    if (!item) return;
    const previousFocus = document.activeElement;
    closeButton.current?.focus();
    function handleKey(event) {
      if (event.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      previousFocus?.focus();
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div className="modal open" onClick={onClose}>
      <div className="modal-content" role="dialog" aria-modal="true" aria-labelledby="modal-title" onClick={event => event.stopPropagation()}>
        <div className="modal-visual" style={{ background: `linear-gradient(180deg, transparent 35%, rgba(23,32,38,.5)), url("${item.image}") center/cover, ${item.color}` }}>
          <div className="visual-icon">{item.icon}</div>
        </div>
        <div className="modal-body">
          <h2 id="modal-title">{item.name}</h2>
          <p>{item.desc} 예상 비용은 {won(item.cost)}이며, {item.tag} 분위기를 좋아하는 사용자에게 어울립니다.</p>
          <div className="hero-actions">
            <button className="primary-btn" onClick={() => { onAdd(item); onClose(); }}>코스에 담기</button>
            <button className="ghost-btn" onClick={onClose} ref={closeButton}>닫기</button>
          </div>
        </div>
      </div>
    </div>
  );
}
