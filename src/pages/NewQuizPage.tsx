import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { QuizConfig } from '../utils/quizLogic';
import { db, QuizSession } from '../db/database';
import { OpenQuizModal } from '../components/OpenQuizModal';
import { CHEAT_MODE_ENABLED } from '../config';

const MAX_OPEN_SESSIONS = 5;

export function NewQuizPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [config, setConfig] = useState<QuizConfig>({
    difficulty: 'mixed',
    numberOfQuestions: 20,
    mode: 'dry-run'
  });
  const [openSessions, setOpenSessions] = useState<QuizSession[]>([]);
  const [showOpenQuizModal, setShowOpenQuizModal] = useState(false);
  const [showLimitError, setShowLimitError] = useState(false);

  useEffect(() => {
    loadOpenSessions();
  }, []);

  // Scroll to top whenever location changes (page is visited)
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  const loadOpenSessions = async () => {
    const sessions = await db.sessions
      .filter(s => !s.completedAt)
      .sortBy('date'); // Älteste zuerst
    setOpenSessions(sessions);
  };

  const handleStartQuiz = (cheatMode = false) => {
    // Prüfe Limit für offene Sessions
    if (openSessions.length >= MAX_OPEN_SESSIONS) {
      setShowLimitError(true);
      return;
    }

    // Config als State an die Quiz-Seite übergeben
    navigate('/quiz/active', { state: { ...config, cheatMode } });
  };

  const handleContinueQuiz = () => {
    if (openSessions.length === 1) {
      // Direkt fortsetzen wenn nur eine Session offen
      navigateToQuiz(openSessions[0]);
    } else {
      // Modal öffnen für Auswahl
      setShowOpenQuizModal(true);
    }
  };

  const navigateToQuiz = async (session: QuizSession) => {
    if (!session.id || !session.questionIds) return;
    
    // Lade die Fragen für diese Session
    const questions = await db.questions
      .where('id')
      .anyOf(session.questionIds)
      .toArray();
    
    // Sortiere in der richtigen Reihenfolge
    const sortedQuestions = session.questionIds
      .map(id => questions.find(q => q.id === id))
      .filter(q => q !== undefined);
    
    // Navigate zur QuizPage mit Session-Daten
    navigate('/quiz/resume', {
      state: {
        sessionId: session.id,
        questions: sortedQuestions,
        currentQuestionIndex: session.currentQuestionIndex || 0,
        selectedAnswersMap: session.selectedAnswersMap || {},
        mode: session.mode,
        difficulty: session.difficulty
      }
    });
  };

  return (
    <Container className="py-4">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          {/* Alert für offene Quiz-Sessions */}
          {openSessions.length > 0 && (
            <Alert variant="info" className="mb-4">
              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <strong>📋 Du hast {openSessions.length} offene Quiz-Session{openSessions.length !== 1 ? 's' : ''}</strong>
                  <br />
                  <small>Setze dein Quiz fort oder starte ein neues</small>
                </div>
                <Button 
                  variant="primary" 
                  size="sm"
                  onClick={handleContinueQuiz}
                  className="ms-3"
                >
                  Fortsetzen
                </Button>
              </div>
            </Alert>
          )}

          {/* Limit Error Alert */}
          {showLimitError && (
            <Alert 
              variant="danger" 
              dismissible 
              onClose={() => setShowLimitError(false)}
              className="mb-4"
            >
              <Alert.Heading>⚠️ Zu viele offene Quiz-Sessions</Alert.Heading>
              <p className="mb-2">
                Du hast bereits {openSessions.length} offene Quiz-Sessions. 
                Das Maximum liegt bei {MAX_OPEN_SESSIONS} gleichzeitigen Sessions.
              </p>
              <p className="mb-0">
                Bitte schließe zuerst ein offenes Quiz ab oder lösche es in den Statistiken, 
                bevor du ein neues startest.
              </p>
            </Alert>
          )}

          <Card className="shadow">
            <Card.Header className="bg-primary text-white" style={{ position: 'relative', overflow: 'visible' }}>
              <h3 className="mb-0">Neues Quiz konfigurieren</h3>
              <div 
                style={{
                  position: 'absolute',
                  right: '15px',
                  top: '-10px',
                  width: '65px',
                  height: '65px',
                  borderRadius: '50%',
                  backgroundColor: 'white',
                  border: '3px solid var(--typo3-orange)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)'
                }}
                title="Dein Ziel: TYPO3 Certified Developer"
              >
                <img 
                  src="/tccd.svg" 
                  alt="TCCD" 
                  style={{ height: '42px', width: 'auto' }}
                />
              </div>
            </Card.Header>
            <Card.Body>
              <Form>
                <Form.Group className="mb-4">
                  <Form.Label className="fw-bold">Quiz-Modus</Form.Label>
                  <div>
                    <Form.Check
                      type="radio"
                      id="mode-dryrun"
                      name="mode"
                      label={
                        <div>
                          <strong>Übungsmodus (Dry-Run)</strong>
                          <br />
                          <small className="text-muted">
                            Direkte Rückmeldung nach jeder Frage mit Erklärung
                          </small>
                        </div>
                      }
                      checked={config.mode === 'dry-run'}
                      onChange={() => setConfig({ ...config, mode: 'dry-run' })}
                      className="mb-2"
                    />
                    <Form.Check
                      type="radio"
                      id="mode-exam"
                      name="mode"
                      label={
                        <div>
                          <strong>Prüfungsmodus</strong>
                          <br />
                          <small className="text-muted">
                            Auswertung erfolgt erst am Ende des Quiz
                          </small>
                        </div>
                      }
                      checked={config.mode === 'exam'}
                      onChange={() => setConfig({ ...config, mode: 'exam' })}
                    />
                  </div>
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label className="fw-bold">Schwierigkeitsgrad</Form.Label>
                  <Form.Select
                    value={config.difficulty}
                    onChange={(e) => setConfig({ 
                      ...config, 
                      difficulty: e.target.value as QuizConfig['difficulty']
                    })}
                  >
                    <option value="easy">Einfach - Grundlagen und Definitionen</option>
                    <option value="medium">Mittel - Anwendungswissen</option>
                    <option value="hard">Schwer - Fortgeschrittene Konzepte</option>
                    <option value="mixed">Gemischt - Alle Schwierigkeitsgrade</option>
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label className="fw-bold">
                    Anzahl der Fragen: {config.numberOfQuestions}
                  </Form.Label>
                  <Form.Range
                    min={5}
                    max={75}
                    step={5}
                    value={config.numberOfQuestions}
                    onChange={(e) => setConfig({ 
                      ...config, 
                      numberOfQuestions: parseInt(e.target.value) 
                    })}
                  />
                  <Form.Text className="text-muted">
                    Die echte TCCD-Prüfung enthält 75 Fragen in 90 Minuten
                  </Form.Text>
                </Form.Group>

                <div className="d-grid gap-2">
                  <Button 
                    variant="primary" 
                    size="lg" 
                    onClick={() => handleStartQuiz(false)}
                    disabled={openSessions.length >= MAX_OPEN_SESSIONS}
                  >
                    Quiz starten
                  </Button>
                  
                  {/* CheatMode Button (nur im Dev-Modus) */}
                  {CHEAT_MODE_ENABLED && (
                    <Button 
                      variant="warning" 
                      size="lg" 
                      onClick={() => handleStartQuiz(true)}
                      disabled={openSessions.length >= MAX_OPEN_SESSIONS}
                    >
                      🎮 CheatMode starten
                    </Button>
                  )}
                  
                  <Button 
                    variant="outline-secondary" 
                    onClick={() => navigate('/')}
                  >
                    Abbrechen
                  </Button>
                </div>

                {openSessions.length >= MAX_OPEN_SESSIONS && (
                  <div className="alert alert-warning mt-3 mb-0">
                    <small>
                      ⚠️ Du hast das Maximum von {MAX_OPEN_SESSIONS} offenen Sessions erreicht.
                    </small>
                  </div>
                )}
              </Form>
            </Card.Body>
          </Card>

          <Card className="mt-3">
            <Card.Body>
              <h6 className="mb-2">💡 Tipps für die Vorbereitung</h6>
              <ul className="small mb-0">
                <li>Beginne mit dem Übungsmodus, um die Fragen kennenzulernen</li>
                <li>Nutze die Erklärungen, um das Verständnis zu vertiefen</li>
                <li>Wechsle zum Prüfungsmodus, wenn du dich sicher fühlst</li>
                <li>Achte auf die Statistiken, um Schwachstellen zu identifizieren</li>
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Modal für Auswahl bei mehreren offenen Sessions */}
      <OpenQuizModal
        show={showOpenQuizModal}
        onHide={() => setShowOpenQuizModal(false)}
        openSessions={openSessions}
        onSelectSession={navigateToQuiz}
      />
    </Container>
  );
}
