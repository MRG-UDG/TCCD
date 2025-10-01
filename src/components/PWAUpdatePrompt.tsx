import { useRegisterSW } from 'virtual:pwa-register/react';
import { Toast, ToastContainer } from 'react-bootstrap';

export function PWAUpdatePrompt() {
  const {
    offlineReady: [offlineReady, setOfflineReady],
    needRefresh: [needRefresh, setNeedRefresh],
    updateServiceWorker,
  } = useRegisterSW({
    onRegistered(r: any) {
      console.log('SW Registered: ' + r);
    },
    onRegisterError(error: any) {
      console.log('SW registration error', error);
    },
  });

  const close = () => {
    setOfflineReady(false);
    setNeedRefresh(false);
  };

  return (
    <ToastContainer position="bottom-end" className="p-3">
      {(offlineReady || needRefresh) && (
        <Toast show={true} onClose={close} bg="primary">
          <Toast.Header closeButton={true}>
            <strong className="me-auto">
              {offlineReady ? '🎉 App bereit für Offline-Nutzung' : '🔄 Update verfügbar'}
            </strong>
          </Toast.Header>
          <Toast.Body className="text-white">
            {offlineReady ? (
              <p className="mb-0">Die App kann jetzt auch offline genutzt werden!</p>
            ) : (
              <>
                <p className="mb-2">Eine neue Version der App ist verfügbar.</p>
                <button
                  className="btn btn-light btn-sm me-2"
                  onClick={() => updateServiceWorker(true)}
                >
                  Jetzt aktualisieren
                </button>
                <button className="btn btn-outline-light btn-sm" onClick={close}>
                  Später
                </button>
              </>
            )}
          </Toast.Body>
        </Toast>
      )}
    </ToastContainer>
  );
}
