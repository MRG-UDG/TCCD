import { Card, Badge, OverlayTrigger, Tooltip } from 'react-bootstrap';
import { getUserProgress } from '../utils/achievementLogic';
import { useState, useEffect } from 'react';

interface StreakCounterProps {
  variant?: 'compact' | 'full';
}

export function StreakCounter({ variant = 'compact' }: StreakCounterProps) {
  const [currentStreak, setCurrentStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);
  const [isToday, setIsToday] = useState(false);

  useEffect(() => {
    loadStreakData();
  }, []);

  const loadStreakData = async () => {
    const progress = await getUserProgress();
    setCurrentStreak(progress.currentStreak);
    setLongestStreak(progress.longestStreak);

    // Prüfe ob heute schon gelernt wurde
    if (progress.lastActivityDate) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const lastDate = new Date(progress.lastActivityDate);
      lastDate.setHours(0, 0, 0, 0);
      setIsToday(today.getTime() === lastDate.getTime());
    }
  };

  const getStreakEmoji = (streak: number): string => {
    if (streak === 0) return '💤';
    if (streak < 3) return '🔥';
    if (streak < 7) return '🔥🔥';
    if (streak < 30) return '🔥🔥🔥';
    return '🔥🔥🔥🏆';
  };

  const getStreakColor = (streak: number): string => {
    if (streak === 0) return 'secondary';
    if (streak < 3) return 'warning';
    if (streak < 7) return 'primary';
    if (streak < 30) return 'success';
    return 'danger';
  };

  const getMotivationText = (): string => {
    if (currentStreak === 0) {
      return 'Starte jetzt deine Lern-Serie!';
    }
    if (isToday) {
      return `${currentStreak} ${currentStreak === 1 ? 'Tag' : 'Tage'} in Folge! Mach weiter so! 💪`;
    }
    return `Nicht verlieren! ${currentStreak} ${currentStreak === 1 ? 'Tag' : 'Tage'} Serie! 🚀`;
  };

  if (variant === 'compact') {
    return (
      <OverlayTrigger
        placement="bottom"
        overlay={
          <Tooltip>
            <div className="text-start">
              <strong>Lern-Serie</strong>
              <div>Aktuell: {currentStreak} {currentStreak === 1 ? 'Tag' : 'Tage'}</div>
              <div>Rekord: {longestStreak} {longestStreak === 1 ? 'Tag' : 'Tage'}</div>
              {!isToday && currentStreak > 0 && (
                <div className="text-warning mt-1">⚠️ Heute noch nicht gelernt!</div>
              )}
            </div>
          </Tooltip>
        }
      >
        <div 
          className="d-flex align-items-center gap-2 px-3 py-2 rounded bg-body-secondary border"
          style={{ 
            cursor: 'pointer',
            borderWidth: !isToday && currentStreak > 0 ? '2px' : '1px',
            borderColor: !isToday && currentStreak > 0 ? 'var(--bs-warning)' : 'var(--bs-border-color)',
            borderStyle: 'solid'
          }}
        >
          <div style={{ fontSize: '1.5rem' }}>
            {getStreakEmoji(currentStreak)}
          </div>
          <div>
            <div style={{ fontSize: '1.25rem', fontWeight: 'bold', lineHeight: 1 }}>
              {currentStreak}
            </div>
            <small style={{ fontSize: '0.7rem', opacity: 0.7 }}>
              {currentStreak === 1 ? 'Tag' : 'Tage'}
            </small>
          </div>
        </div>
      </OverlayTrigger>
    );
  }

  return (
    <Card className="shadow-sm">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-start mb-3">
          <div>
            <h5 className="mb-1">🔥 Lern-Serie</h5>
            <small className="text-muted">{getMotivationText()}</small>
          </div>
          {currentStreak > 0 && (
            <Badge bg={getStreakColor(currentStreak)} className="ms-2">
              {currentStreak === 1 ? '1 Tag' : `${currentStreak} Tage`}
            </Badge>
          )}
        </div>

        <div className="row g-3">
          <div className="col-6">
            <div className="text-center p-3 bg-body-secondary rounded">
              <div style={{ fontSize: '2rem' }}>
                {getStreakEmoji(currentStreak)}
              </div>
              <div className="h3 mb-0">{currentStreak}</div>
              <small style={{ opacity: 0.7 }}>Aktuelle Serie</small>
            </div>
          </div>
          <div className="col-6">
            <div className="text-center p-3 bg-body-secondary rounded">
              <div style={{ fontSize: '2rem' }}>🏆</div>
              <div className="h3 mb-0">{longestStreak}</div>
              <small style={{ opacity: 0.7 }}>Dein Rekord</small>
            </div>
          </div>
        </div>

        {!isToday && currentStreak > 0 && (
          <div className="alert alert-warning mb-0 mt-3 py-2">
            <small>
              <strong>⚠️ Nicht verlieren!</strong> Lerne heute, um deine Serie fortzusetzen.
            </small>
          </div>
        )}

        {currentStreak === 0 && (
          <div className="alert alert-info mb-0 mt-3 py-2">
            <small>
              <strong>💡 Tipp:</strong> Lerne jeden Tag, um eine Serie aufzubauen und Streak-Achievements freizuschalten!
            </small>
          </div>
        )}
      </Card.Body>
    </Card>
  );
}
