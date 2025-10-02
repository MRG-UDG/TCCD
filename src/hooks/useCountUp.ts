import { useState, useEffect } from 'react';

interface UseCountUpOptions {
  end: number;
  duration?: number;
  decimals?: number;
  start?: number;
}

/**
 * Hook für animiertes Hochzählen von Zahlen
 * @param end Zielwert
 * @param duration Animationsdauer in Millisekunden (default: 1000)
 * @param decimals Anzahl Dezimalstellen (default: 0)
 * @param start Startwert (default: 0)
 * @returns Aktueller animierter Wert
 */
export function useCountUp({ end, duration = 1000, decimals = 0, start = 0 }: UseCountUpOptions): string {
  const [count, setCount] = useState(start);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Easing-Funktion für smoothe Animation (easeOutExpo)
      const easeOutExpo = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      
      const currentCount = start + (end - start) * easeOutExpo;
      setCount(currentCount);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };

    window.requestAnimationFrame(step);
  }, [end, duration, start]);

  return decimals > 0 ? count.toFixed(decimals) : Math.floor(count).toString();
}
