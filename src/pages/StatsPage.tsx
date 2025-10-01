import { Container, Row, Col, Card, Table, Badge, ProgressBar } from 'react-bootstrap';
import { useState, useEffect } from 'react';
import { db, QuizSession } from '../db/database';
import { calculateOverallStats } from '../utils/quizLogic';

export function StatsPage() {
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
    return new Date(date).toLocaleDateString('de-DE', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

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
          <Row className="mb-4">
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <h3 className="text-primary">{overallStats.totalSessionsCompleted}</h3>
                  <small className="text-muted">Quiz absolviert</small>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <h3 className="text-primary">{overallStats.totalQuestionsAsked}</h3>
                  <small className="text-muted">Fragen beantwortet</small>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <h3 className="text-primary">{overallStats.averageSuccessRate.toFixed(1)}%</h3>
                  <small className="text-muted">Erfolgsrate</small>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3}>
              <Card className="text-center">
                <Card.Body>
                  <h3 className="text-primary">{overallStats.averageScore.toFixed(1)}%</h3>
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
                        .map(([category, stats]) => {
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
                              <ProgressBar now={percentage} variant={variant} />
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
          <Row className="mb-4">
            <Col md={6}>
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
            <Col md={6}>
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
                    <Table responsive hover>
                      <thead>
                        <tr>
                          <th>Datum</th>
                          <th>Modus</th>
                          <th>Schwierigkeit</th>
                          <th>Ergebnis</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {recentSessions.map((session) => {
                          const percentage = session.completedAt 
                            ? (session.correctAnswers / session.totalQuestions) * 100 
                            : 0;
                          const passed = percentage >= 70;
                          
                          return (
                            <tr key={session.id}>
                              <td>{formatDate(session.date)}</td>
                              <td>
                                <Badge bg={session.mode === 'dry-run' ? 'info' : 'primary'}>
                                  {session.mode === 'dry-run' ? 'Übung' : 'Prüfung'}
                                </Badge>
                              </td>
                              <td>
                                <Badge bg="secondary">
                                  {session.difficulty === 'mixed' ? 'Gemischt' : 
                                   session.difficulty === 'easy' ? 'Einfach' :
                                   session.difficulty === 'medium' ? 'Mittel' : 'Schwer'}
                                </Badge>
                              </td>
                              <td>
                                {session.completedAt ? (
                                  <span>
                                    {session.correctAnswers} / {session.totalQuestions}
                                    <span className="text-muted ms-2">
                                      ({percentage.toFixed(1)}%)
                                    </span>
                                  </span>
                                ) : (
                                  <span className="text-muted">Nicht abgeschlossen</span>
                                )}
                              </td>
                              <td>
                                {session.completedAt ? (
                                  <Badge bg={passed ? 'success' : 'warning'}>
                                    {passed ? 'Bestanden' : 'Nicht bestanden'}
                                  </Badge>
                                ) : (
                                  <Badge bg="secondary">Offen</Badge>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </Table>
                  )}
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </>
      )}
    </Container>
  );
}
