import { Link } from "react-router-dom";

export default function Header({toLearnCount, learnedCount}) {
  return (
    <header className="header">
      <h1>📘 Вивчення понять</h1>
      <nav className="navbar"> 
        <Link to="/">Головна</Link>
        <Link to="/to-learn">Хочу вивчити({toLearnCount})</Link>
        <Link to="/learned">Вивчені({learnedCount})</Link>
      </nav>
    </header>
  );
}