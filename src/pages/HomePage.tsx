import { Container, Row, Col, Card, Button, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { calculateOverallStats, QuizConfig } from '../utils/quizLogic';
import { useCountUp } from '../hooks/useCountUp';
import { db, QuizSession, Achievement } from '../db/database';
import { OpenQuizModal } from '../components/OpenQuizModal';
import { getUnlockedAchievements } from '../utils/achievementLogic';
import { getTodayChallenge, getCurrentWeekChallenge } from '../utils/challengeLogic';
import { StreakCounter } from '../components/StreakCounter';
import { StreakHeatmap } from '../components/StreakHeatmap';
import { AchievementBadge } from '../components/AchievementBadge';
import { LevelDisplay } from '../components/LevelDisplay';
import { Challenge } from '../db/database';
import ChallengeCard from '../components/ChallengeCard';

export function HomePage() {
  const navigate = useNavigate();
  const [stats, setStats] = useState<any>(null);
  const [openSessions, setOpenSessions] = useState<QuizSession[]>([]);
  const [showOpenQuizModal, setShowOpenQuizModal] = useState(false);
  const [recentAchievements, setRecentAchievements] = useState<Achievement[]>([]);
  const [activeChallenges, setActiveChallenges] = useState<Challenge[]>([]);

  useEffect(() => {
    loadStats();
    loadOpenSessions();
    loadRecentAchievements();
    loadActiveChallenges();
  }, []);

  const loadStats = async () => {
    const data = await calculateOverallStats();
    setStats(data);
  };

  const loadOpenSessions = async () => {
    const sessions = await db.sessions
      .filter(s => !s.completedAt)
      .sortBy('date'); // Älteste zuerst
    setOpenSessions(sessions);
  };

  const loadRecentAchievements = async () => {
    const unlocked = await getUnlockedAchievements();
    // Zeige die letzten 3 freigeschalteten Achievements
    const recent = unlocked
      .sort((a, b) => {
        const dateA = a.unlockedAt ? new Date(a.unlockedAt).getTime() : 0;
        const dateB = b.unlockedAt ? new Date(b.unlockedAt).getTime() : 0;
        return dateB - dateA;
      })
      .slice(0, 3);
    setRecentAchievements(recent);
  };
  
  const loadActiveChallenges = async () => {
    const daily = await getTodayChallenge();
    const weekly = await getCurrentWeekChallenge();
    
    // Nur nicht-abgeschlossene Challenges anzeigen
    const active = [daily, weekly].filter(c => !c.completed);
    setActiveChallenges(active);
  };
  
  const startChallengeQuiz = async (challenge: Challenge, cheatMode = false) => {
    // Starte Quiz DIREKT mit Challenge-Parametern
    const config: QuizConfig = {
      mode: 'exam', // Challenges immer im Exam-Mode
      difficulty: challenge.requirements.difficulty || 'mixed',
      numberOfQuestions: challenge.requirements.questionCount,
      categories: challenge.requirements.categories || [],
      challengeId: challenge.id,
      cheatMode // Cheat-Mode übernehmen
    };
    
    // Navigiere direkt zur aktiven Quiz-Seite mit Config
    navigate('/quiz/active', { state: config });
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

  // Animierte Counter nur wenn stats geladen sind
  const sessionsCount = useCountUp({ 
    end: stats?.totalSessionsCompleted || 0, 
    duration: 1200 
  });
  const questionsCount = useCountUp({ 
    end: stats?.totalQuestionsAsked || 0, 
    duration: 1500 
  });
  const successRate = useCountUp({ 
    end: stats?.averageSuccessRate || 0, 
    duration: 1800,
    decimals: 1
  });
  const averageScore = useCountUp({ 
    end: stats?.averageScore || 0, 
    duration: 1800,
    decimals: 1
  });

  return (
    <Container className="py-5">
      <Row className="mb-4">
        <Col>
          <div className="text-center mb-4">
            <div className="d-flex justify-content-center align-items-center gap-3 flex-wrap mb-3">
              <img 
                src="/typo3-1200px-transparent.png" 
                alt="TYPO3 Logo" 
                className="typo3-logo-home"
              />
              <span style={{ fontSize: '2rem', color: 'var(--typo3-mid-grey)' }} className="d-none d-sm-inline">→</span>
              <img 
                src="/tccd.svg" 
                alt="TCCD Certified Developer" 
                style={{ height: '80px', width: 'auto' }}
                title="Dein Ziel: TYPO3 CMS Certified Developer"
              />
            </div>
          </div>
          <div className="d-flex justify-content-center align-items-center gap-3 mb-3">
            <div>
              <h1 className="display-4 text-center mb-2">
                TCCD Quiz Trainer
              </h1>
              <p className="lead text-center text-muted mb-0">
                Dein Weg zur TYPO3 CMS Certified Developer Zertifizierung
              </p>
            </div>
          </div>
          {/* Compact Streak Counter & Level Display */}
          <div className="d-flex justify-content-center gap-3 mt-3 flex-wrap">
            <StreakCounter variant="compact" />
            <LevelDisplay variant="compact" />
          </div>
        </Col>
      </Row>

      {/* Alert für offene Quiz-Sessions */}
      {openSessions.length > 0 && (
        <Row className="mb-4">
          <Col>
            <Alert variant="info" className="d-flex align-items-center justify-content-between">
              <div>
                <strong>📋 Du hast {openSessions.length} offene Quiz-Session{openSessions.length !== 1 ? 's' : ''}</strong>
                <br />
                <small>Setze dein Quiz fort oder starte ein neues</small>
              </div>
              <Button 
                variant="primary" 
                onClick={handleContinueQuiz}
                className="ms-3"
              >
                Quiz fortsetzen
              </Button>
            </Alert>
          </Col>
        </Row>
      )}

      {/* Streak Heatmap + Stats Grid (nur wenn Statistiken vorhanden) */}
      {stats && stats.totalQuestionsAsked > 0 && (
        <Row className="mb-4 g-3">
          {/* Heatmap links */}
          <Col xs={12} lg={6}>
            <StreakHeatmap />
          </Col>
          
          {/* Stats rechts als 2x2 Grid */}
          <Col xs={12} lg={6}>
            <div className="d-flex flex-column gap-3 h-100">
              <div className="d-flex gap-3 flex-fill">
                <Card className="text-center flex-fill">
                  <Card.Body className="d-flex flex-column justify-content-center">
                    <h3 className="text-primary mb-2">{sessionsCount}</h3>
                    <small style={{ opacity: 0.7 }}>Abgeschlossene Quiz</small>
                  </Card.Body>
                </Card>
                <Card className="text-center flex-fill">
                  <Card.Body className="d-flex flex-column justify-content-center">
                    <h3 className="text-primary mb-2">{questionsCount}</h3>
                    <small style={{ opacity: 0.7 }}>Beantwortete Fragen</small>
                  </Card.Body>
                </Card>
              </div>
              <div className="d-flex gap-3 flex-fill">
                <Card className="text-center flex-fill">
                  <Card.Body className="d-flex flex-column justify-content-center">
                    <h3 className="text-primary mb-2">{successRate}%</h3>
                    <small style={{ opacity: 0.7 }}>Erfolgsrate</small>
                  </Card.Body>
                </Card>
                <Card className="text-center flex-fill">
                  <Card.Body className="d-flex flex-column justify-content-center">
                    <h3 className="text-primary mb-2">{averageScore}%</h3>
                    <small style={{ opacity: 0.7 }}>Durchschnitt</small>
                  </Card.Body>
                </Card>
              </div>
            </div>
          </Col>
        </Row>
      )}

      {/* Active Challenges */}
      {activeChallenges.length > 0 && (
        <Row className="mb-4">
          <Col>
            <Card className="border-primary">
              <Card.Header className="bg-primary text-white d-flex justify-content-between align-items-center">
                <h5 className="mb-0">💪 Aktive Challenges</h5>
                <Button 
                  variant="light" 
                  size="sm"
                  onClick={() => navigate('/challenges')}
                  className="text-decoration-none"
                >
                  Alle anzeigen →
                </Button>
              </Card.Header>
              <Card.Body>
                <Row className="g-3">
                  {activeChallenges.map(challenge => (
                    <Col key={challenge.id} xs={12} md={6}>
                      <ChallengeCard
                        challenge={challenge}
                        onStart={(cheatMode) => startChallengeQuiz(challenge, cheatMode)}
                      />
                    </Col>
                  ))}
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}

      {/* Recent Achievements */}
      {recentAchievements.length > 0 && (
        <Row className="mb-4">
          <Col>
            <Card>
              <Card.Header className="d-flex justify-content-between align-items-center">
                <h5 className="mb-0">🏆 Kürzlich freigeschaltet</h5>
                <Button 
                  variant="link" 
                  size="sm"
                  onClick={() => navigate('/trophies')}
                  className="text-decoration-none"
                >
                  Alle anzeigen →
                </Button>
              </Card.Header>
              <Card.Body>
                <Row className="g-3">
                  {recentAchievements.map(achievement => (
                    <Col key={achievement.id} xs={12} sm={6} md={4}>
                      <div onClick={() => navigate('/trophies')} style={{ cursor: 'pointer' }}>
                        <AchievementBadge achievement={achievement} size="medium" />
                      </div>
                    </Col>
                  ))}
                </Row>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      )}

      <Row className="g-4">
        <Col md={6}>
          <Card className="h-100 shadow-sm">
            <Card.Body className="d-flex flex-column">
              <Card.Title className="h4 mb-3">
                🎯 Neues Quiz starten
              </Card.Title>
              <Card.Text className="flex-grow-1">
                Erstelle ein individuelles Quiz mit deiner gewünschten Schwierigkeit
                und Anzahl an Fragen. Wähle zwischen Übungsmodus und Prüfungsmodus.
              </Card.Text>
              <div className="d-grid gap-2">
                <Button 
                  variant="primary" 
                  size="lg" 
                  onClick={() => navigate('/quiz/new')}
                >
                  Quiz konfigurieren
                </Button>
                {openSessions.length > 0 && (
                  <Button 
                    variant="outline-primary" 
                    onClick={handleContinueQuiz}
                  >
                    ▶️ Quiz fortsetzen
                  </Button>
                )}
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="h-100 shadow-sm">
            <Card.Body>
              <Card.Title className="h4 mb-3">
                📊 Statistiken ansehen
              </Card.Title>
              <Card.Text>
                Verfolge deinen Lernfortschritt, sieh dir deine stärksten und
                schwächsten Bereiche an und analysiere deine bisherigen Quiz-Ergebnisse.
              </Card.Text>
              <Button variant="info" size="lg" className="w-100" onClick={() => navigate('/stats')}>
                Statistiken öffnen
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row className="mt-5">
        <Col>
          <Card>
            <Card.Body>
              <h5 className="mb-3">ℹ️ Über diesen Trainer</h5>
              <p>
                Dieser Quiz-Trainer basiert auf dem offiziellen TCCD Study Guide
                (3. Edition) und enthält Fragen aus allen relevanten Bereichen:
              </p>
              <Row>
                <Col md={6}>
                  <ul>
                    <li>Programming Basics</li>
                    <li>Version Control & Package Management</li>
                    <li>General TYPO3 Knowledge</li>
                    <li>TYPO3 Core Architecture</li>
                  </ul>
                </Col>
                <Col md={6}>
                  <ul>
                    <li>Building TYPO3 Extensions</li>
                    <li>Templating and Outputs (Fluid)</li>
                    <li>Extension Software Architecture</li>
                    <li>Security & Performance</li>
                  </ul>
                </Col>
              </Row>
              <div className="alert alert-info mt-3">
                <strong>Zwei Modi verfügbar:</strong>
                <ul className="mb-0">
                  <li><strong>Übungsmodus (Dry-Run):</strong> Direkte Rückmeldung nach jeder Frage mit Erklärung</li>
                  <li><strong>Prüfungsmodus:</strong> Auswertung erfolgt erst am Ende des Quiz</li>
                </ul>
              </div>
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
