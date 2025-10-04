import { Container, Row, Col, Card, Table, Badge, Button, Form, Pagination, Alert } from 'react-bootstrap';
import { useState, useEffect } from 'react';
import { db, QuizSession } from '../db/database';
import { calculateOverallStats } from '../utils/quizLogic';
import { useCountUp } from '../hooks/useCountUp';
import { AnimatedProgressBar } from '../components/AnimatedProgressBar';
import { TimeTrendChart } from '../components/TimeTrendChart';
import { useNavigate } from 'react-router-dom';
import { StreakCounter } from '../components/StreakCounter';
import { CategoryMasteryCard } from '../components/CategoryMasteryCard';
import { MasteryOverview } from '../components/MasteryOverview';
import { calculateAllCategoryMastery } from '../utils/categoryMastery';
import { CategoryMastery } from '../db/database';

const SESSIONS_PER_PAGE = 10;

type FilterMode = 'all' | 'dry-run' | 'exam';
type FilterStatus = 'all' | 'completed' | 'open';
type FilterResult = 'all' | 'passed' | 'failed';

export function StatsPage() {
  const navigate = useNavigate();
  const [overallStats, setOverallStats] = useState<any>(null);
  const [allSessions, setAllSessions] = useState<QuizSession[]>([]);
  const [filteredSessions, setFilteredSessions] = useState<QuizSession[]>([]);
  const [categoryStats, setCategoryStats] = useState<Map<string, { correct: number; total: number }>>(new Map());
  const [categoryMasteries, setCategoryMasteries] = useState<CategoryMastery[]>([]);
  
  // Pagination & Filter
  const [currentPage, setCurrentPage] = useState(1);
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [filterStatus, setFilterStatus] = useState<FilterStatus>('all');
  const [filterResult, setFilterResult] = useState<FilterResult>('all');

  useEffect(() => {
    loadStats();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [allSessions, filterMode, filterStatus, filterResult]);

  const loadStats = async () => {
    const stats = await calculateOverallStats();
    setOverallStats(stats);

    // Lade ALLE Sessions (keine Limitierung mehr)
    const sessions = await db.sessions
      .orderBy('date')
      .reverse()
      .toArray();
    setAllSessions(sessions);

    await loadCategoryStats();
    await loadCategoryMastery();
  };

  const applyFilters = () => {
    let filtered = [...allSessions];

    // Filter nach Modus
    if (filterMode !== 'all') {
      filtered = filtered.filter(s => s.mode === filterMode);
    }

    // Filter nach Status
    if (filterStatus === 'completed') {
      filtered = filtered.filter(s => s.completedAt);
    } else if (filterStatus === 'open') {
      filtered = filtered.filter(s => !s.completedAt);
    }

    // Filter nach Ergebnis (nur für abgeschlossene)
    if (filterResult !== 'all') {
      filtered = filtered.filter(s => {
        if (!s.completedAt) return false;
        const percentage = (s.correctAnswers / s.totalQuestions) * 100;
        return filterResult === 'passed' ? percentage >= 70 : percentage < 70;
      });
    }

    setFilteredSessions(filtered);
    setCurrentPage(1); // Reset zu Seite 1 bei Filter-Änderung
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

  const loadCategoryMastery = async () => {
    const masteries = await calculateAllCategoryMastery();
    // Sortiere nach Mastery Level (höchste zuerst), dann nach Success Rate
    const sorted = masteries.sort((a, b) => {
      if (b.masteryLevel !== a.masteryLevel) {
        return b.masteryLevel - a.masteryLevel;
      }
      return b.successRate - a.successRate;
    });
    setCategoryMasteries(sorted);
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
    
    const questions = await db.questions
      .where('id')
      .anyOf(session.questionIds)
      .toArray();
    
    const sortedQuestions = session.questionIds
      .map(id => questions.find(q => q.id === id))
      .filter(q => q !== undefined);
    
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

  // Pagination
  const totalPages = Math.ceil(filteredSessions.length / SESSIONS_PER_PAGE);
  const startIndex = (currentPage - 1) * SESSIONS_PER_PAGE;
  const endIndex = startIndex + SESSIONS_PER_PAGE;
  const currentSessions = filteredSessions.slice(startIndex, endIndex);

  // Berechne den Gesamtdurchschnitt (Sek/Frage) aller abgeschlossenen Sessions
  const completedSessions = allSessions.filter(s => s.completedAt && s.averageTimePerQuestion);
  const globalAverageTime = completedSessions.length > 0
    ? completedSessions.reduce((sum, s) => sum + (s.averageTimePerQuestion || 0), 0) / completedSessions.length
    : 0;

  const renderPagination = () => {
    if (totalPages <= 1) return null;

    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage < maxVisiblePages - 1) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    return (
      <Pagination className="justify-content-center mb-0">
        <Pagination.First onClick={() => setCurrentPage(1)} disabled={currentPage === 1} />
        <Pagination.Prev onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1} />
        
        {startPage > 1 && <Pagination.Ellipsis disabled />}
        
        {Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i).map(page => (
          <Pagination.Item
            key={page}
            active={page === currentPage}
            onClick={() => setCurrentPage(page)}
          >
            {page}
          </Pagination.Item>
        ))}
        
        {endPage < totalPages && <Pagination.Ellipsis disabled />}
        
        <Pagination.Next onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages} />
        <Pagination.Last onClick={() => setCurrentPage(totalPages)} disabled={currentPage === totalPages} />
      </Pagination>
    );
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

  // Prüfe ob überhaupt Sessions existieren (abgeschlossen oder offen)
  const hasAnySessions = allSessions.length > 0;
  const hasCompletedSessions = overallStats.totalQuestionsAsked > 0;

  return (
    <Container className="py-4">
      {/* Custom Pagination Styles */}
      <style>
        {`
          .pagination .page-item.active .page-link {
            background-color: var(--bs-primary);
            border-color: var(--bs-primary);
            color: #ffffff !important;
            font-weight: bold;
          }
          
          [data-bs-theme="dark"] .pagination .page-item.active .page-link {
            color: #000000 !important;
          }
        `}
      </style>
      
      <Row className="mb-4">
        <Col>
          <h2>📊 Deine Lernstatistiken</h2>
          <p className="text-muted">Verfolge deinen Fortschritt und identifiziere Verbesserungspotenziale</p>
        </Col>
      </Row>

      {!hasAnySessions ? (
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
          {/* Streak-Übersicht (immer wenn Sessions existieren) */}
          <Row className="mb-4">
            <Col>
              <StreakCounter variant="full" />
            </Col>
          </Row>

          {/* Gesamt-Übersicht (nur wenn abgeschlossene Sessions existieren) */}
          {hasCompletedSessions && (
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
          )}

          {/* Prüfungsbereit Alert (nur wenn abgeschlossene Sessions existieren) */}
          {hasCompletedSessions && overallStats.averageSuccessRate >= 70 && (
            <Row className="mb-4">
              <Col>
                <Card className="border-success">
                  <Card.Body className="d-flex align-items-center gap-3">
                    <img 
                      src="/tccd.svg" 
                      alt="TCCD Certified Developer" 
                      style={{ height: '70px', width: 'auto', flexShrink: 0 }}
                    />
                    <div className="flex-grow-1">
                      <h5 className="text-success mb-2">🎉 Du bist prüfungsbereit!</h5>
                      <p className="mb-0">
                        Mit einer durchschnittlichen Erfolgsrate von <strong>{overallStats.averageSuccessRate.toFixed(1)}%</strong> bist du 
                        bestens auf die TCCD-Prüfung vorbereitet. Die offizielle Bestehensschwelle liegt bei 70%.
                      </p>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          )}

          {/* Zeit-Trend & Verbesserungs-Analyse (nur wenn min. 2 abgeschlossene Sessions) */}
          {hasCompletedSessions && allSessions.filter(s => s.completedAt).length >= 2 && (
            <Row className="mb-4">
              <Col>
                <TimeTrendChart sessions={allSessions} />
              </Col>
            </Row>
          )}

          {/* Zeit-Verbesserung als Text (nur wenn abgeschlossene Sessions existieren) */}
          {hasCompletedSessions && overallStats.timeImprovement && (
            <Row className="mb-4">
              <Col>
                <Alert variant={overallStats.timeImprovement.faster ? 'success' : 'info'}>
                  <strong>⏱️ Deine Zeit-Entwicklung:</strong>
                  <p className="mb-0 mt-2">{overallStats.timeImprovement.message}</p>
                </Alert>
              </Col>
            </Row>
          )}

          {/* Kategorien-Meisterschaft (nur wenn abgeschlossene Sessions existieren) */}
          {hasCompletedSessions && categoryMasteries.length > 0 && (
            <>
              {/* Mastery Overview */}
              <MasteryOverview masteries={categoryMasteries} />

              {/* Einzelne Kategorie-Karten */}
              <Row className="mb-4">
                <Col>
                  <Card>
                    <Card.Header>
                      <div className="d-flex justify-content-between align-items-center">
                        <h5 className="mb-0">🎯 Kategorie-Details</h5>
                        <small className="text-muted">Sortiert nach Mastery Level</small>
                      </div>
                    </Card.Header>
                    <Card.Body>
                      <Row className="g-3">
                        {categoryMasteries.map((mastery) => (
                          <Col key={mastery.category} xs={12} sm={6} lg={4}>
                            <CategoryMasteryCard mastery={mastery} />
                          </Col>
                        ))}
                      </Row>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>
            </>
          )}

          {/* Kategorien-Performance (nur wenn abgeschlossene Sessions existieren) */}
          {hasCompletedSessions && (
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
                              <AnimatedProgressBar 
                                percentage={percentage} 
                                variant={variant}
                                duration={1500}
                                delay={0}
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
          )}

          {/* Stärken und Schwächen (nur wenn abgeschlossene Sessions existieren) */}
          {hasCompletedSessions && (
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
          )}

          {/* Quiz-Sessions mit Filter und Pagination - IMMER anzeigen wenn Sessions existieren */}
          <Row>
            <Col>
              <Card>
                <Card.Header>
                  <div className="d-flex justify-content-between align-items-center">
                    <h5 className="mb-0">
                      Quiz-Sessions ({filteredSessions.length})
                    </h5>
                  </div>
                </Card.Header>
                <Card.Body>
                  {/* Filter */}
                  <Row className="mb-3 g-2">
                    {/* Info-Box wenn nur offene Sessions existieren */}
                    {!hasCompletedSessions && (
                      <Col xs={12}>
                        <Alert variant="info" className="mb-3">
                          <small>
                            <strong>💡 Hinweis:</strong> Du hast noch kein Quiz abgeschlossen. 
                            Hier siehst du deine offenen Quiz-Sessions, die du fortsetzen oder löschen kannst.
                          </small>
                        </Alert>
                      </Col>
                    )}
                    <Col md={4}>
                      <Form.Group>
                        <Form.Label className="small mb-1">Modus</Form.Label>
                        <Form.Select 
                          size="sm"
                          value={filterMode}
                          onChange={(e) => setFilterMode(e.target.value as FilterMode)}
                        >
                          <option value="all">Alle Modi</option>
                          <option value="dry-run">Übungsmodus</option>
                          <option value="exam">Prüfungsmodus</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group>
                        <Form.Label className="small mb-1">Status</Form.Label>
                        <Form.Select 
                          size="sm"
                          value={filterStatus}
                          onChange={(e) => setFilterStatus(e.target.value as FilterStatus)}
                        >
                          <option value="all">Alle</option>
                          <option value="completed">Abgeschlossen</option>
                          <option value="open">Offen</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    <Col md={4}>
                      <Form.Group>
                        <Form.Label className="small mb-1">Ergebnis</Form.Label>
                        <Form.Select 
                          size="sm"
                          value={filterResult}
                          onChange={(e) => setFilterResult(e.target.value as FilterResult)}
                        >
                          <option value="all">Alle</option>
                          <option value="passed">Bestanden (≥70%)</option>
                          <option value="failed">Nicht bestanden (&lt;70%)</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                  </Row>

                  {filteredSessions.length === 0 ? (
                    <p className="text-muted text-center mb-0">Keine Sessions gefunden</p>
                  ) : (
                    <>
                      <div className="table-responsive">
                        <Table className="mb-3">
                          <thead>
                            <tr>
                              <th>Datum</th>
                              <th>Modus</th>
                              <th>Level</th>
                              <th>Dauer</th>
                              <th>Ergebnis</th>
                              <th>Aktionen</th>
                            </tr>
                          </thead>
                          <tbody>
                            {currentSessions.map((session) => {
                              const percentage = session.completedAt 
                                ? (session.correctAnswers / session.totalQuestions) * 100 
                                : 0;
                              const passed = percentage >= 70;
                              
                              let bgColor = '';
                              if (session.completedAt) {
                                bgColor = passed 
                                  ? 'rgba(25, 135, 84, 0.1)' 
                                  : 'rgba(255, 193, 7, 0.15)';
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
                                  <td style={{ backgroundColor: 'inherit', whiteSpace: 'nowrap' }}>
                                    {session.completedAt && session.totalTimeSpent && session.averageTimePerQuestion ? (
                                      <>
                                        <div>
                                          {Math.floor(session.totalTimeSpent / 60)}:{String(session.totalTimeSpent % 60).padStart(2, '0')} Min
                                        </div>
                                        <small style={{ opacity: 0.7 }}>
                                          Ø {session.averageTimePerQuestion.toFixed(0)}s/Frage
                                          {globalAverageTime > 0 && (
                                            <span
                                              style={{
                                                marginLeft: '4px',
                                                color: session.averageTimePerQuestion > globalAverageTime ? '#dc3545' : '#198754'
                                              }}
                                              title={`Durchschnitt: ${globalAverageTime.toFixed(0)}s/Frage`}
                                            >
                                              {session.averageTimePerQuestion > globalAverageTime ? '↑' : '↓'}
                                            </span>
                                          )}
                                        </small>
                                      </>
                                    ) : (
                                      <span style={{ opacity: 0.7 }}>-</span>
                                    )}
                                  </td>
                                  <td style={{ backgroundColor: 'inherit' }}>
                                    {session.completedAt ? (
                                      <span className="text-nowrap">
                                        {session.correctAnswers} / {session.totalQuestions}
                                        <br className="d-md-none" />
                                        <span className="text-muted"> ({percentage.toFixed(1)}%)</span>
                                      </span>
                                    ) : (
                                      <span className="text-muted text-nowrap">
                                        {(session.currentQuestionIndex || 0) + 1} / {session.totalQuestions}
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
                      
                      {/* Pagination */}
                      {totalPages > 1 && (
                        <div className="mt-3">
                          {renderPagination()}
                          <p className="text-center text-muted small mt-2 mb-0">
                            Seite {currentPage} von {totalPages} ({filteredSessions.length} Session{filteredSessions.length !== 1 ? 's' : ''})
                          </p>
                        </div>
                      )}
                      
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
        </>
      )}
    </Container>
  );
}
