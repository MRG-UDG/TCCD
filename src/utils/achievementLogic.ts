import { db, Achievement, UserProgress } from '../db/database';
import { ACHIEVEMENT_DEFINITIONS, CATEGORY_ACHIEVEMENT_MAP } from './achievements';

/**
 * Initialisiert alle Achievements in der Datenbank
 */
export async function initializeAchievements() {
  const existingAchievements = await db.achievements.toArray();
  
  for (const def of ACHIEVEMENT_DEFINITIONS) {
    const exists = existingAchievements.find(a => a.id === def.id);
    if (!exists) {
      await db.achievements.add({
        ...def,
        progress: 0
      });
    }
  }
}

/**
 * Initialisiert den User Progress (nur einmal beim ersten Start)
 */
export async function initializeUserProgress() {
  const existing = await db.userProgress.get(1);
  if (!existing) {
    await db.userProgress.add({
      id: 1,
      currentStreak: 0,
      longestStreak: 0,
      totalXP: 0,
      level: 1,
      unlockedAchievements: []
    });
  }
}

/**
 * Holt den aktuellen User Progress
 */
export async function getUserProgress(): Promise<UserProgress> {
  let progress = await db.userProgress.get(1);
  if (!progress) {
    await initializeUserProgress();
    progress = await db.userProgress.get(1);
  }
  return progress!;
}

/**
 * Updated den User Progress
 */
export async function updateUserProgress(updates: Partial<UserProgress>) {
  await db.userProgress.update(1, updates);
}

/**
 * Schaltet ein Achievement frei
 */
export async function unlockAchievement(achievementId: string): Promise<boolean> {
  const progress = await getUserProgress();
  
  // Check ob bereits freigeschaltet
  if (progress.unlockedAchievements.includes(achievementId)) {
    return false;
  }
  
  // Achievement freischalten
  await db.achievements.update(achievementId, {
    unlockedAt: new Date()
  });
  
  // User Progress updaten
  await updateUserProgress({
    unlockedAchievements: [...progress.unlockedAchievements, achievementId]
  });
  
  return true;
}

/**
 * Überprüft alle Achievements nach einer abgeschlossenen Quiz-Session
 */
export async function checkAchievements(): Promise<string[]> {
  const newlyUnlocked: string[] = [];
  
  // Hole alle relevanten Daten
  const sessions = await db.sessions.where('completedAt').above(new Date(0)).toArray();
  const allQuestions = await db.questions.toArray();
  const allStats = await db.stats.toArray();
  
  // Berechne Gesamtzahl beantworteter Fragen
  const totalQuestionsAnswered = allStats.reduce((sum, stat) => sum + stat.timesAsked, 0);
  
  // === QUANTITY ACHIEVEMENTS ===
  const quantityChecks = [
    { id: 'questions_50', target: 50 },
    { id: 'questions_100', target: 100 },
    { id: 'questions_250', target: 250 },
    { id: 'questions_500', target: 500 },
    { id: 'questions_1000', target: 1000 }
  ];
  
  for (const check of quantityChecks) {
    if (totalQuestionsAnswered >= check.target) {
      const unlocked = await unlockAchievement(check.id);
      if (unlocked) newlyUnlocked.push(check.id);
    }
    
    // Update progress
    await db.achievements.update(check.id, {
      progress: Math.min(totalQuestionsAnswered, check.target)
    });
  }
  
  // === QUALITY ACHIEVEMENTS ===
  // Perfekte Quiz (100%)
  const perfectSessions = sessions.filter(s => 
    s.totalQuestions > 0 && s.correctAnswers === s.totalQuestions
  );
  
  const perfectChecks = [
    { id: 'perfect_first', target: 1 },
    { id: 'perfect_5', target: 5 },
    { id: 'perfect_10', target: 10 }
  ];
  
  for (const check of perfectChecks) {
    if (perfectSessions.length >= check.target) {
      const unlocked = await unlockAchievement(check.id);
      if (unlocked) newlyUnlocked.push(check.id);
    }
    await db.achievements.update(check.id, {
      progress: Math.min(perfectSessions.length, check.target)
    });
  }
  
  // Bestandene Sessions (≥70%)
  const passedSessions = sessions.filter(s => 
    s.totalQuestions > 0 && (s.correctAnswers / s.totalQuestions) >= 0.7
  );
  
  if (passedSessions.length >= 1) {
    const unlocked = await unlockAchievement('passed_first');
    if (unlocked) newlyUnlocked.push('passed_first');
  }
  
  // Bestandene Sessions in Folge
  let currentPassStreak = 0;
  let maxPassStreak = 0;
  const sortedSessions = [...sessions].sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );
  
  for (const session of sortedSessions) {
    const percentage = session.correctAnswers / session.totalQuestions;
    if (percentage >= 0.7) {
      currentPassStreak++;
      maxPassStreak = Math.max(maxPassStreak, currentPassStreak);
    } else {
      currentPassStreak = 0;
    }
  }
  
  if (maxPassStreak >= 5) {
    const unlocked = await unlockAchievement('passed_streak_5');
    if (unlocked) newlyUnlocked.push('passed_streak_5');
  }
  if (maxPassStreak >= 10) {
    const unlocked = await unlockAchievement('passed_streak_10');
    if (unlocked) newlyUnlocked.push('passed_streak_10');
  }
  
  // Prüfungsmodus bestanden
  const examModePassed = sessions.filter(s => 
    s.mode === 'exam' && 
    s.totalQuestions > 0 && 
    (s.correctAnswers / s.totalQuestions) >= 0.7
  );
  
  if (examModePassed.length >= 10) {
    const unlocked = await unlockAchievement('exam_mode_passed_10');
    if (unlocked) newlyUnlocked.push('exam_mode_passed_10');
  }
  await db.achievements.update('exam_mode_passed_10', {
    progress: Math.min(examModePassed.length, 10)
  });
  
  // === CATEGORY ACHIEVEMENTS ===
  const categoryStats = new Map<string, { correct: number; total: number }>();
  
  for (const question of allQuestions) {
    if (!question.id) continue;
    const stats = await db.stats.get(question.id);
    if (!stats || stats.timesAsked === 0) continue;
    
    const current = categoryStats.get(question.category) || { correct: 0, total: 0 };
    categoryStats.set(question.category, {
      correct: current.correct + stats.timesCorrect,
      total: current.total + stats.timesAsked
    });
  }
  
  for (const [category, stats] of categoryStats.entries()) {
    const percentage = (stats.correct / stats.total) * 100;
    const achievementId = CATEGORY_ACHIEVEMENT_MAP[category];
    
    if (achievementId && percentage >= 90 && stats.total >= 20) {
      const unlocked = await unlockAchievement(achievementId);
      if (unlocked) newlyUnlocked.push(achievementId);
    }
    
    if (achievementId) {
      await db.achievements.update(achievementId, {
        progress: Math.min(Math.round(percentage), 90)
      });
    }
  }
  
  // Alle Kategorien 70%+
  const allCategoriesAbove70 = Array.from(categoryStats.values()).every(
    stats => (stats.correct / stats.total) >= 0.7 && stats.total >= 10
  );
  if (allCategoriesAbove70 && categoryStats.size === 8) {
    const unlocked = await unlockAchievement('all_categories_70');
    if (unlocked) newlyUnlocked.push('all_categories_70');
  }
  
  // === SPEED ACHIEVEMENTS ===
  const recentSessions = sessions.filter(s => 
    s.totalQuestions >= 20 && 
    s.averageTimePerQuestion && 
    (s.correctAnswers / s.totalQuestions) >= 0.8
  );
  
  for (const session of recentSessions) {
    if (session.averageTimePerQuestion! <= 30) {
      const unlocked = await unlockAchievement('speed_demon');
      if (unlocked) newlyUnlocked.push('speed_demon');
    }
    if (session.averageTimePerQuestion! <= 20) {
      const unlocked = await unlockAchievement('speed_master');
      if (unlocked) newlyUnlocked.push('speed_master');
    }
  }
  
  // === ENDURANCE ACHIEVEMENTS ===
  const enduranceChecks = [
    { id: 'endurance_30', target: 30 },
    { id: 'endurance_50', target: 50 },
    { id: 'endurance_100', target: 100 }
  ];
  
  for (const check of enduranceChecks) {
    const hasEndurance = sessions.some(s => s.totalQuestions >= check.target);
    if (hasEndurance) {
      const unlocked = await unlockAchievement(check.id);
      if (unlocked) newlyUnlocked.push(check.id);
    }
  }
  
  // === COMEBACK ACHIEVEMENTS ===
  // Phoenix: Nach 3 fehlgeschlagenen eine bestehen
  let consecutiveFails = 0;
  for (let i = sortedSessions.length - 1; i >= 0; i--) {
    const session = sortedSessions[i];
    const percentage = session.correctAnswers / session.totalQuestions;
    
    if (percentage < 0.7) {
      consecutiveFails++;
    } else if (percentage >= 0.7 && consecutiveFails >= 3) {
      const unlocked = await unlockAchievement('comeback_phoenix');
      if (unlocked) newlyUnlocked.push('comeback_phoenix');
      break;
    } else {
      consecutiveFails = 0;
    }
  }
  
  // Resilient: Nach 5 fehlgeschlagenen eine bestehen
  consecutiveFails = 0;
  for (let i = sortedSessions.length - 1; i >= 0; i--) {
    const session = sortedSessions[i];
    const percentage = session.correctAnswers / session.totalQuestions;
    
    if (percentage < 0.7) {
      consecutiveFails++;
    } else if (percentage >= 0.7 && consecutiveFails >= 5) {
      const unlocked = await unlockAchievement('comeback_resilient');
      if (unlocked) newlyUnlocked.push('comeback_resilient');
      break;
    } else {
      consecutiveFails = 0;
    }
  }
  
  return newlyUnlocked;
}

/**
 * Updated den Streak nach jeder Quiz-Session
 */
export async function updateStreak() {
  const progress = await getUserProgress();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const lastActivity = progress.lastActivityDate 
    ? new Date(progress.lastActivityDate) 
    : null;
  
  if (lastActivity) {
    lastActivity.setHours(0, 0, 0, 0);
    const daysDiff = Math.floor((today.getTime() - lastActivity.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysDiff === 0) {
      // Heute schon gelernt, nichts ändern
      return [];
    } else if (daysDiff === 1) {
      // Streak fortsetzen
      const newStreak = progress.currentStreak + 1;
      await updateUserProgress({
        currentStreak: newStreak,
        longestStreak: Math.max(newStreak, progress.longestStreak),
        lastActivityDate: today
      });
      
      // Check Streak Achievements
      return await checkStreakAchievements(newStreak);
    } else {
      // Streak unterbrochen
      await updateUserProgress({
        currentStreak: 1,
        lastActivityDate: today
      });
      return [];
    }
  } else {
    // Erster Eintrag
    await updateUserProgress({
      currentStreak: 1,
      longestStreak: 1,
      lastActivityDate: today
    });
    return [];
  }
}

/**
 * Überprüft Streak-basierte Achievements
 */
async function checkStreakAchievements(streak: number): Promise<string[]> {
  const newlyUnlocked: string[] = [];
  
  const streakChecks = [
    { id: 'streak_3', target: 3 },
    { id: 'streak_7', target: 7 },
    { id: 'streak_14', target: 14 },
    { id: 'streak_30', target: 30 },
    { id: 'streak_100', target: 100 }
  ];
  
  for (const check of streakChecks) {
    if (streak >= check.target) {
      const unlocked = await unlockAchievement(check.id);
      if (unlocked) newlyUnlocked.push(check.id);
    }
    await db.achievements.update(check.id, {
      progress: Math.min(streak, check.target)
    });
  }
  
  return newlyUnlocked;
}

/**
 * Holt alle Achievements mit Status
 */
export async function getAllAchievements(): Promise<Achievement[]> {
  return await db.achievements.orderBy('category').toArray();
}

/**
 * Holt nur freigeschaltete Achievements
 */
export async function getUnlockedAchievements(): Promise<Achievement[]> {
  return await db.achievements
    .filter(a => a.unlockedAt !== undefined)
    .toArray();
}

/**
 * Holt Achievement nach ID
 */
export async function getAchievementById(id: string): Promise<Achievement | undefined> {
  return await db.achievements.get(id);
}
