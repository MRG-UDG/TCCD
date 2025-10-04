import { Modal, Button, Form } from 'react-bootstrap';
import { useState, useEffect } from 'react';

interface CheatModalProps {
  show: boolean;
  onHide: () => void;
  onCheat: (correct: boolean, timeSpent: number) => void;
  questionNumber: number;
  totalQuestions: number;
}

export function CheatModal({ show, onHide, onCheat, questionNumber, totalQuestions }: CheatModalProps) {
  const [result, setResult] = useState<'correct' | 'incorrect'>('correct');
  const [timeOption, setTimeOption] = useState<'fast' | 'normal' | 'slow'>('normal');

  // Randomisiere Defaults wenn Modal geöffnet wird
  useEffect(() => {
    if (show) {
      // 80% Chance auf "richtig" (realistische Erfolgsrate)
      const randomResult = Math.random() < 0.8 ? 'correct' : 'incorrect';
      setResult(randomResult);
      
      // Randomisiere Zeit
      const timeOptions: ('fast' | 'normal' | 'slow')[] = ['fast', 'normal', 'slow'];
      const randomTime = timeOptions[Math.floor(Math.random() * timeOptions.length)];
      setTimeOption(randomTime);
    }
  }, [show]);

  const timeValues = {
    fast: 5,
    normal: 30,
    slow: 60
  };

  const handleSubmit = () => {
    const correct = result === 'correct';
    const timeSpent = timeValues[timeOption];
    onCheat(correct, timeSpent);
    onHide();
    // Werte bleiben für nächstes Öffnen (werden durch useEffect neu randomisiert)
  };

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton style={{ backgroundColor: '#ffc107', borderBottom: '2px solid #ff8700' }}>
        <Modal.Title>
          🎮 CheatMode - Frage {questionNumber}/{totalQuestions}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="alert alert-info small mb-3">
          <strong>🎲 Auto-Randomisiert:</strong> Die Werte wurden zufällig ausgewählt. 
          Du kannst sie noch ändern oder direkt "Simulieren" klicken.
        </div>
        
        <Form>
          <Form.Group className="mb-4">
            <Form.Label className="fw-bold">Ergebnis</Form.Label>
            <div>
              <Form.Check
                type="radio"
                id="result-correct"
                name="result"
                label={<span className="text-success"><strong>✅ Richtig</strong></span>}
                checked={result === 'correct'}
                onChange={() => setResult('correct')}
                className="mb-2"
              />
              <Form.Check
                type="radio"
                id="result-incorrect"
                name="result"
                label={<span className="text-danger"><strong>❌ Falsch</strong></span>}
                checked={result === 'incorrect'}
                onChange={() => setResult('incorrect')}
              />
            </div>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label className="fw-bold">Zeit pro Frage</Form.Label>
            <div>
              <Form.Check
                type="radio"
                id="time-fast"
                name="time"
                label={<span>⚡ Schnell (5 Sekunden)</span>}
                checked={timeOption === 'fast'}
                onChange={() => setTimeOption('fast')}
                className="mb-2"
              />
              <Form.Check
                type="radio"
                id="time-normal"
                name="time"
                label={<span>⏱️ Normal (30 Sekunden)</span>}
                checked={timeOption === 'normal'}
                onChange={() => setTimeOption('normal')}
                className="mb-2"
              />
              <Form.Check
                type="radio"
                id="time-slow"
                name="time"
                label={<span>🐌 Langsam (60 Sekunden)</span>}
                checked={timeOption === 'slow'}
                onChange={() => setTimeOption('slow')}
              />
            </div>
          </Form.Group>
        </Form>

        <div className="alert alert-warning small mb-0">
          <strong>⚠️ Dev-Modus:</strong> Simuliert Antworten für schnelles Testing von Achievements und Statistiken.
        </div>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Abbrechen
        </Button>
        <Button variant="warning" onClick={handleSubmit}>
          🎮 Simulieren
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
