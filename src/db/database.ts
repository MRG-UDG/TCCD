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

export class QuizDatabase extends Dexie {
  questions!: Table<Question>;
  sessions!: Table<QuizSession>;
  stats!: Table<QuestionStats>;

  constructor() {
    super('TCCDQuizDatabase');
    
    this.version(1).stores({
      questions: '++id, category, difficulty',
      sessions: '++id, date, mode, difficulty',
      stats: 'questionId, timesAsked, timesCorrect, timesIncorrect'
    });
  }
}

export const db = new QuizDatabase();
