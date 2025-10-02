import { useState, useEffect } from 'react';
import { Modal, Button } from 'react-bootstrap';
import { APP_VERSION } from '../version';
import { getReleaseNote } from '../releaseNotes';

const VERSION_KEY = 'app-last-seen-version';

export function VersionChangeNotification() {
  const [show, setShow] = useState(false);
  const [releaseMessage, setReleaseMessage] = useState<string | null>(null);

  useEffect(() => {
    // Hole die zuletzt gesehene Version aus localStorage
    const lastSeenVersion = localStorage.getItem(VERSION_KEY);
    
    // Wenn es eine neue Version ist
    if (lastSeenVersion && lastSeenVersion !== APP_VERSION) {
      console.log(`Version gewechselt von ${lastSeenVersion} zu ${APP_VERSION}`);
      
      // Prüfe ob es Release-Notes für diese Version gibt
      const releaseNote = getReleaseNote(APP_VERSION);
      
      if (releaseNote) {
        setReleaseMessage(releaseNote.message);
        setShow(true);
      } else {
        // Auch ohne Release-Note einen generischen Hinweis zeigen
        setReleaseMessage('Die App wurde aktualisiert.');
        setShow(true);
      }
    }
    
    // Speichere die aktuelle Version (auch beim ersten Start)
    localStorage.setItem(VERSION_KEY, APP_VERSION);
  }, []);

  const handleClose = () => {
    setShow(false);
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>
          🎉 App aktualisiert
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p className="mb-2">
          <strong>Version {APP_VERSION}</strong>
        </p>
        {releaseMessage && (
          <p className="mb-0">{releaseMessage}</p>
        )}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="primary" onClick={handleClose}>
          Verstanden
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
