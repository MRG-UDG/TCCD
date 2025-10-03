import { Container, Row, Col, Card, Button, ButtonGroup, Alert } from 'react-bootstrap';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '../db/database';
import { useTheme } from '../hooks/useTheme';
import { APP_VERSION } from '../version';

export function SettingsPage() {
  const navigate = useNavigate();
  const { theme, effectiveTheme, setTheme } = useTheme();
  const [showResetSuccess, setShowResetSuccess] = useState(false);

  const handleOpenPDF = () => {
    // Navigiere zur PDF-Viewer-Seite (gleiche Funktionalität wie Menü-Link)
    navigate('/pdf');
  };

  const handleResetDatabase = async () => {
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
      
      setShowResetSuccess(true);
      
      // Reload der Seite nach 2 Sekunden
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    } catch (error) {
      console.error('Fehler beim Zurücksetzen der Statistiken:', error);
      alert('❌ Fehler beim Zurücksetzen der Statistiken. Bitte versuche es erneut.');
    }
  };

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <h2>⚙️ Einstellungen</h2>
        </Col>
      </Row>

      {showResetSuccess && (
        <Alert variant="success" onClose={() => setShowResetSuccess(false)} dismissible>
          <Alert.Heading>✅ Statistiken erfolgreich zurückgesetzt</Alert.Heading>
          <p className="mb-0">Alle Statistiken und Quiz-Sessions wurden gelöscht. Die Seite wird neu geladen...</p>
        </Alert>
      )}

      {/* Theme Settings */}
      <Row className="mb-4">
        <Col>
          <Card>
            <Card.Header>
              <h5 className="mb-0">🎨 Erscheinungsbild</h5>
            </Card.Header>
            <Card.Body>
              <div className="mb-3">
                <label className="form-label fw-bold">Theme Modus</label>
                <p className="text-muted small mb-3">
                  Wähle zwischen hellem und dunklem Design oder folge automatisch den Systemeinstellungen.
                  {theme === 'auto' && (
                    <span className="d-block mt-1">
                      Aktuell aktiv: <strong>{effectiveTheme === 'light' ? 'Hell' : 'Dunkel'}</strong> (System-Präferenz)
                    </span>
                  )}
                </p>
                <ButtonGroup className="w-100">
                  <Button
                    variant={theme === 'light' ? 'primary' : 'outline-primary'}
                    onClick={() => setTheme('light')}
                  >
                    ☀️ Hell
                  </Button>
                  <Button
                    variant={theme === 'dark' ? 'primary' : 'outline-primary'}
                    onClick={() => setTheme('dark')}
                  >
                    🌙 Dunkel
                  </Button>
                  <Button
                    variant={theme === 'auto' ? 'primary' : 'outline-primary'}
                    onClick={() => setTheme('auto')}
                  >
                    🔄 Auto
                  </Button>
                </ButtonGroup>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Question Management */}
      <Row className="mb-4">
        <Col>
          <Card>
            <Card.Header>
              <h5 className="mb-0">📋 Fragenverwaltung</h5>
            </Card.Header>
            <Card.Body>
              <div className="d-grid">
                <Button 
                  variant="outline-primary" 
                  size="lg"
                  onClick={() => navigate('/questions')}
                  className="d-flex align-items-center justify-content-between"
                >
                  <span>
                    <strong>Fragen durchsuchen & verwalten</strong>
                    <small className="d-block text-muted">Alle 113 TCCD-Fragen ansehen und filtern</small>
                  </span>
                  <span style={{ fontSize: '1.5rem' }}>🔎</span>
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Resources */}
      <Row className="mb-4">
        <Col>
          <Card>
            <Card.Header>
              <h5 className="mb-0">📚 Lernmaterialien</h5>
            </Card.Header>
            <Card.Body>
              <div className="d-grid gap-2">
                <Button 
                  variant="outline-primary" 
                  size="lg"
                  onClick={handleOpenPDF}
                  className="d-flex align-items-center justify-content-between"
                >
                  <span>
                    <strong>TCCD Study Guide öffnen</strong>
                    <small className="d-block text-muted">3rd Edition - Offizielles Lernmaterial (PDF)</small>
                  </span>
                  <span style={{ fontSize: '1.5rem' }}>📄</span>
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Ziel-Reminder */}
      <Row className="mb-4">
        <Col>
          <Card className="card-accent-left-primary">
            <Card.Body className="d-flex align-items-center gap-3">
              <img 
                src="/tccd.svg" 
                alt="TCCD Certified Developer" 
                style={{ height: '70px', width: 'auto', flexShrink: 0 }}
              />
              <div className="flex-grow-1">
                <h5 className="mb-1">🎯 Dein Ziel: TCCD-Zertifizierung</h5>
                <p className="text-muted mb-0 small">
                  TYPO3 CMS Certified Developer - Beweise deine Expertise und werde Teil der
                  weltweiten TYPO3-Community!
                </p>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* App Info */}
      <Row className="mb-4">
        <Col>
          <Card>
            <Card.Header>
              <h5 className="mb-0">ℹ️ App Informationen</h5>
            </Card.Header>
            <Card.Body>
              <dl className="row mb-0">
                <dt className="col-sm-4">Version:</dt>
                <dd className="col-sm-8">
                  <code>{APP_VERSION}</code>
                </dd>
                
                <dt className="col-sm-4">Autor:</dt>
                <dd className="col-sm-8">
                  Marko Röper-Grewe<br />
                  <a href="mailto:marko.roeper-grewe@udg.de?subject=Anfrage%20bzgl.%20TCCD%20Quiz%20Trainer">
                    marko.roeper-grewe@udg.de
                  </a>
                </dd>
                
                <dt className="col-sm-4">Basiert auf:</dt>
                <dd className="col-sm-8">TCCD Study Guide (3. Edition)</dd>
                
                <dt className="col-sm-4">Framework:</dt>
                <dd className="col-sm-8">React + TypeScript</dd>
              </dl>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Gefahrenzone */}
      <Row>
        <Col>
          <Card border="danger">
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
                    onClick={handleResetDatabase}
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
    </Container>
  );
}
