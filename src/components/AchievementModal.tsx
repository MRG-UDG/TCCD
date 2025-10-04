import { Modal, Button, Badge } from 'react-bootstrap';
import { useState, useEffect } from 'react';
import { Achievement } from '../db/database';
import { getAchievementById } from '../utils/achievementLogic';
import './AchievementModal.css';

interface AchievementModalProps {
  achievementIds: string[];
  onClose: () => void;
}

export function AchievementModal({ achievementIds, onClose }: AchievementModalProps) {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (achievementIds.length > 0) {
      loadAchievements();
    }
  }, [achievementIds]);

  useEffect(() => {
    if (achievements.length > 0) {
      setShow(true);
      playFanfareSound();
    }
  }, [achievements]);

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

  const playFanfareSound = () => {
    // Versuche erst eine Audio-Datei zu laden
    const audio = new Audio('/sounds/fanfare.mp3');
    audio.volume = 0.5;
    
    audio.play().catch(() => {
      // Fallback: Synthetischer Sound mit Web Audio API
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      // Ta-da! Fanfare (C-E-G-C Akkord)
      const notes = [
        { freq: 523.25, time: 0, duration: 0.15 },      // C5
        { freq: 659.25, time: 0.15, duration: 0.15 },   // E5
        { freq: 783.99, time: 0.3, duration: 0.15 },    // G5
        { freq: 1046.50, time: 0.45, duration: 0.4 }    // C6
      ];
      
      notes.forEach(note => {
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = note.freq;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0, audioContext.currentTime + note.time);
        gainNode.gain.linearRampToValueAtTime(0.3, audioContext.currentTime + note.time + 0.01);
        gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + note.time + note.duration);
        
        oscillator.start(audioContext.currentTime + note.time);
        oscillator.stop(audioContext.currentTime + note.time + note.duration);
      });
    });
  };

  const handleNext = () => {
    if (currentIndex < achievements.length - 1) {
      setCurrentIndex(currentIndex + 1);
      playFanfareSound();
    } else {
      setShow(false);
      setTimeout(() => {
        onClose();
      }, 300);
    }
  };

  if (achievements.length === 0 || currentIndex >= achievements.length) {
    return null;
  }

  const current = achievements[currentIndex];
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
      onHide={() => {}} // Kein Schließen durch Backdrop-Click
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
                backgroundColor: categoryColors[current.category]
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
          style={{ color: categoryColors[current.category] }}
        >
          {current.icon}
        </div>
        
        <h3 className="achievement-name mb-2">
          {current.name}
        </h3>

        {/* Beschreibung */}
        <p className="achievement-description mb-4">
          {current.description}
        </p>

        {/* Kategorie Badge */}
        <div className="mb-3">
          <Badge 
            className="achievement-category-badge"
            style={{ 
            backgroundColor: categoryColors[current.category],
            color: 'white',
            fontSize: '0.9rem',
            padding: '0.5rem 1rem'
          }}
        >
        {current.category.toUpperCase()}
        </Badge>
        </div>

        {/* Progress Indicator */}
        {achievements.length > 1 && (
          <div className="achievement-progress mb-4">
            {achievements.map((_, index) => (
              <div
                key={index}
                className={`achievement-progress-dot ${index === currentIndex ? 'active' : index < currentIndex ? 'completed' : ''}`}
                style={{
                  backgroundColor: index <= currentIndex ? categoryColors[current.category] : '#ddd'
                }}
              />
            ))}
          </div>
        )}

        {/* Button */}
        <Button
          variant="warning"
          size="lg"
          onClick={handleNext}
          className="achievement-confirm-btn"
          style={{
            backgroundColor: categoryColors[current.category],
            borderColor: categoryColors[current.category],
            color: 'white',
            fontWeight: 'bold',
            minWidth: '200px'
          }}
        >
          {currentIndex < achievements.length - 1 ? '▶ Weiter' : '✓ Schließen'}
        </Button>

        {/* Counter */}
        {achievements.length > 1 && (
          <div className="achievement-counter mt-3">
            <small className="text-muted">
              Trophäe {currentIndex + 1} von {achievements.length}
            </small>
          </div>
        )}
      </Modal.Body>
    </Modal>
  );
}
