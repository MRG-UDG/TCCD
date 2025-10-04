import { useNavigate, useLocation } from 'react-router-dom';
import { useIsPWA } from '../hooks/useIsPWA';
import './PWAHeader.css';

export function PWAHeader() {
  const isPWA = useIsPWA();
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';

  // Zeige den Header nur im PWA-Modus und nicht auf der Home-Page
  if (!isPWA || isHome) {
    return null;
  }

  return (
    <div className="pwa-header">
      <button 
        className="pwa-home-button"
        onClick={() => {
          navigate('/');
          window.scrollTo({ top: 0, behavior: 'instant' });
        }}
        aria-label="Zur Startseite"
      >
        <span className="pwa-home-icon">🏠</span>
      </button>
      <div className="pwa-header-title">
        TCCD Quiz Trainer
      </div>
    </div>
  );
}
