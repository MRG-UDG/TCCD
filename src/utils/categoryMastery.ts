import { db, CategoryMastery, Question } from '../db/database';

/**
 * Mastery Level Schwellenwerte
 * 
 * Level 0: Keine Daten
 * Level 1 (⭐): Beginner - 1-20 Fragen ODER <50% Success
 * Level 2 (⭐⭐): Learner - 20-50 Fragen UND 50-60% Success
 * Level 3 (⭐⭐⭐): Competent - 50-100 Fragen UND 60-75% Success
 * Level 4 (⭐⭐⭐⭐): Proficient - 100+ Fragen UND 75-85% Success
 * Level 5 (⭐⭐⭐⭐⭐): Master - 150+ Fragen UND 85%+ Success
 */
export function calculateMasteryLevel(questionsAnswered: number, successRate: number): number {
  // Keine Daten
  if (questionsAnswered === 0) {
    return 0;
  }

  // Master (5 Sterne)
  if (questionsAnswered >= 150 && successRate >= 85) {
    return 5;
  }

  // Proficient (4 Sterne)
  if (questionsAnswered >= 100 && successRate >= 75) {
    return 4;
  }

  // Competent (3 Sterne)
  if (questionsAnswered >= 50 && successRate >= 60) {
    return 3;
  }

  // Learner (2 Sterne)
  if (questionsAnswered >= 20 && successRate >= 50) {
    return 2;
  }

  // Beginner (1 Stern) - weniger als 20 Fragen oder <50% Success
  return 1;
}

/**
 * Gibt ein Label für das Mastery Level zurück
 */
export function getMasteryLabel(level: number): string {
  const labels = [
    'Nicht gestartet',
    'Grundlagen',
    'In Übung',
    'Sicher',
    'Sehr gut',
    'Meisterlich'
  ];
  return labels[level] || 'Unbekannt';
}

/**
 * Gibt die Sterne als String zurück
 */
export function getMasteryStars(level: number): string {
  return '⭐'.repeat(Math.max(0, level));
}

/**
 * Berechnet die Category Mastery für alle Kategorien
 */
export async function calculateAllCategoryMastery(): Promise<CategoryMastery[]> {
  const questions = await db.questions.toArray();
  const categories = [...new Set(questions.map(q => q.category))].sort();
  
  const masteryList: CategoryMastery[] = [];

  for (const category of categories) {
    const categoryQuestions = questions.filter(q => q.category === category);
    const mastery = await calculateCategoryMasteryForCategory(category, categoryQuestions);
    masteryList.push(mastery);
  }

  return masteryList;
}

/**
 * Berechnet die Category Mastery für eine spezifische Kategorie
 */
async function calculateCategoryMasteryForCategory(
  category: string, 
  categoryQuestions: Question[]
): Promise<CategoryMastery> {
  let totalAnswered = 0;
  let totalCorrect = 0;
  let lastAsked: Date | undefined;

  // Sammle Stats für alle Fragen dieser Kategorie
  for (const question of categoryQuestions) {
    if (!question.id) continue;

    const stats = await db.stats.get(question.id);
    if (!stats || stats.timesAsked === 0) continue;

    totalAnswered += stats.timesAsked;
    totalCorrect += stats.timesCorrect;

    if (stats.lastAsked) {
      if (!lastAsked || stats.lastAsked > lastAsked) {
        lastAsked = stats.lastAsked;
      }
    }
  }

  const successRate = totalAnswered > 0 ? (totalCorrect / totalAnswered) * 100 : 0;
  const masteryLevel = calculateMasteryLevel(totalAnswered, successRate);

  // Berechne Recent Performance (letzte 10 Fragen dieser Kategorie)
  const recentPerformance = await calculateRecentPerformance(category);

  // Berechne Trend
  const trend = calculateTrend(totalAnswered, successRate, recentPerformance);

  return {
    category,
    masteryLevel,
    questionsAnswered: totalAnswered,
    successRate,
    trend,
    recentPerformance,
    lastAsked
  };
}

/**
 * Berechnet die Performance der letzten Sessions für eine Kategorie
 * Nimmt die letzten 10 beantworteten Fragen dieser Kategorie
 */
async function calculateRecentPerformance(category: string): Promise<number> {
  const questions = await db.questions.where('category').equals(category).toArray();
  const questionIds = questions.map(q => q.id).filter(Boolean) as number[];

  if (questionIds.length === 0) return 0;

  // Hole alle Stats für diese Kategorie
  const allStats = await db.stats.bulkGet(questionIds);
  const validStats = allStats
    .filter(s => s !== undefined && s.lastAsked)
    .sort((a, b) => (b!.lastAsked?.getTime() || 0) - (a!.lastAsked?.getTime() || 0))
    .slice(0, 10); // Letzte 10

  if (validStats.length === 0) return 0;

  // Berechne Success Rate der letzten 10 Fragen
  const recentAsked = validStats.reduce((sum, s) => sum + (s?.timesAsked || 0), 0);
  const recentCorrect = validStats.reduce((sum, s) => sum + (s?.timesCorrect || 0), 0);

  return recentAsked > 0 ? (recentCorrect / recentAsked) * 100 : 0;
}

/**
 * Berechnet den Trend basierend auf Gesamt-Performance vs. Recent Performance
 * 
 * - 'new': Weniger als 10 Fragen beantwortet
 * - 'improving': Recent Performance ist mindestens 5% besser als Gesamt
 * - 'declining': Recent Performance ist mindestens 5% schlechter als Gesamt
 * - 'stable': Differenz ist kleiner als 5%
 */
function calculateTrend(
  questionsAnswered: number,
  overallSuccessRate: number,
  recentPerformance: number
): 'improving' | 'stable' | 'declining' | 'new' {
  // Weniger als 10 Fragen = zu früh für Trend
  if (questionsAnswered < 10) {
    return 'new';
  }

  const difference = recentPerformance - overallSuccessRate;

  if (difference >= 5) {
    return 'improving';
  } else if (difference <= -5) {
    return 'declining';
  }

  return 'stable';
}

/**
 * Gibt die Farbe für einen Trend zurück
 */
export function getTrendColor(trend: CategoryMastery['trend']): string {
  switch (trend) {
    case 'improving':
      return 'success';
    case 'declining':
      return 'danger';
    case 'stable':
      return 'info';
    case 'new':
      return 'secondary';
  }
}

/**
 * Gibt das Icon für einen Trend zurück
 */
export function getTrendIcon(trend: CategoryMastery['trend']): string {
  switch (trend) {
    case 'improving':
      return '📈';
    case 'declining':
      return '📉';
    case 'stable':
      return '➡️';
    case 'new':
      return '🆕';
  }
}

/**
 * Gibt eine Beschreibung für einen Trend zurück
 */
export function getTrendDescription(trend: CategoryMastery['trend']): string {
  switch (trend) {
    case 'improving':
      return 'Verbesserung erkennbar';
    case 'declining':
      return 'Performance gesunken';
    case 'stable':
      return 'Stabile Performance';
    case 'new':
      return 'Zu wenig Daten';
  }
}

/**
 * Gibt die Fortschritts-Informationen für das nächste Level zurück
 */
export function getNextLevelProgress(mastery: CategoryMastery): {
  nextLevel: number;
  questionsNeeded: number;
  successRateNeeded: number;
  progressPercentage: number;
} | null {
  // Bereits Master
  if (mastery.masteryLevel === 5) {
    return null;
  }

  const currentLevel = mastery.masteryLevel;
  const nextLevel = currentLevel + 1;

  // Definiere Anforderungen für nächstes Level
  const requirements: Record<number, { questions: number; successRate: number }> = {
    1: { questions: 20, successRate: 50 },
    2: { questions: 50, successRate: 60 },
    3: { questions: 100, successRate: 75 },
    4: { questions: 150, successRate: 85 },
  };

  const nextReq = requirements[nextLevel];
  if (!nextReq) return null;

  // Berechne wie viele Fragen noch fehlen
  const questionsNeeded = Math.max(0, nextReq.questions - mastery.questionsAnswered);
  const successRateNeeded = Math.max(0, nextReq.successRate - mastery.successRate);

  // Berechne Gesamtfortschritt (gewichteter Durchschnitt)
  const questionProgress = Math.min(100, (mastery.questionsAnswered / nextReq.questions) * 100);
  const successRateProgress = Math.min(100, (mastery.successRate / nextReq.successRate) * 100);
  const progressPercentage = (questionProgress + successRateProgress) / 2;

  return {
    nextLevel,
    questionsNeeded,
    successRateNeeded,
    progressPercentage
  };
}
