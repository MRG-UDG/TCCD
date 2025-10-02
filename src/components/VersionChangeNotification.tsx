import { useState, useEffect } from 'react';
import { Modal, Button } from 'react-bootstrap';
import { APP_VERSION } from '../version';
import { getReleaseNote } from '../releaseNotes';

const VERSION_KEY = 'app-last-seen-version';

// Prüfe Version sofort beim Modul-Import (vor React-Rendering)
const checkVersion = () => {
  const lastSeenVersion = localStorage.getItem(VERSION_KEY);
  const hasNewVersion = lastSeenVersion && lastSeenVersion !== APP_VERSION;
  const releaseNote = hasNewVersion ? getReleaseNote(APP_VERSION) : null;
  
  return {
    hasNewVersion,
    releaseMessage: releaseNote?.message || (hasNewVersion ? 'Die App wurde aktualisiert.' : null)
  };
};

// Führe Check sofort aus
const versionCheck = checkVersion();

export function VersionChangeNotification() {
  const [show, setShow] = useState(!!versionCheck.hasNewVersion);
  const [releaseMessage] = useState<string | null>(versionCheck.releaseMessage);

  useEffect(() => {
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
