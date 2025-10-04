import { db, Challenge, QuizSession } from '../db/database';
import {
  DAILY_CHALLENGE_TEMPLATES,
  WEEKLY_CHALLENGE_TEMPLATES,
  getRandomTemplate,
  generateChallengeId,
  getChallengeDates
} from './challenges';
import { updateUserProgress } from './achievementLogic';

/**
 * Generiert die tägliche Challenge für heute
 */
export async function generateDailyChallenge(): Promise<Challenge> {
  const today = new Date();
  const challengeId = generateChallengeId('daily', today);
  
  // Check ob bereits existiert
  const existing = await db.challenges.get(challengeId);
  if (existing) {
    return existing;
  }
  
  // Wähle zufälliges Template
  const template = getRandomTemplate(DAILY_CHALLENGE_TEMPLATES);
  const { startDate, endDate } = getChallengeDates('daily', today);
  
  const challenge: Challenge = {
    id: challengeId,
    type: 'daily',
    challengeType: template.challengeType,
    category: template.category,
    name: template.name,
    description: template.description,
    icon: template.icon,
    requirements: template.requirements,
    rewards: template.rewards,
    startDate,
    endDate,
    completed: false,
    progress: 0
  };
  
  await db.challenges.add(challenge);
  return challenge;
}

/**
 * Generiert die wöchentliche Challenge
 */
export async function generateWeeklyChallenge(): Promise<Challenge> {
  const today = new Date();
  const challengeId = generateChallengeId('weekly', today);
  
  // Check ob bereits existiert
  const existing = await db.challenges.get(challengeId);
  if (existing) {
    return existing;
  }
  
  // Wähle zufälliges Template
  const template = getRandomTemplate(WEEKLY_CHALLENGE_TEMPLATES);
  const { startDate, endDate } = getChallengeDates('weekly', today);
  
  const challenge: Challenge = {
    id: challengeId,
    type: 'weekly',
    challengeType: template.challengeType,
    category: template.category,
    name: template.name,
    description: template.description,
    icon: template.icon,
    requirements: template.requirements,
    rewards: template.rewards,
    startDate,
    endDate,
    completed: false,
    progress: 0
  };
  
  await db.challenges.add(challenge);
  return challenge;
}

/**
 * Holt die aktuelle tägliche Challenge
 */
export async function getTodayChallenge(): Promise<Challenge> {
  const today = new Date();
  const challengeId = generateChallengeId('daily', today);
  
  let challenge = await db.challenges.get(challengeId);
  if (!challenge) {
    challenge = await generateDailyChallenge();
  }
  
  return challenge;
}

/**
 * Holt die aktuelle wöchentliche Challenge
 */
export async function getCurrentWeekChallenge(): Promise<Challenge> {
  const today = new Date();
  const challengeId = generateChallengeId('weekly', today);
  
  let challenge = await db.challenges.get(challengeId);
  if (!challenge) {
    challenge = await generateWeeklyChallenge();
  }
  
  return challenge;
}

/**
 * Überprüft alle aktiven Challenges nach einer abgeschlossenen Quiz-Session
 */
export async function checkChallengesAfterQuiz(sessionId: number): Promise<{ challengeId: string; completed: boolean }[]> {
  const session = await db.sessions.get(sessionId);
  if (!session || !session.completedAt) {
    return [];
  }
  
  const results: { challengeId: string; completed: boolean }[] = [];
  
  // Hole aktive Challenges (heute und diese Woche)
  const dailyChallenge = await getTodayChallenge();
  const weeklyChallenge = await getCurrentWeekChallenge();
  
  const challenges = [dailyChallenge, weeklyChallenge].filter(c => !c.completed);
  
  for (const challenge of challenges) {
    const completed = await checkChallengeCompletion(challenge, session);
    
    if (completed) {
      // Challenge als abgeschlossen markieren
      await db.challenges.update(challenge.id, {
        completed: true,
        completedAt: new Date(),
        progress: 100
      });
      
      // XP Belohnung vergeben
      const currentProgress = await db.userProgress.get(1);
      if (currentProgress) {
        await updateUserProgress({
          totalXP: currentProgress.totalXP + challenge.rewards.xp
        });
      }
      
      results.push({ challengeId: challenge.id, completed: true });
    } else {
      // Progress updaten
      const progress = calculateChallengeProgress(challenge, session);
      await db.challenges.update(challenge.id, { progress });
      results.push({ challengeId: challenge.id, completed: false });
    }
  }
  
  return results;
}

/**
 * Überprüft ob eine Challenge durch diese Session erfüllt wurde
 */
async function checkChallengeCompletion(challenge: Challenge, session: QuizSession): Promise<boolean> {
  const req = challenge.requirements;
  
  console.log(`💪 Challenge Check: ${challenge.name}`);
  console.log('  Requirements:', req);
  console.log('  Session:', {
    totalQuestions: session.totalQuestions,
    correctAnswers: session.correctAnswers,
    totalTimeSpent: session.totalTimeSpent
  });
  
  // 1. Check: Anzahl der Fragen
  if (session.totalQuestions < req.questionCount) {
    console.log('  ❌ Nicht genügend Fragen:', session.totalQuestions, '<', req.questionCount);
    return false;
  }
  console.log('  ✓ Fragen-Anzahl OK');
  
  // 2. Check: Kategorien (wenn spezifiziert)
  if (req.categories && req.categories.length > 0) {
    // Prüfe ob alle Fragen aus den erlaubten Kategorien stammen
    if (session.questionIds) {
      const questions = await db.questions.bulkGet(session.questionIds);
      const allFromRequiredCategories = questions.every(q => 
        q && req.categories!.includes(q.category)
      );
      
      if (!allFromRequiredCategories) {
        console.log('  ❌ Nicht alle Fragen aus erlaubten Kategorien');
        console.log('    Erlaubte Kategorien:', req.categories);
        console.log('    Fragen-Kategorien:', questions.map(q => q?.category));
        return false;
      }
      console.log('  ✓ Kategorien OK');
    }
  }
  
  // 3. Check: Zeit-Limit (wenn spezifiziert)
  if (req.timeLimit && session.totalTimeSpent) {
    if (session.totalTimeSpent > req.timeLimit) {
      console.log('  ❌ Zeit-Limit überschritten:', session.totalTimeSpent, '>', req.timeLimit);
      return false;
    }
    console.log('  ✓ Zeit-Limit OK');
  }
  
  // 4. Check: Genauigkeit
  const accuracy = (session.correctAnswers / session.totalQuestions) * 100;
  console.log('  Genauigkeit:', accuracy.toFixed(1) + '%');
  
  if (req.perfectRequired) {
    const isPerfect = accuracy === 100;
    console.log('  Perfect Required:', isPerfect ? '✓ JA' : '❌ NEIN');
    return isPerfect;
  }
  
  if (req.minAccuracy) {
    const meetsAccuracy = accuracy >= req.minAccuracy;
    console.log('  Min Accuracy Required:', req.minAccuracy + '%', meetsAccuracy ? '✓ JA' : '❌ NEIN');
    return meetsAccuracy;
  }
  
  console.log('  ✓ Challenge erfüllt!');
  return true;
}

/**
 * Berechnet den Fortschritt einer Challenge basierend auf der Session
 */
function calculateChallengeProgress(challenge: Challenge, session: QuizSession): number {
  const req = challenge.requirements;
  let progressPoints = 0;
  let totalPoints = 0;
  
  // 1. Fragen-Fortschritt (50% des Gesamtfortschritts)
  totalPoints += 50;
  const questionProgress = Math.min((session.totalQuestions / req.questionCount), 1);
  progressPoints += questionProgress * 50;
  
  // 2. Genauigkeits-Fortschritt (50% des Gesamtfortschritts, nur wenn Fragen vollständig)
  if (session.totalQuestions >= req.questionCount) {
    totalPoints += 50;
    const accuracy = (session.correctAnswers / session.totalQuestions) * 100;
    
    if (req.perfectRequired) {
      // Bei Perfect-Requirement: Alles oder nichts
      progressPoints += (accuracy === 100) ? 50 : 0;
    } else if (req.minAccuracy) {
      // Bei Min-Accuracy: Prozentual
      const accuracyProgress = Math.min(accuracy / req.minAccuracy, 1);
      progressPoints += accuracyProgress * 50;
    } else {
      // Keine Accuracy-Anforderung: volle Punkte
      progressPoints += 50;
    }
  }
  
  return Math.round((progressPoints / totalPoints) * 100);
}

/**
 * Holt alle abgeschlossenen Challenges
 */
export async function getCompletedChallenges(): Promise<Challenge[]> {
  return await db.challenges
    .filter(c => c.completed === true)
    .reverse()
    .sortBy('completedAt');
}

/**
 * Holt Challenge-Statistiken
 */
export async function getChallengeStats() {
  const allChallenges = await db.challenges.toArray();
  const dailyChallenges = allChallenges.filter(c => c.type === 'daily');
  const weeklyChallenges = allChallenges.filter(c => c.type === 'weekly');
  
  const dailyCompleted = dailyChallenges.filter(c => c.completed).length;
  const weeklyCompleted = weeklyChallenges.filter(c => c.completed).length;
  
  const totalXPFromChallenges = allChallenges
    .filter(c => c.completed)
    .reduce((sum, c) => sum + c.rewards.xp, 0);
  
  return {
    totalChallenges: allChallenges.length,
    completedChallenges: dailyCompleted + weeklyCompleted,
    dailyCompleted,
    weeklyCompleted,
    totalXPEarned: totalXPFromChallenges,
    completionRate: allChallenges.length > 0 
      ? Math.round(((dailyCompleted + weeklyCompleted) / allChallenges.length) * 100)
      : 0
  };
}

/**
 * Initialisiert Challenges beim App-Start
 */
export async function initializeChallenges() {
  await generateDailyChallenge();
  await generateWeeklyChallenge();
}

/**
 * Löscht abgelaufene Challenges (älter als 30 Tage)
 */
export async function cleanupOldChallenges() {
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  
  const oldChallenges = await db.challenges
    .filter(c => c.endDate < thirtyDaysAgo)
    .toArray();
  
  for (const challenge of oldChallenges) {
    await db.challenges.delete(challenge.id);
  }
}
