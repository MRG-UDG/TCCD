import { db, Question } from '../db/database';

export interface QuizConfig {
  difficulty: 'easy' | 'medium' | 'hard' | 'mixed';
  numberOfQuestions: number;
  mode: 'dry-run' | 'exam';
  categories?: string[]; // Optional: Spezifische Kategorien
  challengeId?: string; // Optional: Challenge-ID falls aus Challenge gestartet
  cheatMode?: boolean; // Optional: Für Dev-Testing
}

/**
 * Wählt Fragen basierend auf Schwierigkeit und gewichtet nach Lernfortschritt
 */
export async function selectQuestions(config: QuizConfig): Promise<Question[]> {
  let allQuestions: Question[];

  // 1. Nach Kategorien filtern (falls angegeben)
  if (config.categories && config.categories.length > 0) {
    allQuestions = await db.questions
      .filter(q => config.categories!.includes(q.category))
      .toArray();
  } else if (config.difficulty === 'mixed') {
    allQuestions = await db.questions.toArray();
  } else {
    allQuestions = await db.questions
      .where('difficulty')
      .equals(config.difficulty)
      .toArray();
  }
  
  // 2. Schwierigkeit filtern (falls mixed und Kategorien angegeben)
  if (config.categories && config.difficulty !== 'mixed') {
    allQuestions = allQuestions.filter(q => q.difficulty === config.difficulty);
  }

  // 3. Gewichtung basierend auf Statistiken
  const weightedQuestions = await weightQuestionsByStats(allQuestions);
  
  // 4. Shufflen und begrenzen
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
      weakCategories: [],
      averageTimePerQuestion: 0,
      totalTimeSpent: 0,
      timeImprovement: null
    };
  }

  const totalQuestionsAsked = allStats.reduce((sum, s) => sum + s.timesAsked, 0);
  const totalCorrect = allStats.reduce((sum, s) => sum + s.timesCorrect, 0);
  const averageSuccessRate = (totalCorrect / totalQuestionsAsked) * 100;

  const completedSessions = allSessions.filter(s => s.completedAt);
  const averageScore = completedSessions.length > 0
    ? completedSessions.reduce((sum, s) => sum + (s.correctAnswers / s.totalQuestions * 100), 0) / completedSessions.length
    : 0;

  // Zeit-Statistiken
  const sessionsWithTime = completedSessions.filter(s => s.totalTimeSpent && s.totalTimeSpent > 0);
  const totalTimeSpent = sessionsWithTime.reduce((sum, s) => sum + (s.totalTimeSpent || 0), 0);
  const averageTimePerQuestion = allStats.reduce((sum, s) => sum + s.averageTimeSpent * s.timesAsked, 0) / totalQuestionsAsked;
  
  // Zeit-Verbesserung berechnen (letzte 5 vs. erste 5 Sessions)
  const timeImprovement = calculateTimeImprovement(completedSessions);

  // Kategorien-Analyse
  const categoryStats = await analyzeCategoryPerformance();

  return {
    totalQuestionsAsked,
    averageSuccessRate,
    totalSessionsCompleted: completedSessions.length,
    averageScore,
    strongCategories: categoryStats.strong,
    weakCategories: categoryStats.weak,
    averageTimePerQuestion,
    totalTimeSpent,
    timeImprovement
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

/**
 * Berechnet Zeit-Verbesserung zwischen ersten und letzten Sessions
 */
function calculateTimeImprovement(sessions: any[]): { improvement: number; faster: boolean; message: string } | null {
  const sessionsWithTime = sessions.filter(s => s.totalTimeSpent && s.averageTimePerQuestion);
  
  if (sessionsWithTime.length < 6) {
    return null; // Zu wenig Daten
  }

  // Sortiere nach Datum
  const sorted = [...sessionsWithTime].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  
  // Erste 5 vs. letzte 5 Sessions
  const first5 = sorted.slice(0, 5);
  const last5 = sorted.slice(-5);
  
  const avgTimeFirst = first5.reduce((sum, s) => sum + s.averageTimePerQuestion, 0) / first5.length;
  const avgTimeLast = last5.reduce((sum, s) => sum + s.averageTimePerQuestion, 0) / last5.length;
  
  const improvement = ((avgTimeFirst - avgTimeLast) / avgTimeFirst) * 100;
  const faster = improvement > 0;
  
  let message = '';
  if (faster) {
    if (improvement > 20) {
      message = `Du bist deutlich schneller geworden! ${improvement.toFixed(0)}% Zeitersparnis - das zeigt wachsende Sicherheit.`;
    } else if (improvement > 10) {
      message = `Gute Entwicklung! Du antwortest ${improvement.toFixed(0)}% schneller als zu Beginn.`;
    } else {
      message = `Leichte Verbesserung: ${improvement.toFixed(0)}% schneller.`;
    }
  } else {
    const slower = Math.abs(improvement);
    if (slower > 10) {
      message = `Du nimmst dir mehr Zeit (+${slower.toFixed(0)}%). Das kann positiv sein, wenn du gründlicher überlegst!`;
    } else {
      message = `Deine Antwortzeit bleibt konstant - du bist im gleichmäßigen Lernrhythmus.`;
    }
  }
  
  return {
    improvement,
    faster,
    message
  };
}

/**
 * Prüft ob User im Prüfungstempo liegt (75 Fragen in 90 Minuten = 72 Sek/Frage)
 */
export function checkExamReadiness(session: any): { ready: boolean; message: string } {
  if (!session.totalTimeSpent || !session.averageTimePerQuestion) {
    return {
      ready: false,
      message: 'Keine Zeitdaten verfügbar'
    };
  }

  const EXAM_TIME_LIMIT = 90 * 60; // 90 Minuten in Sekunden
  const EXAM_QUESTIONS = 75;
  const TARGET_TIME_PER_QUESTION = EXAM_TIME_LIMIT / EXAM_QUESTIONS; // 72 Sekunden
  
  // Hochrechnung auf 75 Fragen
  const projectedTimeFor75 = session.averageTimePerQuestion * EXAM_QUESTIONS;
  const remainingTime = EXAM_TIME_LIMIT - projectedTimeFor75;
  const remainingMinutes = Math.floor(remainingTime / 60);
  
  const percentage = (session.correctAnswers / session.totalQuestions) * 100;
  const passed = percentage >= 70;
  
  if (session.averageTimePerQuestion <= TARGET_TIME_PER_QUESTION && passed) {
    return {
      ready: true,
      message: `🎉 Prüfungsbereit! Bei diesem Tempo hättest du ${Math.abs(remainingMinutes)} Minuten Reserve für 75 Fragen.`
    };
  } else if (session.averageTimePerQuestion <= TARGET_TIME_PER_QUESTION * 1.2 && passed) {
    return {
      ready: true,
      message: `👍 Fast geschafft! Tempo ist gut, aber du solltest noch etwas schneller werden (+${Math.abs(remainingMinutes)} Min. nötig).`
    };
  } else if (passed) {
    return {
      ready: false,
      message: `⏱️ Zu langsam! Bei diesem Tempo würdest du ${Math.abs(remainingMinutes)} Minuten überziehen. Übe schnelleres Antworten!`
    };
  } else {
    return {
      ready: false,
      message: `📊 Fokussiere dich zuerst auf Genauigkeit (${percentage.toFixed(0)}%), dann auf Geschwindigkeit.`
    };
  }
}
