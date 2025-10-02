import { ProgressBar } from 'react-bootstrap';
import { useProgressBar } from '../hooks/useProgressBar';

interface AnimatedProgressBarProps {
  percentage: number;
  variant?: 'success' | 'info' | 'warning' | 'danger' | 'primary';
  duration?: number;
  delay?: number;
}

/**
 * Animierte Progress Bar Komponente
 * Baut sich von links nach rechts auf
 */
export function AnimatedProgressBar({ 
  percentage, 
  variant = 'primary', 
  duration = 1200,
  delay = 0
}: AnimatedProgressBarProps) {
  const animatedProgress = useProgressBar({ 
    end: percentage, 
    duration,
    delay 
  });

  return (
    <ProgressBar 
      now={animatedProgress} 
      variant={variant}
      style={{ transition: 'none' }} // React-Bootstrap's eigene Transition deaktivieren
    />
  );
}
