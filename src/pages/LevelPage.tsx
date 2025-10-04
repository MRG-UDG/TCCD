import { Container, Row, Col, Card, ProgressBar, Badge } from 'react-bootstrap';
import { useEffect, useState } from 'react';
import { getUserProgress } from '../utils/achievementLogic';
import { 
  LEVEL_TITLES, 
  XP_REQUIREMENTS,
  MAX_LEVEL,
  getLevelProgress,
  getXPProgressInCurrentLevel,
  getXPRequiredForCurrentLevel
} from '../utils/levelingSystem';
import { getLevelIcon } from '../utils/levelIcons';

export function LevelPage() {
  const [currentLevel, setCurrentLevel] = useState(1);
  const [totalXP, setTotalXP] = useState(0);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const progress = await getUserProgress();
    setCurrentLevel(progress.level);
    setTotalXP(progress.totalXP);
  };

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <h1 className="display-5 mb-3">🎯 Deine Level-Reise</h1>
          <p className="lead text-muted">
            Sammle XP durch Quiz-Sessions und steige in höhere Level auf
          </p>
        </Col>
      </Row>

      {/* Aktueller Level Status */}
      <Row className="mb-4">
        <Col lg={6} className="mb-3 mb-lg-0">
          <Card className="shadow h-100">
            <Card.Body>
              <div className="d-flex align-items-center mb-3">
                <div 
                  className="d-flex align-items-center justify-content-center rounded-circle me-3"
                  style={{
                    width: '70px',
                    height: '70px',
                    backgroundColor: getLevelIcon(currentLevel).bgColor,
                    fontSize: '2.5rem'
                  }}
                >
                  {getLevelIcon(currentLevel).icon}
                </div>
                <div>
                  <h3 className="mb-0">Level {currentLevel}</h3>
                  <div className="text-muted">{LEVEL_TITLES[currentLevel]}</div>
                </div>
              </div>
              
              <div className="mb-2">
                <strong>{totalXP.toLocaleString()} XP gesamt</strong>
              </div>
              
              {currentLevel < MAX_LEVEL && (
                <>
                  <div className="mb-2 d-flex justify-content-between">
                    <small className="text-muted">
                      {getXPProgressInCurrentLevel(totalXP, currentLevel).toLocaleString()} / {' '}
                      {getXPRequiredForCurrentLevel(currentLevel).toLocaleString()} XP
                    </small>
                    <small className="text-muted">
                      {getLevelProgress(totalXP, currentLevel)}%
                    </small>
                  </div>
                  <ProgressBar 
                    now={getLevelProgress(totalXP, currentLevel)} 
                    variant="warning"
                    style={{ height: '12px' }}
                  />
                  <div className="text-center mt-2">
                    <small className="text-muted">
                      Noch {(getXPRequiredForCurrentLevel(currentLevel) - getXPProgressInCurrentLevel(totalXP, currentLevel)).toLocaleString()} XP bis Level {currentLevel + 1}
                    </small>
                  </div>
                </>
              )}
              
              {currentLevel === MAX_LEVEL && (
                <div className="alert alert-success mb-0">
                  <strong>🏆 Maximales Level erreicht!</strong>
                  <br />
                  <small>Du bist ein CMS Master!</small>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>

        {/* XP Verdienst-Regeln */}
        <Col lg={6}>
          <Card className="shadow h-100">
            <Card.Header className="bg-light">
              <h5 className="mb-0">⭐ Wie verdienst du XP?</h5>
            </Card.Header>
            <Card.Body>
              <div className="d-flex flex-column gap-2">
                <div className="d-flex justify-content-between align-items-center">
                  <span>✅ Korrekte Antwort</span>
                  <Badge bg="success">+10 XP</Badge>
                </div>
                <div className="d-flex justify-content-between align-items-center">
                  <span>🔥 Schwere Frage korrekt</span>
                  <Badge bg="warning">+20 XP</Badge>
                </div>
                <div className="d-flex justify-content-between align-items-center">
                  <span>🎯 Quiz bestanden (≥70%)</span>
                  <Badge bg="primary">+50 XP</Badge>
                </div>
                <div className="d-flex justify-content-between align-items-center">
                  <span>💯 Perfektes Quiz (100%)</span>
                  <Badge bg="info">+100 XP</Badge>
                </div>
                <div className="d-flex justify-content-between align-items-center">
                  <span>❌ Falsche Antwort</span>
                  <Badge bg="danger">-5 XP</Badge>
                </div>
              </div>
              <hr />
              <small className="text-muted">
                <strong>Tipp:</strong> Beantworte schwere Fragen richtig und bestehe Quiz mit 100%, um schneller aufzusteigen!
              </small>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Level-Übersicht */}
      <Row>
        <Col>
          <Card className="shadow">
            <Card.Header className="bg-light">
              <h5 className="mb-0">🎓 Alle Level im Überblick</h5>
            </Card.Header>
            <Card.Body className="p-0">
              <div className="list-group list-group-flush">
                {Array.from({ length: MAX_LEVEL }, (_, i) => i + 1).map(level => {
                  const xpRequired = XP_REQUIREMENTS[level];
                  const nextXP = level < MAX_LEVEL ? XP_REQUIREMENTS[level + 1] : null;
                  const isCurrentLevel = level === currentLevel;
                  const isPastLevel = level < currentLevel;
                  
                  return (
                    <div 
                      key={level}
                      className={`list-group-item ${isCurrentLevel ? 'bg-warning bg-opacity-10 border-warning border-2' : ''}`}
                    >
                      <div className="d-flex align-items-center">
                        <div 
                          className={`d-flex align-items-center justify-content-center rounded-circle me-3`}
                          style={{
                            width: '45px',
                            height: '45px',
                            backgroundColor: isPastLevel || isCurrentLevel ? getLevelIcon(level).bgColor : 'var(--bs-secondary-bg)',
                            fontSize: '1.5rem',
                            position: 'relative'
                          }}
                        >
                          {isPastLevel ? (
                            <span style={{ color: '#28a745', fontSize: '1.8rem' }}>✓</span>
                          ) : (
                            getLevelIcon(level).icon
                          )}
                        </div>
                        
                        <div className="flex-grow-1">
                          <div className="d-flex justify-content-between align-items-center">
                            <div>
                              <strong>Level {level}</strong>
                              {' - '}
                              <span className="text-muted">{LEVEL_TITLES[level]}</span>
                              {isCurrentLevel && (
                                <Badge bg="warning" className="ms-2">Aktuell</Badge>
                              )}
                              {isPastLevel && (
                                <Badge bg="success" className="ms-2">Erreicht</Badge>
                              )}
                            </div>
                            <div className="text-end">
                              <strong>{xpRequired.toLocaleString()} XP</strong>
                              {nextXP && (
                                <div className="small text-muted">
                                  ({(nextXP - xpRequired).toLocaleString()} XP zum nächsten Level)
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
