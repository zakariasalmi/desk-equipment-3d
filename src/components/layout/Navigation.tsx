import { NavLink } from 'react-router-dom';
import './Navigation.css';

export const Navigation: React.FC = () => {
  return (
    <nav className="navigation">
      <div className="nav-brand">
        <h1>🖥️ Gestion des Postes de Travail</h1>
      </div>

      <ul className="nav-links">
        <li>
          <NavLink
            to="/desks"
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            <span className="nav-icon">🖥️</span>
            <span className="nav-text">Gestion des Bureaux</span>
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/qr-card"
            className={({ isActive }) => (isActive ? 'active' : '')}
          >
            <span className="nav-icon">🎫</span>
            <span className="nav-text">Carte QR</span>
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};
