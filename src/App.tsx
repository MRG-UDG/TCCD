import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useState } from 'react';
import { Modal, Button } from 'react-bootstrap';
import { Navigation } from './components/Navigation';
import { PWAUpdatePrompt } from './components/PWAUpdatePrompt';
import { PWAInstallPrompt } from './components/PWAInstallPrompt';
import { useAutoInitializeDB } from './hooks/useAutoInitializeDB';
import { APP_VERSION } from './version';
import { getReleaseNote } from './releaseNotes';
import { HomePage } from './pages/HomePage';
import { NewQuizPage } from './pages/NewQuizPage';
import { QuizPage } from './pages/QuizPage';
import { ResumeQuizPage } from './pages/ResumeQuizPage';
import { StatsPage } from './pages/StatsPage';
import { QuestionsPage } from './pages/QuestionsPage';
import { PDFViewerPage } from './pages/PDFViewerPage';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

const VERSION_KEY = 'app-last-seen-version';

// Versionsprüfung SYNCHRON beim Modul-Import (vor React)
const checkVersionSync = () => {
  const lastSeenVersion = localStorage.getItem(VERSION_KEY);
  const hasNewVersion = lastSeenVersion && lastSeenVersion !== APP_VERSION;
  const releaseNote = hasNewVersion ? getReleaseNote(APP_VERSION) : null;
  
  // Speichere aktuelle Version sofort
  localStorage.setItem(VERSION_KEY, APP_VERSION);
  
  return {
    hasNewVersion: !!hasNewVersion,
    releaseMessage: releaseNote?.message || (hasNewVersion ? 'Die App wurde aktualisiert.' : null)
  };
};

// Führe Check SOFORT aus (vor React-Rendering)
const versionInfo = checkVersionSync();

function App() {
  const { isInitializing } = useAutoInitializeDB();
  const [showVersionModal, setShowVersionModal] = useState(versionInfo.hasNewVersion);
  const [versionChecked, setVersionChecked] = useState(!versionInfo.hasNewVersion);

  const handleCloseVersionModal = () => {
    setShowVersionModal(false);
    setVersionChecked(true);
  };

  // Blockiere App bis Version bestätigt wurde
  if (!versionChecked) {
    return (
      <Modal 
        show={showVersionModal} 
        onHide={handleCloseVersionModal} 
        centered 
        backdrop="static" 
        keyboard={false}
      >
        <Modal.Header>
          <Modal.Title>🎉 App aktualisiert</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p className="mb-2">
            <strong>Version {APP_VERSION}</strong>
          </p>
          {versionInfo.releaseMessage && (
            <p className="mb-0">{versionInfo.releaseMessage}</p>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="primary" onClick={handleCloseVersionModal}>
            Verstanden
          </Button>
        </Modal.Footer>
      </Modal>
    );
  }

  return (
    <BrowserRouter>
      <PWAUpdatePrompt />
      <PWAInstallPrompt />
      <div className="min-vh-100 bg-light">
        <Navigation />
        {isInitializing ? (
          <div className="container py-5 text-center">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Initialisiere Datenbank...</span>
            </div>
            <p className="mt-3 text-muted">Lade Fragen...</p>
          </div>
        ) : (
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/quiz/new" element={<NewQuizPage />} />
            <Route path="/quiz/active" element={<QuizPage />} />
            <Route path="/quiz/resume" element={<ResumeQuizPage />} />
            <Route path="/stats" element={<StatsPage />} />
            <Route path="/questions" element={<QuestionsPage />} />
            <Route path="/pdf" element={<PDFViewerPage />} />
          </Routes>
        )}
        
        <footer className="mt-5 py-4 bg-dark text-white text-center">
          <div className="container">
            <p className="mb-1">TCCD Quiz Trainer - TYPO3 Certified Developer</p>
            <small>
              Basierend auf dem offiziellen Study Guide (3rd Edition) • Version {APP_VERSION}
            </small>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
