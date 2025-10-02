import { useState, useEffect } from 'react';

interface UseProgressBarOptions {
  end: number;
  duration?: number;
  delay?: number;
}

/**
 * Hook für animierte Progress Bar (0 bis end Prozent)
 * @param end Zielwert in Prozent (0-100)
 * @param duration Animationsdauer in Millisekunden (default: 1000)
 * @param delay Verzögerung vor Start in Millisekunden (default: 0)
 * @returns Aktueller animierter Prozentwert
 */
export function useProgressBar({ end, duration = 1000, delay = 0 }: UseProgressBarOptions): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const startAnimation = () => {
      let startTimestamp: number | null = null;
      
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const elapsed = timestamp - startTimestamp;
        const progressValue = Math.min(elapsed / duration, 1);
        
        // Easing-Funktion für smoothe Animation (easeOutCubic)
        const easeOutCubic = 1 - Math.pow(1 - progressValue, 3);
        
        const currentProgress = end * easeOutCubic;
        setProgress(currentProgress);

        if (progressValue < 1) {
          window.requestAnimationFrame(step);
        } else {
          setProgress(end);
        }
      };

      window.requestAnimationFrame(step);
    };

    // Animation mit optionaler Verzögerung starten
    const timer = setTimeout(startAnimation, delay);
    
    return () => clearTimeout(timer);
  }, [end, duration, delay]);

  return progress;
}
