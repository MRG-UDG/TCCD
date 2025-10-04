import { db, QuestionResult } from '../db/database';
import { getUserProgress, updateUserProgress } from './achievementLogic';

/**
 * Level-Titel nach TYPO3-Expertise
 */
export const LEVEL_TITLES: Record<number, string> = {
  1: 'Junior Developer',
  2: 'Developer',
  3: 'Senior Developer',
  4: 'Team Lead',
  5: 'TYPO3 Specialist',
  6: 'Solution Architect',
  7: 'TYPO3 Expert',
  8: 'CMS Master'
};

/**
 * XP-Anforderungen pro Level (kumulativ)
 */
export const XP_REQUIREMENTS: Record<number, number> = {
  1: 0,        // Level 1: Start
  2: 100,      // Level 2: 100 XP
  3: 300,      // Level 3: 300 XP
  4: 600,      // Level 4: 600 XP
  5: 1000,     // Level 5: 1000 XP
  6: 1500,     // Level 6: 1500 XP
  7: 2500,     // Level 7: 2500 XP
  8: 4000      // Level 8: 4000 XP (Master)
};

/**
 * Maximales Level
 */
export const MAX_LEVEL = 8;

/**
 * XP-Vergabe-Regeln
 */
export const XP_REWARDS = {
  CORRECT_ANSWER: 10,
  CORRECT_HARD: 20,      // Schwere Frage korrekt
  QUIZ_PASSED: 50,       // Quiz mit 70%+ bestanden
  PERFECT_QUIZ: 100,     // 100% Quiz
  WRONG_ANSWER: -5       // Malus für falsche Antworten
};

/**
 * Berechnet das Level basierend auf XP
 */
export function calculateLevel(xp: number): number {
  for (let level = MAX_LEVEL; level >= 1; level--) {
    if (xp >= XP_REQUIREMENTS[level]) {
      return level;
    }
  }
  return 1;
}

/**
 * Gibt zurück, wie viel XP für das nächste Level benötigt wird
 */
export function getXPForNextLevel(currentLevel: number): number | null {
  if (currentLevel >= MAX_LEVEL) {
    return null; // Max Level erreicht
  }
  return XP_REQUIREMENTS[currentLevel + 1];
}

/**
 * Gibt zurück, wie viel XP im aktuellen Level bereits erreicht wurden
 */
export function getXPProgressInCurrentLevel(totalXP: number, currentLevel: number): number {
  const currentLevelXP = XP_REQUIREMENTS[currentLevel];
  return totalXP - currentLevelXP;
}

/**
 * Gibt zurück, wie viel XP im aktuellen Level benötigt werden
 */
export function getXPRequiredForCurrentLevel(currentLevel: number): number {
  if (currentLevel >= MAX_LEVEL) {
    return 0;
  }
  const currentLevelXP = XP_REQUIREMENTS[currentLevel];
  const nextLevelXP = XP_REQUIREMENTS[currentLevel + 1];
  return nextLevelXP - currentLevelXP;
}

/**
 * Berechnet XP-Gewinn für eine abgeschlossene Quiz-Session
 */
export async function calculateXPGain(
  questionResults: QuestionResult[],
  correctAnswers: number,
  totalQuestions: number
): Promise<{ totalXP: number; breakdown: XPBreakdown }> {
  let xp = 0;
  const breakdown: XPBreakdown = {
    correctAnswers: 0,
    correctHardQuestions: 0,
    wrongAnswers: 0,
    quizPassedBonus: 0,
    perfectQuizBonus: 0
  };

  // XP pro Frage
  for (const result of questionResults) {
    const question = await db.questions.get(result.questionId);
    
    if (result.correct) {
      if (question?.difficulty === 'hard') {
        xp += XP_REWARDS.CORRECT_HARD;
        breakdown.correctHardQuestions += XP_REWARDS.CORRECT_HARD;
      } else {
        xp += XP_REWARDS.CORRECT_ANSWER;
        breakdown.correctAnswers += XP_REWARDS.CORRECT_ANSWER;
      }
    } else {
      xp += XP_REWARDS.WRONG_ANSWER;
      breakdown.wrongAnswers += XP_REWARDS.WRONG_ANSWER;
    }
  }

  // Bonus für bestandene Quiz (70%+)
  const successRate = correctAnswers / totalQuestions;
  if (successRate >= 0.7) {
    xp += XP_REWARDS.QUIZ_PASSED;
    breakdown.quizPassedBonus = XP_REWARDS.QUIZ_PASSED;
  }

  // Bonus für perfekte Quiz (100%)
  if (successRate === 1.0) {
    xp += XP_REWARDS.PERFECT_QUIZ;
    breakdown.perfectQuizBonus = XP_REWARDS.PERFECT_QUIZ;
  }

  return { 
    totalXP: Math.max(0, xp), // Nie negativ
    breakdown 
  };
}

/**
 * Fügt XP hinzu und updated das Level
 * @returns Object mit neuem Level, XP und ob ein Level-Up stattgefunden hat
 */
export async function addXP(xpToAdd: number): Promise<{
  newXP: number;
  newLevel: number;
  leveledUp: boolean;
  oldLevel: number;
}> {
  const progress = await getUserProgress();
  const oldLevel = progress.level;
  const oldXP = progress.totalXP;
  
  const newXP = oldXP + xpToAdd;
  const newLevel = calculateLevel(newXP);
  const leveledUp = newLevel > oldLevel;
  
  await updateUserProgress({
    totalXP: newXP,
    level: newLevel
  });
  
  return {
    newXP,
    newLevel,
    leveledUp,
    oldLevel
  };
}

/**
 * Gibt den Level-Titel zurück
 */
export function getLevelTitle(level: number): string {
  return LEVEL_TITLES[level] || LEVEL_TITLES[MAX_LEVEL];
}

/**
 * Gibt Fortschritt im aktuellen Level in Prozent zurück
 */
export function getLevelProgress(totalXP: number, currentLevel: number): number {
  if (currentLevel >= MAX_LEVEL) {
    return 100; // Max Level
  }
  
  const currentLevelXP = XP_REQUIREMENTS[currentLevel];
  const nextLevelXP = XP_REQUIREMENTS[currentLevel + 1];
  const xpInLevel = totalXP - currentLevelXP;
  const xpNeededForLevel = nextLevelXP - currentLevelXP;
  
  return Math.round((xpInLevel / xpNeededForLevel) * 100);
}

/**
 * Interface für XP-Breakdown
 */
export interface XPBreakdown {
  correctAnswers: number;
  correctHardQuestions: number;
  wrongAnswers: number;
  quizPassedBonus: number;
  perfectQuizBonus: number;
}

/**
 * Gibt eine formatierte XP-Gain-Nachricht zurück
 */
export function formatXPBreakdown(breakdown: XPBreakdown): string[] {
  const messages: string[] = [];
  
  if (breakdown.correctAnswers > 0) {
    const count = breakdown.correctAnswers / XP_REWARDS.CORRECT_ANSWER;
    messages.push(`+${breakdown.correctAnswers} XP (${count}x korrekte Antworten)`);
  }
  
  if (breakdown.correctHardQuestions > 0) {
    const count = breakdown.correctHardQuestions / XP_REWARDS.CORRECT_HARD;
    messages.push(`+${breakdown.correctHardQuestions} XP (${count}x schwere Fragen)`);
  }
  
  if (breakdown.wrongAnswers < 0) {
    const count = Math.abs(breakdown.wrongAnswers) / Math.abs(XP_REWARDS.WRONG_ANSWER);
    messages.push(`${breakdown.wrongAnswers} XP (${count}x falsche Antworten)`);
  }
  
  if (breakdown.quizPassedBonus > 0) {
    messages.push(`+${breakdown.quizPassedBonus} XP (Quiz bestanden)`);
  }
  
  if (breakdown.perfectQuizBonus > 0) {
    messages.push(`+${breakdown.perfectQuizBonus} XP (Perfektes Quiz!)`);
  }
  
  return messages;
}
