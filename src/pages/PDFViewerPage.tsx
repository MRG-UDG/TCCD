import { Container, Row, Col, Card, Button, Alert } from 'react-bootstrap';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useState, useEffect } from 'react';

export function PDFViewerPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const pageParam = searchParams.get('page');
  const [pdfUrl, setPdfUrl] = useState('/typo3-certified-developer-3rd-edition-en.pdf');
  const [isMobile, setIsMobile] = useState(false);
  const [isPWA, setIsPWA] = useState(false);

  useEffect(() => {
    // Prüfe ob mobiles Gerät
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    // Prüfe ob in PWA/Standalone Mode
    const checkPWA = () => {
      const isStandalone = window.matchMedia('(display-mode: standalone)').matches
        || (window.navigator as any).standalone
        || document.referrer.includes('android-app://');
      setIsPWA(isStandalone);
    };
    
    // Setze PDF-URL mit Seitenparameter wenn vorhanden
    if (pageParam) {
      setPdfUrl(`/typo3-certified-developer-3rd-edition-en.pdf#page=${pageParam}`);
    }
    
    checkMobile();
    checkPWA();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, [pageParam]);

  const handleOpenPDF = () => {
    // Öffne PDF - User muss Browser-Zurück verwenden
    window.location.href = pdfUrl;
  };

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <div className="d-flex justify-content-between align-items-center">
            <h2>📚 TCCD Study Guide</h2>
            <Button variant="outline-secondary" onClick={() => navigate(-1)}>
              ← Zurück
            </Button>
          </div>
        </Col>
      </Row>

      {(isMobile || isPWA) && (
        <Row className="mb-3">
          <Col>
            <Alert variant="warning">
              <Alert.Heading>📱 Wichtiger Hinweis</Alert.Heading>
              <p className="mb-3">
                Wenn du das PDF öffnest, nutze bitte den <strong>Browser-Zurück-Button</strong> deines 
                Geräts (meist unten links oder durch Wischen vom linken Rand), um zur App zurückzukehren.
              </p>
              <div className="bg-light p-3 rounded mb-3">
                <strong>So kommst du zurück:</strong>
                <ul className="mb-0 mt-2">
                  <li><strong>iPhone/iPad:</strong> Wische vom linken Bildschirmrand nach rechts</li>
                  <li><strong>Android:</strong> Tippe auf den Zurück-Button (Pfeil) unten</li>
                </ul>
              </div>
              <p className="mb-0 text-muted small">
                <strong>Hinweis:</strong> Das PDF hat 5.3 MB. Es wird offline gecacht und ist danach ohne Internet verfügbar.
              </p>
            </Alert>
          </Col>
        </Row>
      )}

      <Row>
        <Col>
          <Card>
            <Card.Body className="p-0">
              {!isMobile && !isPWA ? (
                <div style={{ height: 'calc(100vh - 250px)', minHeight: '600px' }}>
                  <iframe
                    src={pdfUrl}
                    style={{
                      width: '100%',
                      height: '100%',
                      border: 'none'
                    }}
                    title="TCCD Study Guide"
                  />
                </div>
              ) : (
                <div className="text-center p-4 py-5">
                  <div className="mb-4">
                    <div style={{
                      fontSize: '4rem',
                      marginBottom: '1rem'
                    }}>📚</div>
                    <h4 className="mb-3">TCCD Study Guide</h4>
                    <p className="text-muted">
                      3. Edition, Englisch<br />
                      PDF-Dokument (5.3 MB)
                    </p>
                  </div>
                  <div className="d-grid gap-2 col-md-6 mx-auto">
                    <Button 
                      variant="primary" 
                      size="lg"
                      onClick={handleOpenPDF}
                    >
                      📄 PDF öffnen
                    </Button>
                    <Button 
                      variant="outline-secondary" 
                      onClick={() => navigate(-1)}
                    >
                      ← Zurück zur App
                    </Button>
                  </div>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {!isMobile && !isPWA && (
        <Row className="mt-3">
          <Col>
            <Button 
              variant="outline-primary" 
              href={pdfUrl} 
              target="_blank" 
              rel="noopener noreferrer"
            >
              🔗 In separatem Fenster öffnen
            </Button>
          </Col>
        </Row>
      )}
    </Container>
  );
}
