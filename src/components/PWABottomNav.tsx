import { NavLink } from 'react-router-dom';
import { useIsPWA } from '../hooks/useIsPWA';
import './PWABottomNav.css';

export function PWABottomNav() {
  const isPWA = useIsPWA();

  // Zeige die Bottom Nav nur im PWA-Modus
  if (!isPWA) {
    return null;
  }

  return (
    <nav className="pwa-bottom-nav">
      <NavLink to="/" className="pwa-nav-item">
        {({ isActive }) => (
          <>
            <span className={`pwa-nav-icon ${isActive ? 'active' : ''}`}>🏠</span>
            <span className={`pwa-nav-label ${isActive ? 'active' : ''}`}>Home</span>
          </>
        )}
      </NavLink>

      <NavLink to="/quiz/new" className="pwa-nav-item">
        {({ isActive }) => (
          <>
            <span className={`pwa-nav-icon ${isActive ? 'active' : ''}`}>🎯</span>
            <span className={`pwa-nav-label ${isActive ? 'active' : ''}`}>Quiz</span>
          </>
        )}
      </NavLink>

      <NavLink to="/stats" className="pwa-nav-item">
        {({ isActive }) => (
          <>
            <span className={`pwa-nav-icon ${isActive ? 'active' : ''}`}>📊</span>
            <span className={`pwa-nav-label ${isActive ? 'active' : ''}`}>Statistik</span>
          </>
        )}
      </NavLink>

      <NavLink to="/settings" className="pwa-nav-item">
        {({ isActive }) => (
          <>
            <span className={`pwa-nav-icon ${isActive ? 'active' : ''}`}>⚙️</span>
            <span className={`pwa-nav-label ${isActive ? 'active' : ''}`}>Einstellungen</span>
          </>
        )}
      </NavLink>
    </nav>
  );
}
