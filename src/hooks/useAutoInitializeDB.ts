import { useEffect, useState } from 'react';
import { db } from '../db/database';
import { questions as initialQuestions } from '../db/questions';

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
    } catch (error) {
      console.error('Fehler bei der Auto-Initialisierung:', error);
      setIsInitializing(false);
    }
  };

  return { isInitializing, isInitialized };
}
