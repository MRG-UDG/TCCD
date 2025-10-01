import { Container, Row, Col, Card, Table, Badge, Button, Alert } from 'react-bootstrap';
import { useState, useEffect } from 'react';
import { db, Question } from '../db/database';
import { questions as initialQuestions } from '../db/questions';

export function QuestionsPage() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    loadQuestions();
  }, []);

  const loadQuestions = async () => {
    const dbQuestions = await db.questions.toArray();
    setQuestions(dbQuestions);
    setIsInitialized(dbQuestions.length > 0);
  };

  const initializeDatabase = async () => {
    if (window.confirm('Möchtest du die Datenbank mit den Standard-Fragen initialisieren?')) {
      try {
        await db.questions.bulkAdd(initialQuestions as any);
        await loadQuestions();
        alert('Datenbank erfolgreich initialisiert!');
      } catch (error) {
        console.error('Fehler beim Initialisieren:', error);
        alert('Fehler beim Initialisieren der Datenbank.');
      }
    }
  };

  const resetDatabase = async () => {
    if (window.confirm('ACHTUNG: Möchtest du wirklich ALLE Daten löschen?')) {
      if (window.confirm('Bist du dir wirklich sicher?')) {
        try {
          await db.questions.clear();
          await db.sessions.clear();
          await db.stats.clear();
          await loadQuestions();
          alert('Datenbank erfolgreich zurückgesetzt!');
        } catch (error) {
          console.error('Fehler:', error);
        }
      }
    }
  };

  // const categoryCount = questions.reduce((acc, q) => {
  //   acc[q.category] = (acc[q.category] || 0) + 1;
  //   return acc;
  // }, {} as Record<string, number>);

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <h2>📝 Fragenverwaltung</h2>
        </Col>
      </Row>

      {!isInitialized && (
        <Alert variant="info">
          <Alert.Heading>Datenbank leer</Alert.Heading>
          <p>
            Es wurden keine Fragen gefunden. Die Datenbank sollte normalerweise beim App-Start automatisch initialisiert werden.
          </p>
          <Button variant="primary" onClick={initializeDatabase}>
            Jetzt manuell initialisieren
          </Button>
        </Alert>
      )}

      {isInitialized && (
        <>
          <Row className="mb-4">
            <Col md={4}>
              <Card className="text-center">
                <Card.Body>
                  <h3 className="text-primary">{questions.length}</h3>
                  <small>Fragen insgesamt</small>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <Row>
            <Col>
              <Card>
                <Card.Header>Alle Fragen</Card.Header>
                <Card.Body>
                  <Table responsive>
                    <thead>
                      <tr>
                        <th>Frage</th>
                        <th>Kategorie</th>
                        <th>Schwierigkeit</th>
                      </tr>
                    </thead>
                    <tbody>
                      {questions.map((q) => (
                        <tr key={q.id}>
                          <td><small>{q.question.substring(0, 80)}...</small></td>
                          <td><Badge bg="info">{q.category}</Badge></td>
                          <td><Badge bg="secondary">{q.difficulty}</Badge></td>
                        </tr>
                      ))}
                    </tbody>
                  </Table>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <Row className="mt-3">
            <Col>
              <Button variant="danger" onClick={resetDatabase}>
                Datenbank zurücksetzen
              </Button>
            </Col>
          </Row>
        </>
      )}
    </Container>
  );
}
