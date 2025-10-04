import React from 'react';
import { Challenge } from '../db/database';
import { AnimatedProgressBar } from './AnimatedProgressBar';
import { CHEAT_MODE_ENABLED } from '../config';

interface ChallengeCardProps {
  challenge: Challenge;
  onStart?: (cheatMode?: boolean) => void;
}

const ChallengeCard: React.FC<ChallengeCardProps> = ({ challenge, onStart }) => {
  const isExpired = new Date() > challenge.endDate;
  const isCompleted = challenge.completed;
  
  // Zeit bis zum Ablauf berechnen
  const getTimeRemaining = () => {
    if (isCompleted || isExpired) return null;
    
    const now = new Date();
    const diff = challenge.endDate.getTime() - now.getTime();
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours > 24) {
      const days = Math.floor(hours / 24);
      return `${days} Tag${days > 1 ? 'e' : ''} übrig`;
    }
    
    if (hours > 0) {
      return `${hours}h ${minutes}m übrig`;
    }
    
    return `${minutes}m übrig`;
  };
  
  // Badge-Farbe basierend auf Challenge-Typ
  const getBadgeColor = () => {
    if (challenge.type === 'daily') {
      return 'bg-primary';
    }
    return 'bg-success';
  };
  
  // Anforderungen formatieren
  const formatRequirements = () => {
    const req = challenge.requirements;
    const parts: string[] = [];
    
    parts.push(`${req.questionCount} Fragen`);
    
    if (req.timeLimit) {
      const minutes = Math.floor(req.timeLimit / 60);
      const seconds = req.timeLimit % 60;
      parts.push(`⏱️ ${minutes}:${String(seconds).padStart(2, '0')} min`);
    }
    
    if (req.perfectRequired) {
      parts.push('💯 Perfekt');
    } else if (req.minAccuracy) {
      parts.push(`🎯 ${req.minAccuracy}%+`);
    }
    
    if (req.categories && req.categories.length > 0) {
      parts.push(`📚 ${req.categories[0]}`);
    }
    
    return parts.join(' • ');
  };
  
  return (
    <div className={`card h-100 ${isCompleted ? 'border-success' : isExpired ? 'border-secondary opacity-75' : ''}`}>
      <div className="card-body d-flex flex-column">
        {/* Header mit Badge */}
        <div className="d-flex justify-content-between align-items-start mb-2">
          <div className="d-flex align-items-center gap-2">
            <span style={{ fontSize: '2rem' }}>{challenge.icon}</span>
            <div>
              <h5 className="card-title mb-0">{challenge.name}</h5>
              <span className={`badge ${getBadgeColor()}`}>
                {challenge.type === 'daily' ? 'Täglich' : 'Wöchentlich'}
              </span>
            </div>
          </div>
          
          {isCompleted && (
            <span className="badge bg-success fs-5">✓</span>
          )}
        </div>
        
        {/* Beschreibung */}
        <p className="card-text text-muted mb-3">
          {challenge.description}
        </p>
        
        {/* Anforderungen */}
        <div className="mb-3">
          <small className="text-muted d-block mb-1">Anforderungen:</small>
          <div className="d-flex flex-wrap gap-2 small">
            {formatRequirements()}
          </div>
        </div>
        
        {/* Progress Bar (nur wenn nicht abgeschlossen und nicht abgelaufen) */}
        {!isCompleted && !isExpired && challenge.progress !== undefined && challenge.progress > 0 && (
          <div className="mb-3">
            <div className="d-flex justify-content-between align-items-center mb-1">
              <small className="text-muted">Fortschritt</small>
              <small className="text-muted">{challenge.progress}%</small>
            </div>
            <AnimatedProgressBar 
              percentage={challenge.progress}
              variant="warning"
            />
          </div>
        )}
        
        {/* Footer */}
        <div className="mt-auto">
          {/* Belohnung */}
          <div className="d-flex justify-content-between align-items-center mb-2">
            <span className="text-muted small">Belohnung:</span>
            <span className="badge bg-warning text-dark">
              +{challenge.rewards.xp} XP
              {challenge.rewards.title && ` • "${challenge.rewards.title}"`}
            </span>
          </div>
          
          {/* Zeit oder Status */}
          {isCompleted ? (
            <div className="alert alert-success py-2 mb-0">
              <i className="bi bi-check-circle me-2"></i>
              Abgeschlossen am {new Date(challenge.completedAt!).toLocaleDateString('de-DE')}
            </div>
          ) : isExpired ? (
            <div className="alert alert-secondary py-2 mb-0">
              <i className="bi bi-clock-history me-2"></i>
              Abgelaufen
            </div>
          ) : (
            <>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span className="text-danger small">
                  <i className="bi bi-hourglass-split me-1"></i>
                  {getTimeRemaining()}
                </span>
              </div>
              
              {onStart && (
                <>
                  <button 
                    className="btn btn-primary w-100"
                    onClick={() => onStart(false)}
                  >
                    Challenge starten
                  </button>
                  
                  {/* CheatMode Button (nur im Dev-Modus) */}
                  {CHEAT_MODE_ENABLED && (
                    <button 
                      className="btn btn-warning w-100 mt-2"
                      onClick={() => onStart(true)}
                    >
                      🎮 CheatMode starten
                    </button>
                  )}
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChallengeCard;
