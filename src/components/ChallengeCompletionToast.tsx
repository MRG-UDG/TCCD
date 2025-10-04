import React, { useEffect, useState } from 'react';
import { Challenge } from '../db/database';

interface ChallengeCompletionToastProps {
  challenge: Challenge;
  onClose: () => void;
}

const ChallengeCompletionToast: React.FC<ChallengeCompletionToastProps> = ({ challenge, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Fade in
    setTimeout(() => setIsVisible(true), 10);

    // Auto-close nach 5 Sekunden
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onClose, 300);
    }, 5000);

    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      className={`toast-container position-fixed top-0 start-50 translate-middle-x p-3`}
      style={{ zIndex: 9999 }}
    >
      <div
        className={`toast show ${isVisible ? 'opacity-100' : 'opacity-0'}`}
        role="alert"
        style={{
          transition: 'opacity 0.3s ease-in-out',
          minWidth: '320px',
          maxWidth: '90vw',
          background: 'linear-gradient(135deg, #FF8700 0%, #FF6200 100%)',
          border: 'none',
          boxShadow: '0 8px 32px rgba(255, 135, 0, 0.4)'
        }}
      >
        <div className="toast-header bg-transparent border-0 text-white">
          <span style={{ fontSize: '1.5rem' }} className="me-2">
            {challenge.icon}
          </span>
          <strong className="me-auto">Challenge abgeschlossen! 🎉</strong>
          <button
            type="button"
            className="btn-close btn-close-white"
            onClick={() => {
              setIsVisible(false);
              setTimeout(onClose, 300);
            }}
          ></button>
        </div>
        <div className="toast-body text-white">
          <div className="mb-2">
            <strong>{challenge.name}</strong>
          </div>
          <div className="d-flex justify-content-between align-items-center">
            <span className="small">{challenge.description}</span>
          </div>
          <div className="mt-2 pt-2 border-top border-white border-opacity-25">
            <div className="d-flex justify-content-between align-items-center">
              <span className="badge bg-white bg-opacity-25">
                +{challenge.rewards.xp} XP
              </span>
              {challenge.rewards.title && (
                <span className="badge bg-white text-dark">
                  "{challenge.rewards.title}"
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChallengeCompletionToast;
