import { Card, ProgressBar } from 'react-bootstrap';
import { Achievement } from '../db/database';

interface AchievementBadgeProps {
  achievement: Achievement;
  size?: 'small' | 'medium' | 'large';
}

export function AchievementBadge({ achievement, size = 'medium' }: AchievementBadgeProps) {
  const isUnlocked = achievement.unlockedAt !== undefined;
  const progress = achievement.progress || 0;
  const target = achievement.target || 100;
  const progressPercentage = (progress / target) * 100;

  const sizes = {
    small: { icon: '2rem', card: 'h-100' },
    medium: { icon: '3rem', card: 'h-100' },
    large: { icon: '4rem', card: 'h-100' }
  };

  const categoryColors: Record<Achievement['category'], string> = {
    streak: '#FF8700',        // TYPO3 Orange
    quantity: '#1E88E5',      // Blau
    quality: '#43A047',       // Grün
    category: '#8E24AA',      // Lila
    speed: '#FF6F00',         // Orange-Rot
    endurance: '#D84315',     // Rot
    comeback: '#6D4C41'       // Braun
  };

  const categoryColor = categoryColors[achievement.category];
  
  const categoryLabels: Record<Achievement['category'], string> = {
    streak: 'Streak',
    quantity: 'Menge',
    quality: 'Qualität',
    category: 'Kategorie',
    speed: 'Speed',
    endurance: 'Ausdauer',
    comeback: 'Comeback'
  };

  return (
    <Card 
      className={`${sizes[size].card} achievement-badge ${isUnlocked ? 'unlocked' : 'locked'}`}
      style={{
        opacity: isUnlocked ? 1 : 0.5,
        border: isUnlocked ? `2px solid ${categoryColor}` : '1px solid #dee2e6',
        transition: 'all 0.3s ease',
        cursor: 'default',
        position: 'relative',
        overflow: 'visible'
      }}
    >
      {/* Category Badge - Oben links als Teil des Rahmens */}
      <div 
        style={{
          position: 'absolute',
          top: '-1px',
          left: '-1px',
          backgroundColor: isUnlocked ? categoryColor : '#dee2e6',
          color: isUnlocked ? 'white' : '#6c757d',
          fontSize: '0.65rem',
          fontWeight: 'bold',
          padding: '4px 8px',
          borderTopLeftRadius: 'calc(0.375rem - 1px)',
          borderBottomRightRadius: '8px',
          zIndex: 1,
          textTransform: 'uppercase',
          letterSpacing: '0.5px'
        }}
      >
        {categoryLabels[achievement.category]}
      </div>

      <Card.Body className="text-center d-flex flex-column" style={{ paddingTop: '2rem' }}>
        {/* Icon */}
        <div 
          style={{ 
            fontSize: sizes[size].icon,
            filter: isUnlocked ? 'none' : 'grayscale(100%)',
            marginBottom: '0.5rem'
          }}
        >
          {achievement.icon}
        </div>

        {/* Name */}
        <Card.Title 
          className="mb-1" 
          style={{ 
            fontSize: size === 'large' ? '1.25rem' : size === 'medium' ? '1rem' : '0.9rem',
            fontWeight: 'bold'
          }}
        >
          {achievement.name}
        </Card.Title>

        {/* Description */}
        <Card.Text 
          className="text-muted small mb-2 flex-grow-1"
          style={{ 
            fontSize: size === 'small' ? '0.75rem' : '0.85rem',
            minHeight: size === 'medium' ? '2.5rem' : 'auto' // Mindesthöhe für einheitliches Layout
          }}
        >
          {achievement.description}
        </Card.Text>

        {/* Progress Bar (nur wenn nicht freigeschaltet) */}
        {!isUnlocked && achievement.target && (
          <div className="mt-auto">
            <div className="d-flex justify-content-between mb-1">
              <small className="text-muted">{progress} / {target}</small>
              <small className="text-muted">{Math.round(progressPercentage)}%</small>
            </div>
            <ProgressBar 
              now={progressPercentage} 
              variant="warning"
              style={{ height: '6px' }}
            />
          </div>
        )}

        {/* Unlocked Date */}
        {isUnlocked && achievement.unlockedAt && (
          <div className="mt-auto">
            <small 
              className="text-muted"
              style={{ fontSize: '0.7rem' }}
            >
              Freigeschaltet am {new Date(achievement.unlockedAt).toLocaleDateString('de-DE')}
            </small>
          </div>
        )}
      </Card.Body>
    </Card>
  );
}
