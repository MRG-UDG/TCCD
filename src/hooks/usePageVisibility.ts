import { useEffect, useRef } from 'react';

/**
 * Hook zur Pause-Erkennung (Tab/App im Hintergrund)
 * Pausiert Timer wenn Seite nicht sichtbar ist
 * 
 * @param onPause - Callback wenn Seite unsichtbar wird
 * @param onResume - Callback wenn Seite wieder sichtbar wird
 * 
 * @example
 * usePageVisibility(
 *   () => console.log('Paused'),
 *   () => console.log('Resumed')
 * );
 */
export function usePageVisibility(
  onPause?: () => void,
  onResume?: () => void
) {
  const isPausedRef = useRef(false);

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        // Tab/App im Hintergrund
        if (!isPausedRef.current) {
          isPausedRef.current = true;
          onPause?.();
        }
      } else {
        // Tab/App wieder im Vordergrund
        if (isPausedRef.current) {
          isPausedRef.current = false;
          onResume?.();
        }
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [onPause, onResume]);

  return isPausedRef.current;
}

/**
 * Hook für Timer mit automatischer Pause bei Inaktivität
 * Startet bei 0 und zählt nur hoch wenn Seite sichtbar ist
 * 
 * @returns [seconds, isPaused, reset]
 * 
 * @example
 * const [seconds, isPaused, reset] = useVisibilityAwareTimer();
 * // seconds = aktuelle Sekunden
 * // isPaused = true wenn im Hintergrund
 * // reset() = Timer zurücksetzen
 */
export function useVisibilityAwareTimer(): [number, boolean, () => void] {
  const [seconds, setSeconds] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<number | null>(null);

  const reset = () => {
    setSeconds(0);
  };

  usePageVisibility(
    () => {
      // Pause
      setIsPaused(true);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    },
    () => {
      // Resume
      setIsPaused(false);
      startTimer();
    }
  );

  const startTimer = () => {
    if (intervalRef.current) return; // Bereits gestartet
    
    intervalRef.current = window.setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);
  };

  useEffect(() => {
    startTimer();

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return [seconds, isPaused, reset];
}

// Nur die Imports
import { useState } from 'react';
