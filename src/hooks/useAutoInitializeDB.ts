import { useEffect, useState } from 'react';
import { db } from '../db/database';
import { questions as initialQuestions } from '../db/questions';
import { initializeAchievements, initializeUserProgress } from '../utils/achievementLogic';
import { initializeChallenges } from '../utils/challengeLogic';

export function useAutoInitializeDB() {
  const [isInitializing, setIsInitializing] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    checkAndInitialize();
  }, []);

  const checkAndInitialize = async () => {
    try {
      const count = await db.questions.count();
      
      if (count === 0) {
        console.log('Datenbank ist leer - initialisiere automatisch...');
        setIsInitializing(true);
        
        await db.questions.bulkAdd(initialQuestions as any);
        
        console.log(`✓ ${initialQuestions.length} Fragen erfolgreich geladen`);
        setIsInitialized(true);
        setIsInitializing(false);
      } else {
        console.log(`Datenbank bereits initialisiert (${count} Fragen)`);
        setIsInitialized(true);
      }
      
      // Achievements & User Progress immer initialisieren (falls noch nicht vorhanden)
      await initializeAchievements();
      await initializeUserProgress();
      console.log('✓ Achievements & User Progress initialisiert');
      
      // Challenges initialisieren (generiert tägliche und wöchentliche Challenges)
      await initializeChallenges();
      console.log('✓ Challenges initialisiert');
      
    } catch (error) {
      console.error('Fehler bei der Auto-Initialisierung:', error);
      setIsInitializing(false);
    }
  };

  return { isInitializing, isInitialized };
}
