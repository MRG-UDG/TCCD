import { useEffect, useState } from 'react';
import { Card, ProgressBar } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { getUserProgress } from '../utils/achievementLogic';
import { 
  getLevelTitle, 
  getXPProgressInCurrentLevel,
  getXPRequiredForCurrentLevel,
  MAX_LEVEL
} from '../utils/levelingSystem';
import { getLevelIcon } from '../utils/levelIcons';
import { useProgressBar } from '../hooks/useProgressBar';

interface LevelDisplayProps {
  variant?: 'full' | 'compact';
  showTitle?: boolean;
}

export function LevelDisplay({ variant = 'full', showTitle = true }: LevelDisplayProps) {
  const navigate = useNavigate();
  const [level, setLevel] = useState(1);
  const [totalXP, setTotalXP] = useState(0);
  const [levelTitle, setLevelTitle] = useState('Junior Developer');
  const [xpInLevel, setXpInLevel] = useState(0);
  const [xpNeeded, setXpNeeded] = useState(100);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    loadLevelData();
  }, []);

  const loadLevelData = async () => {
    const userProgress = await getUserProgress();
    const currentLevel = userProgress.level;
    const currentXP = userProgress.totalXP;
    
    setLevel(currentLevel);
    setTotalXP(currentXP);
    setLevelTitle(getLevelTitle(currentLevel));
    
    if (currentLevel < MAX_LEVEL) {
      const xpProgress = getXPProgressInCurrentLevel(currentXP, currentLevel);
      const xpRequired = getXPRequiredForCurrentLevel(currentLevel);
      const percentage = (xpProgress / xpRequired) * 100;
      
      setXpInLevel(xpProgress);
      setXpNeeded(xpRequired);
      setProgress(percentage);
    } else {
      // Max Level erreicht
      setProgress(100);
    }
  };

  const animatedProgress = useProgressBar({ 
    end: progress, 
    duration: 1500 
  });

  if (variant === 'compact') {
    const levelIconData = getLevelIcon(level);
    
    return (
      <div 
        className="d-flex align-items-center gap-2 px-3 py-2 rounded bg-body-secondary border"
        style={{ 
          cursor: 'pointer',
          borderWidth: '1px',
          borderColor: 'var(--bs-border-color)',
          borderStyle: 'solid',
          transition: 'transform 0.2s, box-shadow 0.2s'
        }}
        onClick={() => navigate('/level')}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = 'none';
        }}
        title="Zur Level-Übersicht"
      >
        <div 
          style={{ 
            fontSize: '1.5rem',
            width: '32px',
            height: '32px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '50%',
            backgroundColor: levelIconData.bgColor
          }}
        >
          {levelIconData.icon}
        </div>
        <div>
          <div style={{ fontSize: '1.25rem', fontWeight: 'bold', lineHeight: 1 }}>
            {level}
          </div>
          <small style={{ fontSize: '0.7rem', opacity: 0.7 }}>
            Level
          </small>
        </div>
      </div>
    );
  }

  return (
    <Card className="shadow-sm">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-start mb-3">
          <div>
            {showTitle && <h5 className="mb-1">Level {level}</h5>}
            <div className="text-muted">{levelTitle}</div>
          </div>
          <div 
            className="d-flex align-items-center justify-content-center rounded-circle"
            style={{
              width: '50px',
              height: '50px',
              background: 'linear-gradient(135deg, var(--typo3-orange) 0%, var(--typo3-light-orange) 100%)',
              color: 'white',
              fontSize: '1.5rem',
              fontWeight: 'bold'
            }}
          >
            {level}
          </div>
        </div>

        {level < MAX_LEVEL ? (
          <>
            <div className="mb-2 d-flex justify-content-between align-items-center">
              <small className="text-muted">
                {xpInLevel.toLocaleString()} / {xpNeeded.toLocaleString()} XP
              </small>
              <small className="text-muted">
                {Math.round(progress)}%
              </small>
            </div>
            <ProgressBar 
              now={animatedProgress} 
              variant="warning"
              style={{ height: '8px' }}
            />
            <div className="text-center mt-2">
              <small className="text-muted">
                Noch {(xpNeeded - xpInLevel).toLocaleString()} XP bis Level {level + 1}
              </small>
            </div>
          </>
        ) : (
          <div className="text-center">
            <div className="alert alert-success mb-0">
              <strong>🏆 Maximales Level erreicht!</strong>
              <br />
              <small>Du bist ein CMS Master mit {totalXP.toLocaleString()} XP</small>
            </div>
          </div>
        )}
      </Card.Body>
    </Card>
  );
}
