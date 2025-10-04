import { NavLink, useNavigate } from 'react-router-dom';
import { useIsPWA } from '../hooks/useIsPWA';
import './PWABottomNav.css';

export function PWABottomNav() {
  const isPWA = useIsPWA();
  const navigate = useNavigate();

  // Zeige die Bottom Nav nur im PWA-Modus
  if (!isPWA) {
    return null;
  }

  // Handler für Navigation mit Scroll-to-Top
  const handleNavigation = (path: string) => {
    navigate(path);
    // Scroll to top after navigation (instant für besseres App-Gefühl)
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <nav className="pwa-bottom-nav">
      <NavLink 
        to="/quiz/new" 
        className="pwa-nav-item"
        onClick={(e) => {
          e.preventDefault();
          handleNavigation('/quiz/new');
        }}
      >
        {({ isActive }) => (
          <>
            <span className={`pwa-nav-icon ${isActive ? 'active' : ''}`}>🎯</span>
            <span className={`pwa-nav-label ${isActive ? 'active' : ''}`}>Quiz</span>
          </>
        )}
      </NavLink>

      <NavLink 
        to="/stats" 
        className="pwa-nav-item"
        onClick={(e) => {
          e.preventDefault();
          handleNavigation('/stats');
        }}
      >
        {({ isActive }) => (
          <>
            <span className={`pwa-nav-icon ${isActive ? 'active' : ''}`}>📊</span>
            <span className={`pwa-nav-label ${isActive ? 'active' : ''}`}>Statistik</span>
          </>
        )}
      </NavLink>

      <NavLink 
        to="/trophies" 
        className="pwa-nav-item"
        onClick={(e) => {
          e.preventDefault();
          handleNavigation('/trophies');
        }}
      >
        {({ isActive }) => (
          <>
            <span className={`pwa-nav-icon ${isActive ? 'active' : ''}`}>🏆</span>
            <span className={`pwa-nav-label ${isActive ? 'active' : ''}`}>Trophäen</span>
          </>
        )}
      </NavLink>

      <NavLink 
        to="/level" 
        className="pwa-nav-item"
        onClick={(e) => {
          e.preventDefault();
          handleNavigation('/level');
        }}
      >
        {({ isActive }) => (
          <>
            <span className={`pwa-nav-icon ${isActive ? 'active' : ''}`}>🎯</span>
            <span className={`pwa-nav-label ${isActive ? 'active' : ''}`}>Level</span>
          </>
        )}
      </NavLink>

      <NavLink 
        to="/settings" 
        className="pwa-nav-item"
        onClick={(e) => {
          e.preventDefault();
          handleNavigation('/settings');
        }}
      >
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
