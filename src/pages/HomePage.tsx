import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { calculateOverallStats } from '../utils/quizLogic';
import { useCountUp } from '../hooks/useCountUp';

export function HomePage() {
  const navigate = useNavigate();
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    const data = await calculateOverallStats();
    setStats(data);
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
      <Row className="mb-5">
        <Col>
          <h1 className="display-4 text-center mb-3">
            TCCD Quiz Trainer
          </h1>
          <p className="lead text-center text-muted">
            Bereite dich optimal auf die TYPO3 Certified Developer Zertifizierung vor
          </p>
        </Col>
      </Row>

      {stats && stats.totalQuestionsAsked > 0 && (
        <Row className="mb-4 g-3">
          <Col xs={6} md={3}>
            <Card className="text-center h-100">
              <Card.Body>
                <h3 className="text-primary mb-2">{sessionsCount}</h3>
                <small className="text-muted">Abgeschlossene Quiz</small>
              </Card.Body>
            </Card>
          </Col>
          <Col xs={6} md={3}>
            <Card className="text-center h-100">
              <Card.Body>
                <h3 className="text-primary mb-2">{questionsCount}</h3>
                <small className="text-muted">Beantwortete Fragen</small>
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

      <Row className="g-4">
        <Col md={6}>
          <Card className="h-100 shadow-sm">
            <Card.Body>
              <Card.Title className="h4 mb-3">
                🎯 Neues Quiz starten
              </Card.Title>
              <Card.Text>
                Erstelle ein individuelles Quiz mit deiner gewünschten Schwierigkeit
                und Anzahl an Fragen. Wähle zwischen Übungsmodus und Prüfungsmodus.
              </Card.Text>
              <Button variant="primary" size="lg" className="w-100" onClick={() => navigate('/quiz/new')}>
                Quiz konfigurieren
              </Button>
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
    </Container>
  );
}
