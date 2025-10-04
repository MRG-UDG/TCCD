import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import { Modal, Button } from 'react-bootstrap';
import { Navigation } from './components/Navigation';
import { PWAUpdatePrompt } from './components/PWAUpdatePrompt';
import { PWAInstallPrompt } from './components/PWAInstallPrompt';
import { PWABottomNav } from './components/PWABottomNav';
import { PWAHeader } from './components/PWAHeader';
import { useIsPWA } from './hooks/useIsPWA';
import { useTheme } from './hooks/useTheme';
import { useAutoInitializeDB } from './hooks/useAutoInitializeDB';
import { APP_VERSION } from './version';
import { getReleaseNotesBetween } from './releaseNotes';
import { HomePage } from './pages/HomePage';
import { NewQuizPage } from './pages/NewQuizPage';
import { QuizPage } from './pages/QuizPage';
import { ResumeQuizPage } from './pages/ResumeQuizPage';
import { StatsPage } from './pages/StatsPage';
import { AchievementsPage } from './pages/AchievementsPage';
import { LevelPage } from './pages/LevelPage';
import ChallengesPage from './pages/ChallengesPage';
import { QuestionsPage } from './pages/QuestionsPage';
import { PDFViewerPage } from './pages/PDFViewerPage';
import { SettingsPage } from './pages/SettingsPage';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

const VERSION_KEY = 'app-last-seen-version';

// Versionsprüfung SYNCHRON beim Modul-Import (vor React)
const checkVersionSync = () => {
  const lastSeenVersion = localStorage.getItem(VERSION_KEY);
  const hasNewVersion = lastSeenVersion && lastSeenVersion !== APP_VERSION;
  
  // Hole alle Release Notes zwischen alter und neuer Version
  const releaseNotes = hasNewVersion 
    ? getReleaseNotesBetween(lastSeenVersion, APP_VERSION)
    : [];
  
  // Speichere aktuelle Version sofort
  localStorage.setItem(VERSION_KEY, APP_VERSION);
  
  return {
    hasNewVersion: !!hasNewVersion,
    oldVersion: lastSeenVersion,
    releaseNotes
  };
};

// Führe Check SOFORT aus (vor React-Rendering)
const versionInfo = checkVersionSync();

function App() {
  const { isInitializing } = useAutoInitializeDB();
  const isPWA = useIsPWA();
  // Initialisiere Theme-System (setzt data-bs-theme Attribut)
  useTheme();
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
        size="lg"
      >
        <Modal.Header>
          <Modal.Title>
            🎉 App aktualisiert
            {versionInfo.oldVersion && (
              <span className="ms-2 text-muted" style={{ fontSize: '0.9rem' }}>
                {versionInfo.oldVersion} → {APP_VERSION}
              </span>
            )}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ maxHeight: '60vh', overflowY: 'auto' }}>
          {versionInfo.releaseNotes.length > 0 ? (
            <div>
              <p className="text-muted mb-3">
                <strong>Was ist neu?</strong> Hier sind alle Änderungen seit deinem letzten Besuch:
              </p>
              {versionInfo.releaseNotes.map((note, index) => (
                <div 
                  key={note.version}
                  className="mb-3 pb-3"
                  style={{
                    borderBottom: index < versionInfo.releaseNotes.length - 1 
                      ? '1px solid var(--bs-border-color)' 
                      : 'none'
                  }}
                >
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <span 
                      className="badge bg-primary"
                      style={{ fontSize: '0.75rem' }}
                    >
                      v{note.version}
                    </span>
                    {note.date && (
                      <small className="text-muted">
                        {new Date(note.date).toLocaleDateString('de-DE')}
                      </small>
                    )}
                  </div>
                  <p className="mb-0">{note.message}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="mb-0">Die App wurde aktualisiert.</p>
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
      <div className="min-vh-100 bg-light d-flex flex-column">
        <Navigation />
        <PWAHeader />
        {isPWA && <div className="pwa-header-spacer" />}
        {isInitializing ? (
          <div className="container py-5 text-center flex-grow-1">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Initialisiere Datenbank...</span>
            </div>
            <p className="mt-3 text-muted">Lade Fragen...</p>
          </div>
        ) : (
          <div className="flex-grow-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/quiz/new" element={<NewQuizPage />} />
              <Route path="/quiz/active" element={<QuizPage />} />
              <Route path="/quiz/resume" element={<ResumeQuizPage />} />
              <Route path="/stats" element={<StatsPage />} />
              <Route path="/trophies" element={<AchievementsPage />} />
              {/* Redirect alte URL */}
              <Route path="/achievements" element={<Navigate to="/trophies" replace />} />
              <Route path="/level" element={<LevelPage />} />
              <Route path="/challenges" element={<ChallengesPage />} />
              <Route path="/questions" element={<QuestionsPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="/pdf" element={<PDFViewerPage />} />
            </Routes>
          </div>
        )}
        
        {/* PWA Bottom Navigation */}
        <PWABottomNav />
        
        {/* Spacer für PWA Bottom Nav damit Content nicht überdeckt wird */}
        {isPWA && <div className="pwa-content-spacer" />}
        
        <footer className="mt-5 py-4 text-center" style={{ backgroundColor: 'var(--bs-dark)', color: 'var(--bs-light)' }}>
          <div className="container">
            <p className="mb-1">TCCD Quiz Trainer - TYPO3 CMS Certified Developer</p>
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
