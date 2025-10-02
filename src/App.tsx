import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { PWAUpdatePrompt } from './components/PWAUpdatePrompt';
import { PWAInstallPrompt } from './components/PWAInstallPrompt';
import { VersionChangeNotification } from './components/VersionChangeNotification';
import { useAutoInitializeDB } from './hooks/useAutoInitializeDB';
import { APP_VERSION } from './version';
import { HomePage } from './pages/HomePage';
import { NewQuizPage } from './pages/NewQuizPage';
import { QuizPage } from './pages/QuizPage';
import { StatsPage } from './pages/StatsPage';
import { QuestionsPage } from './pages/QuestionsPage';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';

function App() {
  const { isInitializing } = useAutoInitializeDB();

  return (
    <BrowserRouter>
      <PWAUpdatePrompt />
      <PWAInstallPrompt />
      <VersionChangeNotification />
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
            <Route path="/stats" element={<StatsPage />} />
            <Route path="/questions" element={<QuestionsPage />} />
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
