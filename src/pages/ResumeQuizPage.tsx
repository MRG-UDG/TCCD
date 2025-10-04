import { useEffect, useState, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Form, Alert, ProgressBar, Badge } from 'react-bootstrap';
import { Question, QuestionResult, db } from '../db/database';
import { updateQuestionStats, checkExamReadiness } from '../utils/quizLogic';
import { navigateToPDFPage } from '../utils/pdfNavigation';
import { usePageVisibility } from '../hooks/usePageVisibility';

interface ResumeQuizState {
  sessionId: number;
  questions: Question[];
  currentQuestionIndex: number;
  selectedAnswersMap: { [questionIndex: number]: number[] };
  mode: 'dry-run' | 'exam';
  difficulty: string;
}

export function ResumeQuizPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as ResumeQuizState;

  const [questions] = useState<Question[]>(state?.questions || []);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(state?.currentQuestionIndex || 0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [allAnswers, setAllAnswers] = useState<Map<number, number[]>>(
    new Map(Object.entries(state?.selectedAnswersMap || {}).map(([k, v]) => [parseInt(k), v]))
  );
  const [questionStartTime, setQuestionStartTime] = useState(Date.now());
  const [questionTimes, setQuestionTimes] = useState<number[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const [results, setResults] = useState<QuestionResult[]>([]);
  const pauseStartTimeRef = useRef<number | null>(null);
  const totalPausedTimeRef = useRef(0);
  const [answerCountWarning, setAnswerCountWarning] = useState<string | null>(null);

  // Page Visibility: Pausiere Zeitmessung wenn App im Hintergrund
  usePageVisibility(
    () => {
      pauseStartTimeRef.current = Date.now();
      console.log('⏸️ Quiz pausiert (App im Hintergrund)');
    },
    () => {
      if (pauseStartTimeRef.current) {
        const pausedDuration = Date.now() - pauseStartTimeRef.current;
        totalPausedTimeRef.current += pausedDuration;
        console.log(`▶️ Quiz fortgesetzt (${Math.floor(pausedDuration / 1000)}s pausiert)`);
        pauseStartTimeRef.current = null;
      }
    }
  );

  useEffect(() => {
    if (!state || !state.sessionId) {
      navigate('/stats');
      return;
    }
  }, [state, navigate]);

  const currentQuestion = questions[currentQuestionIndex];
  const progress = questions.length > 0 ? ((currentQuestionIndex + 1) / questions.length) * 100 : 0;

  const handleAnswerToggle = (index: number) => {
    if (showFeedback && state.mode === 'dry-run') return;

    // Warning zurücksetzen wenn User Auswahl ändert
    if (answerCountWarning) {
      setAnswerCountWarning(null);
    }

    if (selectedAnswers.includes(index)) {
      setSelectedAnswers(selectedAnswers.filter(i => i !== index));
    } else {
      setSelectedAnswers([...selectedAnswers, index]);
    }
  };

  const checkAnswer = () => {
    if (selectedAnswers.length === 0) return;

    // Validierung: Prüfe Anzahl der ausgewählten Antworten
    const expectedCount = currentQuestion.correctAnswerIndices.length;
    const selectedCount = selectedAnswers.length;

    if (selectedCount < expectedCount) {
      setAnswerCountWarning(
        `⚠️ Du hast nur ${selectedCount} von ${expectedCount} Antworten markiert. ` +
        `Bitte wähle noch ${expectedCount - selectedCount} weitere Antwort${expectedCount - selectedCount > 1 ? 'en' : ''} aus.`
      );
      return;
    }

    if (selectedCount > expectedCount) {
      setAnswerCountWarning(
        `⚠️ Du hast ${selectedCount} Antworten markiert, aber nur ${expectedCount} ${expectedCount > 1 ? 'sind' : 'ist'} richtig. ` +
        `Bitte entferne ${selectedCount - expectedCount} Antwort${selectedCount - expectedCount > 1 ? 'en' : ''}.`
      );
      return;
    }

    // Warning zurücksetzen wenn Anzahl stimmt
    setAnswerCountWarning(null);

    const rawTime = Date.now() - questionStartTime;
    const timeSpent = Math.floor((rawTime - totalPausedTimeRef.current) / 1000);
    const isCorrect = areAnswersCorrect(selectedAnswers, currentQuestion.correctAnswerIndices);

    totalPausedTimeRef.current = 0;

    // Zeit speichern
    const newTimes = [...questionTimes];
    newTimes[currentQuestionIndex] = timeSpent;
    setQuestionTimes(newTimes);

    if (state.mode === 'dry-run') {
      setShowFeedback(true);
      
      const newAnswers = new Map(allAnswers);
      newAnswers.set(currentQuestionIndex, selectedAnswers);
      setAllAnswers(newAnswers);
      
      if (currentQuestion.id) {
        updateQuestionStats(currentQuestion.id, isCorrect, timeSpent);
      }
    } else {
      const newAnswers = new Map(allAnswers);
      newAnswers.set(currentQuestionIndex, selectedAnswers);
      setAllAnswers(newAnswers);

      if (currentQuestionIndex < questions.length - 1) {
        const nextIndex = currentQuestionIndex + 1;
        setCurrentQuestionIndex(nextIndex);
        setSelectedAnswers([]);
        setQuestionStartTime(Date.now());
        totalPausedTimeRef.current = 0;
        
        // Speichere Fortschritt
        db.sessions.update(state.sessionId, {
          currentQuestionIndex: nextIndex,
          selectedAnswersMap: Object.fromEntries(newAnswers)
        });
      } else {
        finishQuiz(newAnswers, timeSpent);
      }
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      const nextIndex = currentQuestionIndex + 1;
      setCurrentQuestionIndex(nextIndex);
      setSelectedAnswers([]);
      setShowFeedback(false);
      setAnswerCountWarning(null); // Warning zurücksetzen
      setQuestionStartTime(Date.now());
      totalPausedTimeRef.current = 0;
      
      // Speichere Fortschritt
      db.sessions.update(state.sessionId, {
        currentQuestionIndex: nextIndex,
        selectedAnswersMap: Object.fromEntries(allAnswers)
      });
    } else {
      const lastTime = questionTimes[currentQuestionIndex] || 60;
      finishQuiz(allAnswers, lastTime);
    }
  };

  const finishQuiz = async (answers: Map<number, number[]>, lastQuestionTime: number) => {
    const questionResults: QuestionResult[] = [];
    let correctCount = 0;
    const times = [...questionTimes, lastQuestionTime];

    for (let i = 0; i < questions.length; i++) {
      const question = questions[i];
      const userAnswers = answers.get(i) || [];
      const isCorrect = areAnswersCorrect(userAnswers, question.correctAnswerIndices);
      const timeForQuestion = times[i] || 60;
      
      if (isCorrect) correctCount++;

      const result: QuestionResult = {
        questionId: question.id!,
        selectedAnswers: userAnswers,
        correct: isCorrect,
        timeSpent: timeForQuestion
      };
      
      questionResults.push(result);

      if (state.mode === 'exam' && question.id) {
        await updateQuestionStats(question.id, isCorrect, timeForQuestion);
      }
    }

    const totalTimeSpent = times.reduce((sum, time) => sum + time, 0);
    const averageTimePerQuestion = totalTimeSpent / questions.length;

    // Session aktualisieren
    await db.sessions.update(state.sessionId, {
      completedAt: new Date(),
      correctAnswers: correctCount,
      questionResults,
      totalTimeSpent,
      averageTimePerQuestion
    });

    setResults(questionResults);
    setIsFinished(true);
  };

  const areAnswersCorrect = (selected: number[], correct: number[]): boolean => {
    if (selected.length !== correct.length) return false;
    const sortedSelected = [...selected].sort();
    const sortedCorrect = [...correct].sort();
    return sortedSelected.every((val, idx) => val === sortedCorrect[idx]);
  };

  if (!currentQuestion) {
    return (
      <Container className="py-5">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Lade Quiz...</span>
          </div>
        </div>
      </Container>
    );
  }

  if (isFinished) {
    const correctCount = results.filter(r => r.correct).length;
    const percentage = (correctCount / results.length) * 100;
    const passed = percentage >= 70;
    
    // Zeit-Analyse
    const totalTime = results.reduce((sum, r) => sum + r.timeSpent, 0);
    const avgTime = totalTime / results.length;
    
    // Prüfungs-Bereitschaft
    const examReadiness = checkExamReadiness({
      totalTimeSpent: totalTime,
      averageTimePerQuestion: avgTime,
      correctAnswers: correctCount,
      totalQuestions: results.length
    });

    return (
      <Container className="py-4">
        <Row className="justify-content-center">
          <Col md={8}>
            <Card className={`shadow ${passed ? 'border-success' : 'border-warning'}`}>
              <Card.Header className={passed ? 'bg-success text-white' : 'bg-warning text-dark'}>
                <h3 className="mb-0">
                  {passed ? '✅ Quiz bestanden!' : '⚠️ Quiz abgeschlossen'}
                </h3>
              </Card.Header>
              <Card.Body>
                {passed && (
                  <div className="text-center mb-4">
                    <img 
                      src="/tccd.svg" 
                      alt="TCCD Certified Developer" 
                      style={{ height: '120px', width: 'auto' }}
                      className="mb-3"
                    />
                  </div>
                )}
                {!passed && (
                  <div className="text-center mb-3">
                    <img 
                      src="/tccd.svg" 
                      alt="TCCD Certified Developer" 
                      style={{ height: '80px', width: 'auto', opacity: 0.4 }}
                      className="mb-2"
                    />
                  </div>
                )}
                <div className="text-center mb-4">
                  <h1 className="display-3">{percentage.toFixed(1)}%</h1>
                  <p className="lead">
                    {correctCount} von {results.length} Fragen richtig beantwortet
                  </p>
                  <div className="text-muted">
                    <small>
                      ⏱️ {Math.floor(totalTime / 60)}:{String(totalTime % 60).padStart(2, '0')} Min
                      {' · '}
                      Ø {avgTime.toFixed(0)} Sek/Frage
                    </small>
                  </div>
                </div>

                <Alert variant={passed ? 'success' : 'warning'}>
                  {passed ? (
                    <p className="mb-0">
                      <strong>Sehr gut!</strong> Du bist auf dem besten Weg zur TYPO3 CMS Certified Developer Zertifizierung!
                      Mit {percentage.toFixed(1)}% hast du die 70% Grenze überschritten und würdest 
                      die echte Prüfung bestehen. Weiter so!
                    </p>
                  ) : (
                    <p className="mb-0">
                      <strong>Noch nicht ganz.</strong> Für die TCCD-Prüfung benötigst du mindestens 70%.
                      Schau dir deine Schwachstellen an und übe weiter!
                    </p>
                  )}
                </Alert>

                {/* Prüfungs-Tempo Analyse */}
                {examReadiness && (
                  <Alert variant={examReadiness.ready ? 'info' : 'warning'} className="mt-3">
                    <strong>⏱️ Prüfungs-Tempo Analyse:</strong>
                    <p className="mb-0 mt-2">{examReadiness.message}</p>
                  </Alert>
                )}

                <div className="d-grid gap-2 mt-4">
                  <Button variant="primary" onClick={() => navigate('/quiz/new')} size="lg">
                    Neues Quiz starten
                  </Button>
                  <Button variant="info" onClick={() => navigate('/stats')}>
                    Detaillierte Statistiken ansehen
                  </Button>
                  <Button variant="outline-secondary" onClick={() => navigate('/')}>
                    Zur Startseite
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <Row className="mb-3">
        <Col>
          <div className="d-flex justify-content-between align-items-center mb-2">
            <Badge bg="warning" className="me-2">
              🔄 Fortgesetzt
            </Badge>
            <Badge bg="secondary">
              {state.mode === 'dry-run' ? 'Übungsmodus' : 'Prüfungsmodus'}
            </Badge>
            <span className="text-muted">
              Frage {currentQuestionIndex + 1} von {questions.length}
            </span>
          </div>
          <ProgressBar now={progress} variant="primary" />
        </Col>
      </Row>

      <Row className="justify-content-center">
        <Col md={10} lg={8}>
          <Card className="shadow">
            <Card.Header className="bg-light">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <Badge bg="info" className="me-2">{currentQuestion.category}</Badge>
                  <Badge className={`badge-difficulty-${currentQuestion.difficulty}`}>{currentQuestion.difficulty}</Badge>
                </div>
                {currentQuestion.pdfPage && (
                  <Badge 
                    bg="success"
                    style={{ cursor: 'pointer', fontSize: '0.75rem' }}
                    onClick={() => navigateToPDFPage(navigate, currentQuestion.pdfPage!)}
                    title="Klicken, um zur PDF-Seite zu springen"
                  >
                    📖 S. {currentQuestion.pdfPage}
                  </Badge>
                )}
              </div>
            </Card.Header>
            <Card.Body>
              <Card.Title className="h5 mb-3" style={{ whiteSpace: 'pre-line' }}>
                {currentQuestion.question}
              </Card.Title>
              
              {/* Hinweis: Anzahl richtiger Antworten */}
              <Alert variant="info" className="mb-4 py-2">
                <small>
                  <strong>💡 Hinweis:</strong> Diese Frage hat{' '}
                  <strong>{currentQuestion.correctAnswerIndices.length}</strong>{' '}
                  richtige Antwort{currentQuestion.correctAnswerIndices.length !== 1 ? 'en' : ''}.
                </small>
              </Alert>

              <Form>
                {currentQuestion.answers.map((answer, index) => {
                  const isSelected = selectedAnswers.includes(index);
                  const isCorrectAnswer = currentQuestion.correctAnswerIndices.includes(index);
                  const showAsCorrect = showFeedback && isCorrectAnswer;
                  const showAsWrong = showFeedback && isSelected && !isCorrectAnswer;
                  const isDisabled = showFeedback && state.mode === 'dry-run';

                  return (
                    <div
                      key={index}
                      className={`p-3 mb-2 border rounded ${
                        showAsCorrect ? 'border-success bg-success-subtle' :
                        showAsWrong ? 'border-danger bg-danger-subtle' :
                        isSelected ? 'border-primary bg-primary-subtle' :
                        'border-secondary'
                      }`}
                    >
                      <div
                        style={{ cursor: isDisabled ? 'not-allowed' : 'pointer' }}
                        onClick={() => {
                          if (!isDisabled) {
                            handleAnswerToggle(index);
                          }
                        }}
                      >
                        <Form.Check
                          type="checkbox"
                          id={`answer-${index}`}
                          label={answer.text}
                          checked={isSelected}
                          onChange={() => {}}
                          readOnly
                          style={{ cursor: isDisabled ? 'not-allowed' : 'pointer', pointerEvents: 'none' }}
                        />
                      </div>
                      {showAsCorrect && <small className="text-success d-block mt-1">✓ Richtig</small>}
                      {showAsWrong && <small className="text-danger d-block mt-1">✗ Falsch</small>}
                    </div>
                  );
                })}
              </Form>

              {/* Warnung bei falscher Anzahl ausgewählter Antworten */}
              {answerCountWarning && !showFeedback && (
                <Alert variant="warning" className="mt-3 mb-0 d-flex align-items-start">
                  <div className="flex-grow-1">
                    {answerCountWarning}
                  </div>
                  <Button 
                    variant="outline-warning" 
                    size="sm"
                    onClick={() => setAnswerCountWarning(null)}
                    className="ms-3 flex-shrink-0"
                  >
                    OK
                  </Button>
                </Alert>
              )}

              {showFeedback && state.mode === 'dry-run' && (
                <Alert variant={areAnswersCorrect(selectedAnswers, currentQuestion.correctAnswerIndices) ? 'success' : 'danger'} className="mt-4">
                  <Alert.Heading>
                    {areAnswersCorrect(selectedAnswers, currentQuestion.correctAnswerIndices) ? 
                      '✅ Richtig!' : 
                      '❌ Leider falsch'
                    }
                  </Alert.Heading>
                  <hr />
                  <p className="mb-0" style={{ whiteSpace: 'pre-line' }}>
                    {currentQuestion.explanation}
                  </p>
                  {currentQuestion.pdfPage && (
                    <div className="mt-3 pt-3 border-top d-grid">
                      <Button
                        variant="outline-success"
                        size="sm"
                        onClick={() => navigateToPDFPage(navigate, currentQuestion.pdfPage!)}
                      >
                        📚 Zur Seite {currentQuestion.pdfPage} im Study Guide springen
                      </Button>
                    </div>
                  )}
                </Alert>
              )}

              <div className="d-grid gap-2 mt-4">
                {!showFeedback ? (
                  <Button 
                    variant="primary" 
                    size="lg" 
                    onClick={checkAnswer}
                    disabled={selectedAnswers.length === 0}
                  >
                    {state.mode === 'dry-run' ? 'Antwort überprüfen' : 
                     currentQuestionIndex === questions.length - 1 ? 'Quiz beenden' : 'Nächste Frage'}
                  </Button>
                ) : (
                  <Button 
                    variant="primary" 
                    size="lg" 
                    onClick={nextQuestion}
                  >
                    {currentQuestionIndex === questions.length - 1 ? 'Quiz beenden' : 'Nächste Frage'}
                  </Button>
                )}
                <Button 
                  variant="outline-danger" 
                  onClick={() => {
                    if (window.confirm('Möchtest du das Quiz wirklich abbrechen?')) {
                      navigate('/');
                    }
                  }}
                >
                  Quiz abbrechen
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}
