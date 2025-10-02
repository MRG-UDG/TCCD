import { useState, useEffect } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

type Platform = 'android' | 'ios' | 'desktop' | 'unknown';

export function PWAInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [platform, setPlatform] = useState<Platform>('unknown');
  const [showPrompt, setShowPrompt] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Prüfe ob bereits installiert
    if (window.matchMedia('(display-mode: standalone)').matches) {
      return;
    }

    // Prüfe ob bereits dauerhaft dismissed
    const permanentlyDismissed = localStorage.getItem('pwa-install-dismissed');
    if (permanentlyDismissed === 'true') {
      return;
    }

    // Erkenne Plattform
    const userAgent = navigator.userAgent.toLowerCase();
    const isIOS = /iphone|ipad|ipod/.test(userAgent);
    const isAndroid = /android/.test(userAgent);
    const isDesktop = !isIOS && !isAndroid;

    if (isIOS) {
      setPlatform('ios');
      setShowPrompt(true);
    } else if (isAndroid) {
      setPlatform('android');
    } else if (isDesktop) {
      setPlatform('desktop');
    }

    // beforeinstallprompt Event Handler (Chrome/Edge/Android)
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      const promptEvent = e as BeforeInstallPromptEvent;
      setDeferredPrompt(promptEvent);
      setShowPrompt(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      return;
    }

    // Zeige den nativen Installationsdialog
    deferredPrompt.prompt();

    // Warte auf die Benutzerentscheidung
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      console.log('PWA wurde installiert');
    }

    // Cleanup
    setDeferredPrompt(null);
    setShowPrompt(false);
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    setDismissed(true);
    localStorage.setItem('pwa-install-dismissed', 'true');
  };

  if (!showPrompt || dismissed) {
    return null;
  }

  // iOS Installationshinweis
  if (platform === 'ios' && !deferredPrompt) {
    return (
      <div className="alert alert-info alert-dismissible fade show m-3" role="alert">
        <h6 className="alert-heading">
          📱 Als App installieren
        </h6>
        <p className="mb-2 small">
          Installiere diese App auf deinem iPhone: Tippe auf das{' '}
          <strong>Teilen-Symbol</strong> <span style={{ fontSize: '1.2em' }}>⬆️</span> und dann auf{' '}
          <strong>"Zum Home-Bildschirm"</strong>.
        </p>
        <button
          type="button"
          className="btn-close"
          onClick={handleDismiss}
          aria-label="Schließen"
        ></button>
      </div>
    );
  }

  // Android/Desktop mit installbarem Prompt
  if (deferredPrompt) {
    return (
      <div className="alert alert-primary alert-dismissible fade show m-3 d-flex align-items-center" role="alert">
        <div className="flex-grow-1">
          <h6 className="alert-heading mb-1">
            📲 App installieren
          </h6>
          <p className="mb-2 small">
            Installiere den TCCD Quiz Trainer für schnellen Zugriff und Offline-Nutzung.
          </p>
        </div>
        <div className="ms-3">
          <button
            type="button"
            className="btn btn-primary btn-sm me-2"
            onClick={handleInstallClick}
          >
            ⬇️ Installieren
          </button>
        </div>
        <button
          type="button"
          className="btn-close"
          onClick={handleDismiss}
          aria-label="Schließen"
        ></button>
      </div>
    );
  }

  // Fallback für unbekannte Plattformen
  if (platform === 'unknown') {
    return (
      <div className="alert alert-secondary alert-dismissible fade show m-3" role="alert">
        <h6 className="alert-heading">
          ℹ️ PWA verfügbar
        </h6>
        <p className="mb-0 small">
          Diese App kann als Progressive Web App installiert werden. 
          Nutze die Installationsoption deines Browsers.
        </p>
        <button
          type="button"
          className="btn-close"
          onClick={handleDismiss}
          aria-label="Schließen"
        ></button>
      </div>
    );
  }

  return null;
}
