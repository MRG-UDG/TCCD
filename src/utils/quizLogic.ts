import { db, Question } from '../db/database';

export interface QuizConfig {
  difficulty: 'easy' | 'medium' | 'hard' | 'mixed';
  numberOfQuestions: number;
  mode: 'dry-run' | 'exam';
}

/**
 * Wählt Fragen basierend auf Schwierigkeit und gewichtet nach Lernfortschritt
 */
export async function selectQuestions(config: QuizConfig): Promise<Question[]> {
  let allQuestions: Question[];

  if (config.difficulty === 'mixed') {
    allQuestions = await db.questions.toArray();
  } else {
    allQuestions = await db.questions
      .where('difficulty')
      .equals(config.difficulty)
      .toArray();
  }

  // Gewichtung basierend auf Statistiken
  const weightedQuestions = await weightQuestionsByStats(allQuestions);
  
  // Shufflen und begrenzen
  const shuffled = shuffleArray(weightedQuestions);
  return shuffled.slice(0, Math.min(config.numberOfQuestions, shuffled.length));
}

/**
 * Gewichtet Fragen basierend auf Erfolgsrate
 * Fragen mit niedriger Erfolgsrate erscheinen häufiger
 */
async function weightQuestionsByStats(questions: Question[]): Promise<Question[]> {
  const weighted: Question[] = [];

  for (const question of questions) {
    if (!question.id) continue;

    const stats = await db.stats.get(question.id);
    
    if (!stats || stats.timesAsked === 0) {
      // Neue Fragen: 2x Gewichtung
      weighted.push(question, question);
    } else {
      const successRate = stats.timesCorrect / stats.timesAsked;
      
      if (successRate < 0.3) {
        // Sehr schwierige Fragen: 4x Gewichtung
        weighted.push(question, question, question, question);
      } else if (successRate < 0.6) {
        // Mittelmäßige Fragen: 3x Gewichtung
        weighted.push(question, question, question);
      } else if (successRate < 0.8) {
        // Recht gut bekannte Fragen: 2x Gewichtung
        weighted.push(question, question);
      } else {
        // Gut bekannte Fragen: 1x Gewichtung
        weighted.push(question);
      }
    }
  }

  return weighted;
}

/**
 * Fisher-Yates Shuffle Algorithmus
 */
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Aktualisiert die Statistiken für eine Frage
 */
export async function updateQuestionStats(
  questionId: number,
  correct: boolean,
  timeSpent: number
): Promise<void> {
  const existingStats = await db.stats.get(questionId);

  if (existingStats) {
    const newTimesAsked = existingStats.timesAsked + 1;
    const newTimesCorrect = existingStats.timesCorrect + (correct ? 1 : 0);
    const newTimesIncorrect = existingStats.timesIncorrect + (correct ? 0 : 1);
    const totalTime = existingStats.averageTimeSpent * existingStats.timesAsked + timeSpent;
    const newAverageTime = totalTime / newTimesAsked;

    await db.stats.update(questionId, {
      timesAsked: newTimesAsked,
      timesCorrect: newTimesCorrect,
      timesIncorrect: newTimesIncorrect,
      lastAsked: new Date(),
      averageTimeSpent: newAverageTime
    });
  } else {
    await db.stats.add({
      questionId,
      timesAsked: 1,
      timesCorrect: correct ? 1 : 0,
      timesIncorrect: correct ? 0 : 1,
      lastAsked: new Date(),
      averageTimeSpent: timeSpent
    });
  }
}

/**
 * Berechnet Gesamtstatistiken
 */
export async function calculateOverallStats() {
  const allStats = await db.stats.toArray();
  const allSessions = await db.sessions.toArray();

  if (allStats.length === 0) {
    return {
      totalQuestionsAsked: 0,
      averageSuccessRate: 0,
      totalSessionsCompleted: 0,
      averageScore: 0,
      strongCategories: [],
      weakCategories: []
    };
  }

  const totalQuestionsAsked = allStats.reduce((sum, s) => sum + s.timesAsked, 0);
  const totalCorrect = allStats.reduce((sum, s) => sum + s.timesCorrect, 0);
  const averageSuccessRate = (totalCorrect / totalQuestionsAsked) * 100;

  const completedSessions = allSessions.filter(s => s.completedAt);
  const averageScore = completedSessions.length > 0
    ? completedSessions.reduce((sum, s) => sum + (s.correctAnswers / s.totalQuestions * 100), 0) / completedSessions.length
    : 0;

  // Kategorien-Analyse
  const categoryStats = await analyzeCategoryPerformance();

  return {
    totalQuestionsAsked,
    averageSuccessRate,
    totalSessionsCompleted: completedSessions.length,
    averageScore,
    strongCategories: categoryStats.strong,
    weakCategories: categoryStats.weak
  };
}

/**
 * Analysiert Performance nach Kategorien
 */
async function analyzeCategoryPerformance() {
  const questions = await db.questions.toArray();
  const categoryPerformance = new Map<string, { correct: number; total: number }>();

  for (const question of questions) {
    if (!question.id) continue;

    const stats = await db.stats.get(question.id);
    if (!stats || stats.timesAsked === 0) continue;

    const current = categoryPerformance.get(question.category) || { correct: 0, total: 0 };
    categoryPerformance.set(question.category, {
      correct: current.correct + stats.timesCorrect,
      total: current.total + stats.timesAsked
    });
  }

  const categories = Array.from(categoryPerformance.entries())
    .map(([name, stats]) => ({
      name,
      successRate: (stats.correct / stats.total) * 100
    }))
    .sort((a, b) => b.successRate - a.successRate);

  return {
    strong: categories.slice(0, 3).map(c => c.name),
    weak: categories.slice(-3).reverse().map(c => c.name)
  };
}
