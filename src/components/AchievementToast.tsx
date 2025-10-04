import { Toast, ToastContainer } from 'react-bootstrap';
import { useState, useEffect } from 'react';
import { Achievement } from '../db/database';
import { getAchievementById } from '../utils/achievementLogic';

interface AchievementToastProps {
  achievementIds: string[];
  onClose: () => void;
}

export function AchievementToast({ achievementIds, onClose }: AchievementToastProps) {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [show, setShow] = useState(false);

  useEffect(() => {
    loadAchievements();
  }, [achievementIds]);

  useEffect(() => {
    if (achievements.length > 0) {
      setShow(true);
      const timer = setTimeout(() => {
        handleNext();
      }, 4000); // 4 Sekunden pro Achievement

      return () => clearTimeout(timer);
    }
  }, [currentIndex, achievements]);

  const loadAchievements = async () => {
    const loaded: Achievement[] = [];
    for (const id of achievementIds) {
      const achievement = await getAchievementById(id);
      if (achievement) {
        loaded.push(achievement);
      }
    }
    setAchievements(loaded);
  };

  const handleNext = () => {
    setShow(false);
    setTimeout(() => {
      if (currentIndex < achievements.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else {
        onClose();
      }
    }, 300);
  };

  if (achievements.length === 0 || currentIndex >= achievements.length) {
    return null;
  }

  const current = achievements[currentIndex];

  return (
    <ToastContainer 
      position="top-end" 
      className="p-3"
      style={{ zIndex: 9999 }}
    >
      <Toast 
        show={show} 
        onClose={handleNext}
        animation={true}
        className="achievement-toast"
        style={{
          border: '2px solid var(--typo3-orange)',
          boxShadow: '0 8px 16px rgba(255, 135, 0, 0.3)',
          minWidth: '300px'
        }}
      >
        <Toast.Header 
          closeButton={false}
          style={{ 
            backgroundColor: 'var(--typo3-orange)',
            color: 'white'
          }}
        >
          <strong className="me-auto">
            🏆 Achievement freigeschaltet!
          </strong>
          <small>{currentIndex + 1}/{achievements.length}</small>
        </Toast.Header>
        <Toast.Body className="text-center py-3">
          <div style={{ fontSize: '3rem' }} className="mb-2">
            {current.icon}
          </div>
          <h5 className="mb-1">{current.name}</h5>
          <p className="text-muted small mb-0">{current.description}</p>
        </Toast.Body>
      </Toast>
    </ToastContainer>
  );
}
