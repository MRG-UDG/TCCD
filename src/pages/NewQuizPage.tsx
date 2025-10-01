import { Container, Row, Col, Card, Form, Button } from 'react-bootstrap';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { QuizConfig } from '../utils/quizLogic';

export function NewQuizPage() {
  const navigate = useNavigate();
  const [config, setConfig] = useState<QuizConfig>({
    difficulty: 'mixed',
    numberOfQuestions: 20,
    mode: 'dry-run'
  });

  const handleStartQuiz = () => {
    // Config als State an die Quiz-Seite übergeben
    navigate('/quiz/active', { state: config });
  };

  return (
    <Container className="py-4">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card className="shadow">
            <Card.Header className="bg-primary text-white">
              <h3 className="mb-0">Neues Quiz konfigurieren</h3>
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
                    onClick={handleStartQuiz}
                  >
                    Quiz starten
                  </Button>
                  <Button 
                    variant="outline-secondary" 
                    onClick={() => navigate('/')}
                  >
                    Abbrechen
                  </Button>
                </div>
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
    </Container>
  );
}
