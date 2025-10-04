import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useIsPWA } from '../hooks/useIsPWA';
import { PWAExpandableMenu } from './PWAExpandableMenu';
import './PWABottomNav.css';

export function PWABottomNav() {
  const isPWA = useIsPWA();
  const navigate = useNavigate();
  const location = useLocation();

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
  
  // Definiere die Gamification Menu Items
  const gamificationItems = [
    { path: '/stats', icon: '📊', label: 'Statistik' },
    { path: '/trophies', icon: '🏆', label: 'Trophäen' },
    { path: '/challenges', icon: '💪', label: 'Challenges' },
    { path: '/level', icon: '🎯', label: 'Level' }
  ];
  
  // Prüfe ob einer der Gamification-Bereiche aktiv ist
  const isGamificationActive = gamificationItems.some(item => location.pathname === item.path);

  return (
    <nav className="pwa-bottom-nav">
      {/* Quiz */}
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

      {/* Gamification Expandable Menu */}
      <PWAExpandableMenu
        items={gamificationItems}
        mainIcon="📊"
        mainLabel="Stats"
        isActive={isGamificationActive}
      />

      {/* Settings */}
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
