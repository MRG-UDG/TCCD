import Dexie, { Table } from 'dexie';

export interface Question {
  id?: number;
  category: string;
  question: string;
  answers: Answer[];
  correctAnswerIndices: number[];
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
  pdfPage?: number; // Seitenzahl aus dem TCCD PDF Study Guide
}

export interface Answer {
  text: string;
  isCorrect: boolean;
}

export interface QuizSession {
  id?: number;
  date: Date;
  mode: 'dry-run' | 'exam';
  difficulty: 'easy' | 'medium' | 'hard' | 'mixed';
  totalQuestions: number;
  correctAnswers: number;
  completedAt?: Date;
  questionResults: QuestionResult[];
  totalTimeSpent?: number; // Gesamtzeit in Sekunden
  averageTimePerQuestion?: number; // Durchschnitt in Sekunden
  challengeId?: string; // Optional: Challenge-ID falls aus Challenge gestartet
  // Für fortsetzen eines unterbrochenen Quiz
  questionIds?: number[]; // IDs der Fragen in diesem Quiz
  currentQuestionIndex?: number; // Aktuelle Fragenposition
  selectedAnswersMap?: { [questionIndex: number]: number[] }; // Bereits gegebene Antworten
}

export interface QuestionResult {
  questionId: number;
  selectedAnswers: number[];
  correct: boolean;
  timeSpent: number;
}

export interface QuestionStats {
  questionId: number;
  timesAsked: number;
  timesCorrect: number;
  timesIncorrect: number;
  lastAsked?: Date;
  averageTimeSpent: number;
}

export interface Achievement {
  id: string; // eindeutige ID wie 'streak_7', 'questions_100'
  category: 'streak' | 'quantity' | 'quality' | 'category' | 'speed' | 'endurance' | 'comeback';
  name: string;
  description: string;
  icon: string; // Emoji oder Icon
  unlockedAt?: Date;
  progress?: number; // Optional: Fortschritt (z.B. 50 von 100 Fragen)
  target?: number; // Optional: Zielwert
}

export interface UserProgress {
  id?: number; // Immer 1, da nur ein User
  currentStreak: number;
  longestStreak: number;
  lastActivityDate?: Date;
  totalXP: number;
  level: number;
  unlockedAchievements: string[]; // Array von Achievement IDs
}

export interface CategoryMastery {
  category: string;
  masteryLevel: number; // 0-5 Sterne
  questionsAnswered: number;
  successRate: number; // 0-100
  trend: 'improving' | 'stable' | 'declining' | 'new'; // 'new' wenn weniger als 10 Fragen
  recentPerformance: number; // Success Rate der letzten 10 Fragen dieser Kategorie
  lastAsked?: Date;
}

export interface Challenge {
  id: string; // z.B. 'daily_2025-01-15', 'weekly_2025-W03'
  type: 'daily' | 'weekly';
  challengeType: 'speed-run' | 'perfect' | 'mixed-master' | 'category-conqueror' | 'endurance' | 'accuracy';
  category?: string; // Optional: spezifische Kategorie für Category-Challenges
  name: string;
  description: string;
  icon: string;
  requirements: ChallengeRequirements;
  rewards: ChallengeRewards;
  startDate: Date;
  endDate: Date;
  completed?: boolean;
  completedAt?: Date;
  progress?: number; // 0-100%
}

export interface ChallengeRequirements {
  questionCount: number;
  timeLimit?: number; // in Sekunden
  minAccuracy?: number; // 0-100%
  categories?: string[]; // Spezifische Kategorien
  difficulty?: 'easy' | 'medium' | 'hard';
  perfectRequired?: boolean; // Alle Fragen müssen korrekt sein
}

export interface ChallengeRewards {
  xp: number;
  title?: string; // Optional: Titel bei Abschluss
}

export class QuizDatabase extends Dexie {
  questions!: Table<Question>;
  sessions!: Table<QuizSession>;
  stats!: Table<QuestionStats>;
  achievements!: Table<Achievement>;
  userProgress!: Table<UserProgress>;
  challenges!: Table<Challenge>;

  constructor() {
    super('TCCDQuizDatabase');
    
    // Version 1: Original tables
    this.version(1).stores({
      questions: '++id, category, difficulty',
      sessions: '++id, date, mode, difficulty',
      stats: 'questionId, timesAsked, timesCorrect, timesIncorrect'
    });
    
    // Version 2: Gamification tables
    this.version(2).stores({
      questions: '++id, category, difficulty',
      sessions: '++id, date, mode, difficulty',
      stats: 'questionId, timesAsked, timesCorrect, timesIncorrect',
      achievements: 'id, category, unlockedAt',
      userProgress: '++id'
    });
    
    // Version 3: completedAt Index für sessions (für Achievement-Queries)
    this.version(3).stores({
      questions: '++id, category, difficulty',
      sessions: '++id, date, mode, difficulty, completedAt',
      stats: 'questionId, timesAsked, timesCorrect, timesIncorrect',
      achievements: 'id, category, unlockedAt',
      userProgress: '++id'
    });
    
    // Version 4: Challenges table
    this.version(4).stores({
      questions: '++id, category, difficulty',
      sessions: '++id, date, mode, difficulty, completedAt',
      stats: 'questionId, timesAsked, timesCorrect, timesIncorrect',
      achievements: 'id, category, unlockedAt',
      userProgress: '++id',
      challenges: 'id, type, startDate, endDate, completed'
    });
  }
}

export const db = new QuizDatabase();
