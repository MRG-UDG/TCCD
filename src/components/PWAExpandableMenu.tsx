import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import './PWAExpandableMenu.css';

interface MenuItem {
  path: string;
  icon: string;
  label: string;
}

interface PWAExpandableMenuProps {
  items: MenuItem[];
  mainIcon: string;
  mainLabel: string;
  isActive: boolean;
}

export function PWAExpandableMenu({ items, mainIcon, mainLabel, isActive }: PWAExpandableMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);

  // Schließe Menü bei Klick außerhalb
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const handleMainClick = () => {
    setIsOpen(!isOpen);
  };

  const handleItemClick = (path: string) => {
    navigate(path);
    window.scrollTo({ top: 0, behavior: 'instant' });
    setIsOpen(false);
  };

  // Finde welches Item aktiv ist
  const activeItem = items.find(item => location.pathname === item.path);

  return (
    <div className="pwa-expandable-menu" ref={menuRef}>
      {/* Expandable Menu Items */}
      <div className={`pwa-menu-popup ${isOpen ? 'open' : ''}`}>
        {items.map((item) => {
          const isItemActive = location.pathname === item.path;
          return (
            <button
              key={item.path}
              className={`pwa-menu-item ${isItemActive ? 'active' : ''}`}
              onClick={() => handleItemClick(item.path)}
            >
              <span className="pwa-menu-item-icon">{item.icon}</span>
              <span className="pwa-menu-item-label">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Button */}
      <button 
        className={`pwa-nav-item ${isActive ? 'active' : ''}`}
        onClick={handleMainClick}
      >
        <div className="pwa-nav-icon-wrapper">
          <span className={`pwa-nav-icon ${isActive ? 'active' : ''}`}>
            {mainIcon}
          </span>
          {/* Kleines Indikator-Icon wenn in Unterbereich */}
          {activeItem && (
            <span className="pwa-nav-sub-indicator">{activeItem.icon}</span>
          )}
        </div>
        <span className={`pwa-nav-label ${isActive ? 'active' : ''}`}>
          {activeItem ? activeItem.label : mainLabel}
        </span>
      </button>
    </div>
  );
}
