import { Modal, Button, ListGroup, Badge } from 'react-bootstrap';
import { QuizSession } from '../db/database';

interface OpenQuizModalProps {
  show: boolean;
  onHide: () => void;
  openSessions: QuizSession[];
  onSelectSession: (session: QuizSession) => void;
}

export function OpenQuizModal({ show, onHide, openSessions, onSelectSession }: OpenQuizModalProps) {
  const formatDate = (date: Date) => {
    const d = new Date(date);
    return d.toLocaleString('de-DE', {
      day: '2-digit',
      month: '2-digit',
      year: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleSelect = (session: QuizSession) => {
    onSelectSession(session);
    onHide();
  };

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>
          📋 Offene Quiz-Sessions
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p className="text-muted mb-3">
          Du hast {openSessions.length} offene Quiz-Session{openSessions.length !== 1 ? 's' : ''}. 
          Wähle eine aus, um fortzufahren:
        </p>
        <ListGroup>
          {openSessions.map((session) => {
            const progress = ((session.currentQuestionIndex || 0) + 1) / session.totalQuestions * 100;
            
            return (
              <ListGroup.Item 
                key={session.id}
                action
                onClick={() => handleSelect(session)}
                className="d-flex justify-content-between align-items-start"
              >
                <div className="flex-grow-1">
                  <div className="d-flex gap-2 mb-1">
                    <Badge bg={session.mode === 'dry-run' ? 'info' : 'primary'}>
                      {session.mode === 'dry-run' ? 'Übung' : 'Prüfung'}
                    </Badge>
                    <Badge bg="secondary">
                      {session.difficulty === 'mixed' ? 'Mix' : 
                       session.difficulty === 'easy' ? 'Leicht' :
                       session.difficulty === 'medium' ? 'Mittel' : 'Schwer'}
                    </Badge>
                  </div>
                  <small className="text-muted d-block">
                    Gestartet: {formatDate(session.date)}
                  </small>
                  <small className="text-muted">
                    Fortschritt: {(session.currentQuestionIndex || 0) + 1} / {session.totalQuestions} 
                    ({progress.toFixed(0)}%)
                  </small>
                </div>
                <div className="text-end">
                  <Button size="sm" variant="outline-primary">
                    Fortsetzen →
                  </Button>
                </div>
              </ListGroup.Item>
            );
          })}
        </ListGroup>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Abbrechen
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
