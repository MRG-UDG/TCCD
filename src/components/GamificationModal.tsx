import { Modal, Button, Badge } from 'react-bootstrap';
import { useState, useEffect } from 'react';
import { Achievement, Challenge } from '../db/database';
import { getAchievementById } from '../utils/achievementLogic';
import { getLevelTitle } from '../utils/levelingSystem';
import { getLevelIcon } from '../utils/levelIcons';
import { playAchievementSound, playLevelUpSound } from '../utils/soundEffects';
import { db } from '../db/database';
import './AchievementModal.css';

export interface NotificationItem {
  type: 'achievement' | 'levelup' | 'challenge';
  achievementId?: string;
  newLevel?: number;
  oldLevel?: number;
  challengeId?: string;
}

interface GamificationModalProps {
  notifications: NotificationItem[];
  onClose: () => void;
}

export function GamificationModal({ notifications, onClose }: GamificationModalProps) {
  const [items, setItems] = useState<Array<Achievement | Challenge | NotificationItem>>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (notifications.length > 0) {
      loadNotifications();
    }
  }, [notifications]);

  useEffect(() => {
    if (items.length > 0 && currentIndex < items.length) {
      setShow(true);
      playSound(items[currentIndex]);
    }
  }, [items, currentIndex]);

  const loadNotifications = async () => {
    const loaded: Array<Achievement | Challenge | NotificationItem> = [];
    
    for (const notification of notifications) {
      if (notification.type === 'achievement' && notification.achievementId) {
        const achievement = await getAchievementById(notification.achievementId);
        if (achievement) {
          loaded.push(achievement);
        }
      } else if (notification.type === 'challenge' && notification.challengeId) {
        const challenge = await db.challenges.get(notification.challengeId);
        if (challenge) {
          loaded.push(challenge);
        }
      } else if (notification.type === 'levelup') {
        loaded.push(notification);
      }
    }
    
    setItems(loaded);
  };

  const playSound = (item: Achievement | Challenge | NotificationItem) => {
    if ('type' in item && item.type === 'levelup') {
      playLevelUpSound();
    } else {
      playAchievementSound();
    }
  };

  const handleNext = () => {
    if (currentIndex < items.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setShow(false);
      setTimeout(() => {
        onClose();
      }, 300);
    }
  };

  if (items.length === 0 || currentIndex >= items.length) {
    return null;
  }

  const current = items[currentIndex];
  const isLevelUp = 'type' in current && current.type === 'levelup';
  const isChallenge = 'challengeType' in current; // Challenges haben challengeType property

  // Level-Up Darstellung
  if (isLevelUp) {
    const levelUpItem = current as NotificationItem;
    const levelIconData = getLevelIcon(levelUpItem.newLevel || 1);
    
    return (
      <Modal 
        show={show} 
        onHide={() => {}}
        centered
        backdrop="static"
        keyboard={false}
        className="achievement-modal"
      >
        <Modal.Body className="text-center achievement-modal-body">
          {/* Confetti Animation */}
          <div className="achievement-confetti">
            {[...Array(30)].map((_, i) => (
              <div 
                key={i} 
                className="confetti-piece"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 0.5}s`,
                  backgroundColor: '#FF8700'
                }}
              />
            ))}
          </div>

          {/* Trophy Animation */}
          <div className="achievement-trophy-container mb-4">
            <div className="achievement-glow" style={{ background: `radial-gradient(circle, ${levelIconData.color}40 0%, transparent 70%)` }}></div>
            <div className="achievement-trophy" style={{ fontSize: '6rem' }}>
              {levelIconData.icon}
            </div>
          </div>

          {/* Titel */}
          <h2 className="achievement-title mb-3" style={{ color: 'var(--typo3-orange)' }}>
            Level Up!
          </h2>

          {/* Level Info */}
          <div 
            className="mb-3"
            style={{ 
              fontSize: '5rem'
            }}
          >
            {levelIconData.icon}
          </div>
          
          <h3 className="achievement-name mb-2">
            Level {levelUpItem.newLevel}
          </h3>

          {/* Beschreibung */}
          <p className="achievement-description mb-4">
            {getLevelTitle(levelUpItem.newLevel || 1)}
          </p>

          {/* Level Badge */}
          <div className="mb-3">
            <Badge 
              className="achievement-category-badge"
              style={{ 
                backgroundColor: levelIconData.color,
                color: 'white',
                fontSize: '0.9rem',
                padding: '0.5rem 1rem'
              }}
            >
              LEVEL ERREICHT
            </Badge>
          </div>

          {/* Progress Indicator */}
          {items.length > 1 && (
            <div className="achievement-progress mb-4">
              {items.map((_, index) => {
                const item = items[index];
                const isLevelUpDot = 'type' in item && item.type === 'levelup';
                const dotColor = isLevelUpDot ? levelIconData.color : 'var(--typo3-orange)';
                
                return (
                  <div
                    key={index}
                    className={`achievement-progress-dot ${index === currentIndex ? 'active' : index < currentIndex ? 'completed' : ''}`}
                    style={{
                      backgroundColor: index <= currentIndex ? dotColor : '#ddd'
                    }}
                  />
                );
              })}
            </div>
          )}

          {/* Button */}
          <Button
            variant="warning"
            size="lg"
            onClick={handleNext}
            className="achievement-confirm-btn"
            style={{
              backgroundColor: levelIconData.color,
              borderColor: levelIconData.color,
              color: 'white',
              fontWeight: 'bold',
              minWidth: '200px'
            }}
          >
            {currentIndex < items.length - 1 ? '▶ Weiter' : '✓ Schließen'}
          </Button>

          {/* Counter */}
          {items.length > 1 && (
            <div className="achievement-counter mt-3">
              <small className="text-muted">
                Benachrichtigung {currentIndex + 1} von {items.length}
              </small>
            </div>
          )}
        </Modal.Body>
      </Modal>
    );
  }

  // Challenge Darstellung
  if (isChallenge) {
    const challenge = current as Challenge;
    
    return (
      <Modal 
        show={show} 
        onHide={() => {}}
        centered
        backdrop="static"
        keyboard={false}
        className="achievement-modal"
      >
        <Modal.Body className="text-center achievement-modal-body">
          {/* Confetti Animation */}
          <div className="achievement-confetti">
            {[...Array(30)].map((_, i) => (
              <div 
                key={i} 
                className="confetti-piece"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 0.5}s`,
                  backgroundColor: '#FF8700'
                }}
              />
            ))}
          </div>

          {/* Trophy Animation */}
          <div className="achievement-trophy-container mb-4">
            <div className="achievement-glow" style={{ background: 'radial-gradient(circle, #FF870040 0%, transparent 70%)' }}></div>
            <div className="achievement-trophy" style={{ fontSize: '6rem' }}>
              💪
            </div>
          </div>

          {/* Titel */}
          <h2 className="achievement-title mb-3" style={{ color: 'var(--typo3-orange)' }}>
            Challenge abgeschlossen!
          </h2>

          {/* Icon & Name */}
          <div 
            className="achievement-icon mb-3"
            style={{ color: 'var(--typo3-orange)' }}
          >
            {challenge.icon}
          </div>
          
          <h3 className="achievement-name mb-2">
            {challenge.name}
          </h3>

          {/* Beschreibung */}
          <p className="achievement-description mb-4">
            {challenge.description}
          </p>

          {/* Rewards */}
          <div className="mb-3 d-flex gap-2 justify-content-center flex-wrap">
            <Badge 
              className="achievement-category-badge"
              style={{ 
                backgroundColor: 'var(--typo3-orange)',
                color: 'white',
                fontSize: '0.9rem',
                padding: '0.5rem 1rem'
              }}
            >
              +{challenge.rewards.xp} XP
            </Badge>
            {challenge.rewards.title && (
              <Badge 
                className="achievement-category-badge"
                style={{ 
                  backgroundColor: '#FFD700',
                  color: '#333',
                  fontSize: '0.9rem',
                  padding: '0.5rem 1rem'
                }}
              >
                „{challenge.rewards.title}“
              </Badge>
            )}
          </div>

          {/* Challenge Type Badge */}
          <div className="mb-3">
            <Badge 
              bg={challenge.type === 'daily' ? 'primary' : 'success'}
              style={{ 
                fontSize: '0.8rem',
                padding: '0.4rem 0.8rem'
              }}
            >
              {challenge.type === 'daily' ? 'TÄGLICHE CHALLENGE' : 'WÖCHENTLICHE CHALLENGE'}
            </Badge>
          </div>

          {/* Progress Indicator */}
          {items.length > 1 && (
            <div className="achievement-progress mb-4">
              {items.map((_, index) => {
                const item = items[index];
                let dotColor = 'var(--typo3-orange)';
                
                if ('type' in item && item.type === 'levelup') {
                  const levelIcon = getLevelIcon((item as NotificationItem).newLevel || 1);
                  dotColor = levelIcon.color;
                } else if ('category' in item && item.category) {
                  // Achievement - Type Guard
                  const achievement = item as Achievement;
                  const categoryColors: Record<Achievement['category'], string> = {
                    streak: '#FF8700',
                    quantity: '#1E88E5',
                    quality: '#43A047',
                    category: '#8E24AA',
                    speed: '#FF6F00',
                    endurance: '#D84315',
                    comeback: '#6D4C41'
                  };
                  dotColor = categoryColors[achievement.category];
                }
                
                return (
                  <div
                    key={index}
                    className={`achievement-progress-dot ${index === currentIndex ? 'active' : index < currentIndex ? 'completed' : ''}`}
                    style={{
                      backgroundColor: index <= currentIndex ? dotColor : '#ddd'
                    }}
                  />
                );
              })}
            </div>
          )}

          {/* Button */}
          <Button
            variant="warning"
            size="lg"
            onClick={handleNext}
            className="achievement-confirm-btn"
            style={{
              backgroundColor: 'var(--typo3-orange)',
              borderColor: 'var(--typo3-orange)',
              color: 'white',
              fontWeight: 'bold',
              minWidth: '200px'
            }}
          >
            {currentIndex < items.length - 1 ? '▶ Weiter' : '✓ Schließen'}
          </Button>

          {/* Counter */}
          {items.length > 1 && (
            <div className="achievement-counter mt-3">
              <small className="text-muted">
                Benachrichtigung {currentIndex + 1} von {items.length}
              </small>
            </div>
          )}
        </Modal.Body>
      </Modal>
    );
  }

  // Achievement Darstellung
  const achievement = current as Achievement;
  const categoryColors: Record<Achievement['category'], string> = {
    streak: '#FF8700',
    quantity: '#1E88E5',
    quality: '#43A047',
    category: '#8E24AA',
    speed: '#FF6F00',
    endurance: '#D84315',
    comeback: '#6D4C41'
  };

  return (
    <Modal 
      show={show} 
      onHide={() => {}}
      centered
      backdrop="static"
      keyboard={false}
      className="achievement-modal"
    >
      <Modal.Body className="text-center achievement-modal-body">
        {/* Confetti Animation */}
        <div className="achievement-confetti">
          {[...Array(20)].map((_, i) => (
            <div 
              key={i} 
              className="confetti-piece"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 0.5}s`,
                backgroundColor: categoryColors[achievement.category]
              }}
            />
          ))}
        </div>

        {/* Trophy Animation */}
        <div className="achievement-trophy-container mb-4">
          <div className="achievement-glow"></div>
          <div className="achievement-trophy">
            🏆
          </div>
        </div>

        {/* Titel */}
        <h2 className="achievement-title mb-3">
          Trophäe freigeschaltet!
        </h2>

        {/* Icon & Name */}
        <div 
          className="achievement-icon mb-3"
          style={{ color: categoryColors[achievement.category] }}
        >
          {achievement.icon}
        </div>
        
        <h3 className="achievement-name mb-2">
          {achievement.name}
        </h3>

        {/* Beschreibung */}
        <p className="achievement-description mb-4">
          {achievement.description}
        </p>

        {/* Kategorie Badge */}
        <div className="mb-3">
          <Badge 
            className="achievement-category-badge"
            style={{ 
              backgroundColor: categoryColors[achievement.category],
              color: 'white',
              fontSize: '0.9rem',
              padding: '0.5rem 1rem'
            }}
          >
            {achievement.category.toUpperCase()}
          </Badge>
        </div>

        {/* Progress Indicator */}
        {items.length > 1 && (
          <div className="achievement-progress mb-4">
            {items.map((_, index) => {
              const item = items[index];
              const isLevelUpDot = 'type' in item && item.type === 'levelup';
              let dotColor = 'var(--typo3-orange)';
              
              if (isLevelUpDot) {
                const levelIcon = getLevelIcon((item as NotificationItem).newLevel || 1);
                dotColor = levelIcon.color;
              } else if ('category' in item && item.category) {
                // Achievement - Type Guard
                const itemAchievement = item as Achievement;
                dotColor = categoryColors[itemAchievement.category];
              }
              
              return (
                <div
                  key={index}
                  className={`achievement-progress-dot ${index === currentIndex ? 'active' : index < currentIndex ? 'completed' : ''}`}
                  style={{
                    backgroundColor: index <= currentIndex ? dotColor : '#ddd'
                  }}
                />
              );
            })}
          </div>
        )}

        {/* Button */}
        <Button
          variant="warning"
          size="lg"
          onClick={handleNext}
          className="achievement-confirm-btn"
          style={{
            backgroundColor: categoryColors[achievement.category],
            borderColor: categoryColors[achievement.category],
            color: 'white',
            fontWeight: 'bold',
            minWidth: '200px'
          }}
        >
          {currentIndex < items.length - 1 ? '▶ Weiter' : '✓ Schließen'}
        </Button>

        {/* Counter */}
        {items.length > 1 && (
          <div className="achievement-counter mt-3">
            <small className="text-muted">
              {isLevelUp ? 'Benachrichtigung' : 'Trophäe'} {currentIndex + 1} von {items.length}
            </small>
          </div>
        )}
      </Modal.Body>
    </Modal>
  );
}
