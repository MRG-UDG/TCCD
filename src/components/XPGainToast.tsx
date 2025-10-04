import { Toast, ToastContainer } from 'react-bootstrap';
import { useEffect } from 'react';
import { XPBreakdown, formatXPBreakdown } from '../utils/levelingSystem';
import { playLevelUpSound } from '../utils/soundEffects';

interface XPGainToastProps {
  show: boolean;
  onClose: () => void;
  xpGained: number;
  breakdown: XPBreakdown;
  leveledUp?: boolean;
  newLevel?: number;
}

export function XPGainToast({ 
  show, 
  onClose, 
  xpGained, 
  breakdown,
  leveledUp = false,
  newLevel
}: XPGainToastProps) {
  const messages = formatXPBreakdown(breakdown);

  // Spiele Sound bei Level-Up
  useEffect(() => {
    if (show && leveledUp) {
      playLevelUpSound();
    }
  }, [show, leveledUp]);

  return (
    <ToastContainer 
      position="top-end" 
      className="p-3"
      style={{ zIndex: 9999 }}
    >
      <Toast 
        show={show} 
        onClose={onClose} 
        delay={leveledUp ? undefined : 5000}
        autohide={!leveledUp}
        bg={leveledUp ? 'warning' : 'success'}
        style={leveledUp ? {
          boxShadow: '0 0 20px rgba(255, 135, 0, 0.6), 0 0 40px rgba(255, 135, 0, 0.4)',
          border: '2px solid var(--typo3-orange)',
          animation: 'pulse 2s ease-in-out infinite'
        } : undefined}
      >
        <Toast.Header closeButton={true}>
          <strong className="me-auto">
            {leveledUp ? '🎉 Level Up!' : '⭐ XP Gewonnen'}
          </strong>
          {leveledUp && (
            <small className="text-muted ms-2">
              Klicken zum Schließen
            </small>
          )}
        </Toast.Header>
        <Toast.Body className="text-white">
          {leveledUp && newLevel && (
            <div className="mb-2 p-2 rounded" style={{ background: 'rgba(0,0,0,0.2)' }}>
              <div className="text-center">
                <div style={{ fontSize: '3rem', lineHeight: '1' }}>🎆</div>
                <strong style={{ fontSize: '1.4rem' }}>Level {newLevel} erreicht!</strong>
                <div className="mt-1">
                  <small style={{ opacity: 0.9 }}>
                    🎯 Du bist jetzt auf dem nächsten Level!
                  </small>
                </div>
              </div>
            </div>
          )}
          
          <div className="mb-2">
            <strong style={{ fontSize: '1.3rem' }}>
              +{xpGained} XP
            </strong>
          </div>
          
          <div style={{ fontSize: '0.85rem', opacity: 0.9 }}>
            {messages.map((msg, idx) => (
              <div key={idx} className="mb-1">
                {msg}
              </div>
            ))}
          </div>
        </Toast.Body>
      </Toast>
    </ToastContainer>
  );
}
