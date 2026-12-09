import { Link, NavLink } from 'react-router-dom';

export default function Header({ count }) {
  return (
    <header>
      <Link className="brand" to="/">
        <div className="brand-mark">✦</div>
        <span>Mood Trip Planner</span>
      </Link>
      <nav aria-label="메인 메뉴">
        <NavLink end to="/">여행지</NavLink>
        <NavLink to="/planner">코스 {count > 0 && <span className="nav-count">{count}</span>}</NavLink>
        <NavLink to="/gallery">갤러리</NavLink>
      </nav>
    </header>
  );
}
