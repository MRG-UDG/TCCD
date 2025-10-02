import { Container, Row, Col, Card, Table, Badge, Button } from 'react-bootstrap';
import { useState, useEffect } from 'react';
import { db, QuizSession } from '../db/database';
import { calculateOverallStats } from '../utils/quizLogic';
import { useCountUp } from '../hooks/useCountUp';
import { AnimatedProgressBar } from '../components/AnimatedProgressBar';
import { useNavigate } from 'react-router-dom';

export function StatsPage() {
  const navigate = useNavigate();
  const [overallStats, setOverallStats] = useState<any>(null);
  const [recentSessions, setRecentSessions] = useState<QuizSession[]>([]);
  const [categoryStats, setCategoryStats] = useState<Map<string, { correct: number; total: number }>>(new Map());

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const stats = await calculateOverallStats();
    setOverallStats(stats);

    const sessions = await db.sessions
      .orderBy('date')
      .reverse()
      .limit(10)
      .toArray();
    setRecentSessions(sessions);

    await loadCategoryStats();
  };

  const loadCategoryStats = async () => {
    const questions = await db.questions.toArray();
    const catStats = new Map<string, { correct: number; total: number }>();

    for (const question of questions) {
      if (!question.id) continue;

      const stats = await db.stats.get(question.id);
      if (!stats || stats.timesAsked === 0) continue;

      const current = catStats.get(question.category) || { correct: 0, total: 0 };
      catStats.set(question.category, {
        correct: current.correct + stats.timesCorrect,
        total: current.total + stats.timesAsked
      });
    }

    setCategoryStats(catStats);
  };

  const formatDate = (date: Date) => {
    const d = new Date(date);
    const now = new Date();
    const isCurrentYear = d.getFullYear() === now.getFullYear();
    
    const dateStr = d.toLocaleDateString('de-DE', {
      day: '2-digit',
      month: '2-digit',
      year: isCurrentYear ? undefined : '2-digit'
    });
    
    const timeStr = d.toLocaleTimeString('de-DE', {
      hour: '2-digit',
      minute: '2-digit'
    });
    
    return { dateStr, timeStr };
  };

  const handleDeleteSession = async (sessionId: number | undefined) => {
    if (!sessionId) return;
    
    if (window.confirm('Möchtest du diese offene Quiz-Session wirklich löschen?')) {
      await db.sessions.delete(sessionId);
      await loadStats(); // Reload
    }
  };

  const handleContinueQuiz = async (session: QuizSession) => {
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

  const handleResetStatistics = async () => {
    const confirmed = window.confirm(
      '⚠️ ACHTUNG: Möchtest du wirklich ALLE Statistiken zurücksetzen?\n\n' +
      'Dies löscht:\n' +
      '- Alle Quiz-Sessions (inkl. offene Quiz)\n' +
      '- Alle Fragenstatistiken\n' +
      '- Deinen gesamten Lernfortschritt\n\n' +
      'Die Fragen selbst bleiben erhalten.\n\n' +
      'Diese Aktion kann NICHT rückgängig gemacht werden!'
    );
    
    if (!confirmed) return;
    
    // Zweite Bestätigung
    const doubleConfirmed = window.confirm(
      'Bist du dir WIRKLICH sicher?\n\n' +
      'Alle deine Fortschritte und Statistiken werden unwiderruflich gelöscht!'
    );
    
    if (!doubleConfirmed) return;
    
    try {
      // Lösche alle Sessions
      await db.sessions.clear();
      
      // Lösche alle Statistiken
      await db.stats.clear();
      
      // Reload der Seite nach erfolgreicher Löschung
      window.location.reload();
    } catch (error) {
      console.error('Fehler beim Zurücksetzen der Statistiken:', error);
      alert('Fehler beim Zurücksetzen der Statistiken. Bitte versuche es erneut.');
    }
  };

  // Animierte Counter
  const sessionsCount = useCountUp({ 
    end: overallStats?.totalSessionsCompleted || 0, 
    duration: 1200 
  });
  const questionsCount = useCountUp({ 
    end: overallStats?.totalQuestionsAsked || 0, 
    duration: 1500 
  });
  const successRate = useCountUp({ 
    end: overallStats?.averageSuccessRate || 0, 
    duration: 1800,
    decimals: 1
  });
  const averageScore = useCountUp({ 
    end: overallStats?.averageScore || 0, 
    duration: 1800,
    decimals: 1
  });

  if (!overallStats) {
    return (
      <Container className="py-5">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Lade Statistiken...</span>
          </div>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <h2>📊 Deine Lernstatistiken</h2>
          <p className="text-muted">Verfolge deinen Fortschritt und identifiziere Verbesserungspotenziale</p>
        </Col>
      </Row>

      {overallStats.totalQuestionsAsked === 0 ? (
        <Row>
          <Col>
            <Card>
              <Card.Body className="text-center py-5">
                <h4>Noch keine Daten vorhanden</h4>
                <p className="text-muted">
                  Starte dein erstes Quiz, um Statistiken zu sehen!
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      ) : (
        <>
          {/* Gesamt-Übersicht */}
          <Row className="mb-4 g-3">
            <Col xs={6} md={3}>
              <Card className="text-center h-100">
                <Card.Body>
                  <h3 className="text-primary mb-2">{sessionsCount}</h3>
                  <small className="text-muted">Quiz absolviert</small>
                </Card.Body>
              </Card>
            </Col>
            <Col xs={6} md={3}>
              <Card className="text-center h-100">
                <Card.Body>
                  <h3 className="text-primary mb-2">{questionsCount}</h3>
                  <small className="text-muted">Fragen beantwortet</small>
                </Card.Body>
              </Card>
            </Col>
            <Col xs={6} md={3}>
              <Card className="text-center h-100">
                <Card.Body>
                  <h3 className="text-primary mb-2">{successRate}%</h3>
                  <small className="text-muted">Erfolgsrate</small>
                </Card.Body>
              </Card>
            </Col>
            <Col xs={6} md={3}>
              <Card className="text-center h-100">
                <Card.Body>
                  <h3 className="text-primary mb-2">{averageScore}%</h3>
                  <small className="text-muted">Durchschnitt</small>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Kategorien-Performance */}
          <Row className="mb-4">
            <Col>
              <Card>
                <Card.Header>
                  <h5 className="mb-0">Performance nach Kategorien</h5>
                </Card.Header>
                <Card.Body>
                  {Array.from(categoryStats.entries()).length === 0 ? (
                    <p className="text-muted mb-0">Keine Daten verfügbar</p>
                  ) : (
                    <div>
                      {Array.from(categoryStats.entries())
                        .sort((a, b) => (b[1].correct / b[1].total) - (a[1].correct / a[1].total))
                        .map(([category, stats], index) => {
                          const percentage = (stats.correct / stats.total) * 100;
                          const variant = percentage >= 80 ? 'success' : percentage >= 60 ? 'info' : 'warning';
                          
                          return (
                            <div key={category} className="mb-3">
                              <div className="d-flex justify-content-between mb-1">
                                <span>{category}</span>
                                <span className="text-muted">
                                  {stats.correct} / {stats.total} ({percentage.toFixed(1)}%)
                                </span>
                              </div>
                              <AnimatedProgressBar 
                                percentage={percentage} 
                                variant={variant}
                                duration={1500}
                                delay={index * 100}
                              />
                            </div>
                          );
                        })}
                    </div>
                  )}
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Stärken und Schwächen */}
          <Row className="mb-4 g-3">
            <Col xs={12} md={6}>
              <Card className="h-100">
                <Card.Header className="bg-success text-white">
                  <h5 className="mb-0">💪 Deine Stärken</h5>
                </Card.Header>
                <Card.Body>
                  {overallStats.strongCategories.length === 0 ? (
                    <p className="text-muted mb-0">Noch keine Daten</p>
                  ) : (
                    <ul className="mb-0">
                      {overallStats.strongCategories.map((cat: string) => (
                        <li key={cat}>{cat}</li>
                      ))}
                    </ul>
                  )}
                </Card.Body>
              </Card>
            </Col>
            <Col xs={12} md={6}>
              <Card className="h-100">
                <Card.Header className="bg-warning text-dark">
                  <h5 className="mb-0">📚 Verbesserungspotenzial</h5>
                </Card.Header>
                <Card.Body>
                  {overallStats.weakCategories.length === 0 ? (
                    <p className="text-muted mb-0">Noch keine Daten</p>
                  ) : (
                    <ul className="mb-0">
                      {overallStats.weakCategories.map((cat: string) => (
                        <li key={cat}>{cat}</li>
                      ))}
                    </ul>
                  )}
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Letzte Quiz-Sessions */}
          <Row>
            <Col>
              <Card>
                <Card.Header>
                  <h5 className="mb-0">Letzte Quiz-Sessions</h5>
                </Card.Header>
                <Card.Body>
                  {recentSessions.length === 0 ? (
                    <p className="text-muted mb-0">Keine Sessions gefunden</p>
                  ) : (
                    <>
                      <div className="table-responsive">
                        <Table className="mb-3">
                          <thead>
                            <tr>
                              <th>Datum</th>
                              <th>Modus</th>
                              <th>Level</th>
                              <th>Ergebnis</th>
                              <th>Aktionen</th>
                            </tr>
                          </thead>
                          <tbody>
                            {recentSessions.map((session) => {
                              const percentage = session.completedAt 
                                ? (session.correctAnswers / session.totalQuestions) * 100 
                                : 0;
                              const passed = percentage >= 70;
                              
                              // Hintergrundfarbe basierend auf Status
                              let bgColor = '';
                              if (session.completedAt) {
                                bgColor = passed 
                                  ? 'rgba(25, 135, 84, 0.1)' // Grün (success)
                                  : 'rgba(255, 193, 7, 0.15)'; // Gelb (warning)
                              } else {
                                bgColor = 'transparent'; // Weiß für offene Sessions
                              }
                              
                              return (
                                <tr 
                                  key={session.id} 
                                  style={{ 
                                    backgroundColor: bgColor,
                                    cursor: 'default'
                                  }}
                                >
                                  <td style={{ whiteSpace: 'nowrap', backgroundColor: 'inherit' }}>
                                    <div className="d-md-none">
                                      <div>{formatDate(session.date).dateStr}</div>
                                      <small className="text-muted">{formatDate(session.date).timeStr}</small>
                                    </div>
                                    <span className="d-none d-md-inline">
                                      {formatDate(session.date).dateStr}, {formatDate(session.date).timeStr}
                                    </span>
                                  </td>
                                  <td style={{ backgroundColor: 'inherit' }}>
                                    <Badge bg={session.mode === 'dry-run' ? 'info' : 'primary'} className="text-nowrap">
                                      {session.mode === 'dry-run' ? 'Übung' : 'Prüfung'}
                                    </Badge>
                                  </td>
                                  <td style={{ backgroundColor: 'inherit' }}>
                                    <Badge bg="secondary" className="text-nowrap">
                                      {session.difficulty === 'mixed' ? 'Mix' : 
                                       session.difficulty === 'easy' ? 'Leicht' :
                                       session.difficulty === 'medium' ? 'Mittel' : 'Schwer'}
                                    </Badge>
                                  </td>
                                  <td style={{ backgroundColor: 'inherit' }}>
                                    {session.completedAt ? (
                                      <span className="text-nowrap">
                                        {session.correctAnswers} / {session.totalQuestions}
                                        <br className="d-md-none" />
                                        <span className="text-muted">
                                          ({percentage.toFixed(1)}%)
                                        </span>
                                      </span>
                                    ) : (
                                      <span className="text-muted text-nowrap">
                                        {(session.currentQuestionIndex || 0) + 1} / {session.totalQuestions}
                                      </span>
                                    )}
                                  </td>
                                  <td style={{ backgroundColor: 'inherit' }}>
                                    {!session.completedAt && (
                                      <div className="d-flex gap-1 flex-nowrap">
                                        <Button 
                                          size="sm" 
                                          variant="primary"
                                          onClick={() => handleContinueQuiz(session)}
                                          title="Quiz fortsetzen"
                                        >
                                          ▶️
                                        </Button>
                                        <Button 
                                          size="sm" 
                                          variant="outline-danger"
                                          onClick={() => handleDeleteSession(session.id)}
                                          title="Session löschen"
                                        >
                                          🗑️
                                        </Button>
                                      </div>
                                    )}
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </Table>
                      </div>
                      
                      {/* Legende */}
                      <div className="mt-3 pt-3 border-top">
                        <small className="text-muted d-block mb-2"><strong>Legende:</strong></small>
                        <div className="d-flex flex-wrap gap-3">
                          <div className="d-flex align-items-center gap-2">
                            <div style={{ 
                              width: '20px', 
                              height: '20px', 
                              backgroundColor: 'rgba(25, 135, 84, 0.1)',
                              border: '1px solid rgba(25, 135, 84, 0.3)',
                              borderRadius: '4px' 
                            }}></div>
                            <small className="text-muted">Bestanden (≥70%)</small>
                          </div>
                          <div className="d-flex align-items-center gap-2">
                            <div style={{ 
                              width: '20px', 
                              height: '20px', 
                              backgroundColor: 'rgba(255, 193, 7, 0.15)',
                              border: '1px solid rgba(255, 193, 7, 0.4)',
                              borderRadius: '4px' 
                            }}></div>
                            <small className="text-muted">Nicht bestanden (&lt;70%)</small>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </Card.Body>
              </Card>
            </Col>
          </Row>

          {/* Gefahrenzone */}
          <Row className="mt-5">
            <Col>
              <Card className="border-danger">
                <Card.Header className="bg-danger text-white">
                  <h5 className="mb-0">⚠️ Gefahrenzone</h5>
                </Card.Header>
                <Card.Body>
                  <Row className="align-items-center">
                    <Col md={8}>
                      <h6 className="mb-2">Alle Statistiken zurücksetzen</h6>
                      <p className="text-muted mb-md-0 small">
                        Löscht alle deine Quiz-Sessions, Fragenstatistiken und deinen gesamten Lernfortschritt. 
                        Die Fragen selbst bleiben erhalten. <strong>Diese Aktion kann nicht rückgängig gemacht werden!</strong>
                      </p>
                    </Col>
                    <Col md={4} className="text-md-end mt-3 mt-md-0">
                      <Button 
                        variant="danger" 
                        onClick={handleResetStatistics}
                        className="w-100 w-md-auto"
                      >
                        🗑️ Statistiken zurücksetzen
                      </Button>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </>
      )}
    </Container>
  );
}
