import { Achievement } from '../db/database';

/**
 * Alle verfügbaren Achievements im System
 */
export const ACHIEVEMENT_DEFINITIONS: Omit<Achievement, 'unlockedAt' | 'progress'>[] = [
  // === STREAK ACHIEVEMENTS ===
  {
    id: 'streak_3',
    category: 'streak',
    name: '3-Tage-Streak 🔥',
    description: 'Lerne 3 Tage in Folge',
    icon: '🔥',
    target: 3
  },
  {
    id: 'streak_7',
    category: 'streak',
    name: 'Wochenkrieger',
    description: 'Lerne 7 Tage in Folge',
    icon: '💪',
    target: 7
  },
  {
    id: 'streak_14',
    category: 'streak',
    name: 'Fortgeschrittener',
    description: 'Lerne 14 Tage in Folge',
    icon: '🎯',
    target: 14
  },
  {
    id: 'streak_30',
    category: 'streak',
    name: 'Monats-Master',
    description: 'Lerne 30 Tage in Folge',
    icon: '👑',
    target: 30
  },
  {
    id: 'streak_100',
    category: 'streak',
    name: 'Jahrhundert-Streak',
    description: 'Lerne 100 Tage in Folge',
    icon: '🏆',
    target: 100
  },

  // === QUANTITY ACHIEVEMENTS ===
  {
    id: 'questions_50',
    category: 'quantity',
    name: 'Erste Schritte',
    description: 'Beantworte 50 Fragen',
    icon: '📝',
    target: 50
  },
  {
    id: 'questions_100',
    category: 'quantity',
    name: 'Hundertschaft',
    description: 'Beantworte 100 Fragen',
    icon: '💯',
    target: 100
  },
  {
    id: 'questions_250',
    category: 'quantity',
    name: 'Wissenssammler',
    description: 'Beantworte 250 Fragen',
    icon: '📚',
    target: 250
  },
  {
    id: 'questions_500',
    category: 'quantity',
    name: 'Wissensjäger',
    description: 'Beantworte 500 Fragen',
    icon: '🎓',
    target: 500
  },
  {
    id: 'questions_1000',
    category: 'quantity',
    name: 'Fragen-Meister',
    description: 'Beantworte 1000 Fragen',
    icon: '🏅',
    target: 1000
  },

  // === QUALITY ACHIEVEMENTS ===
  {
    id: 'perfect_first',
    category: 'quality',
    name: 'Perfekter Start',
    description: 'Absolviere dein erstes perfektes Quiz (100%)',
    icon: '⭐',
    target: 1
  },
  {
    id: 'perfect_5',
    category: 'quality',
    name: 'Perfektion im Griff',
    description: 'Absolviere 5 perfekte Quiz (100%)',
    icon: '🌟',
    target: 5
  },
  {
    id: 'perfect_10',
    category: 'quality',
    name: 'Perfektion ist Routine',
    description: 'Absolviere 10 perfekte Quiz (100%)',
    icon: '✨',
    target: 10
  },
  {
    id: 'passed_first',
    category: 'quality',
    name: 'Erste Hürde genommen',
    description: 'Bestehe deine erste 70%+ Session',
    icon: '✅',
    target: 1
  },
  {
    id: 'passed_streak_5',
    category: 'quality',
    name: 'Konstant stark',
    description: 'Bestehe 5 Sessions in Folge (≥70%)',
    icon: '🎯',
    target: 5
  },
  {
    id: 'passed_streak_10',
    category: 'quality',
    name: 'Unaufhaltbar',
    description: 'Bestehe 10 Sessions in Folge (≥70%)',
    icon: '🚀',
    target: 10
  },
  {
    id: 'exam_mode_passed_10',
    category: 'quality',
    name: 'Prüfungsprofi',
    description: 'Bestehe 10 Prüfungssimulationen (≥70%)',
    icon: '🎓',
    target: 10
  },

  // === CATEGORY ACHIEVEMENTS ===
  {
    id: 'category_programming',
    category: 'category',
    name: 'Programming Expert',
    description: 'Erreiche 90%+ in Programming Basics',
    icon: '💻',
    target: 90
  },
  {
    id: 'category_version_control',
    category: 'category',
    name: 'Git Guru',
    description: 'Erreiche 90%+ in Version Control',
    icon: '🔀',
    target: 90
  },
  {
    id: 'category_general',
    category: 'category',
    name: 'TYPO3 Kenner',
    description: 'Erreiche 90%+ in General TYPO3 Knowledge',
    icon: '📖',
    target: 90
  },
  {
    id: 'category_architecture',
    category: 'category',
    name: 'Architektur-Ass',
    description: 'Erreiche 90%+ in Core Architecture',
    icon: '🏗️',
    target: 90
  },
  {
    id: 'category_extension_arch',
    category: 'category',
    name: 'Extension Architekt',
    description: 'Erreiche 90%+ in Extension Architecture',
    icon: '🧩',
    target: 90
  },
  {
    id: 'category_building',
    category: 'category',
    name: 'Extension Builder',
    description: 'Erreiche 90%+ in Building Extensions',
    icon: '🔧',
    target: 90
  },
  {
    id: 'category_templating',
    category: 'category',
    name: 'Fluid Master',
    description: 'Erreiche 90%+ in Templating & Outputs',
    icon: '🎨',
    target: 90
  },
  {
    id: 'category_security',
    category: 'category',
    name: 'Security Specialist',
    description: 'Erreiche 90%+ in Security',
    icon: '🔒',
    target: 90
  },
  {
    id: 'all_categories_70',
    category: 'category',
    name: 'Allrounder',
    description: 'Erreiche 70%+ in allen Kategorien',
    icon: '🌟',
    target: 70
  },

  // === SPEED ACHIEVEMENTS ===
  {
    id: 'speed_demon',
    category: 'speed',
    name: 'Speed Demon',
    description: 'Durchschnitt <30 Sek/Frage bei 80%+ Korrektheit (mind. 20 Fragen)',
    icon: '⚡',
    target: 30
  },
  {
    id: 'speed_master',
    category: 'speed',
    name: 'Speed Master',
    description: 'Durchschnitt <20 Sek/Frage bei 80%+ Korrektheit (mind. 20 Fragen)',
    icon: '🏃',
    target: 20
  },

  // === ENDURANCE ACHIEVEMENTS ===
  {
    id: 'endurance_30',
    category: 'endurance',
    name: 'Ausdauernd',
    description: 'Absolviere ein Quiz mit 30+ Fragen',
    icon: '🎯',
    target: 30
  },
  {
    id: 'endurance_50',
    category: 'endurance',
    name: 'Marathon Runner',
    description: 'Absolviere ein Quiz mit 50+ Fragen',
    icon: '🏃',
    target: 50
  },
  {
    id: 'endurance_100',
    category: 'endurance',
    name: 'Ultra Marathon',
    description: 'Absolviere ein Quiz mit 100+ Fragen',
    icon: '🏆',
    target: 100
  },

  // === COMEBACK ACHIEVEMENTS ===
  {
    id: 'comeback_phoenix',
    category: 'comeback',
    name: 'Phoenix',
    description: 'Bestehe ein Quiz nach 3 fehlgeschlagenen Versuchen',
    icon: '🔥',
    target: 1
  },
  {
    id: 'comeback_resilient',
    category: 'comeback',
    name: 'Resilient',
    description: 'Bestehe ein Quiz nach 5 fehlgeschlagenen Versuchen',
    icon: '💪',
    target: 1
  }
];

/**
 * Kategorien-Mapping für Achievement-Überprüfung
 */
export const CATEGORY_ACHIEVEMENT_MAP: Record<string, string> = {
  'Programming Basics': 'category_programming',
  'Version Control & Package Management': 'category_version_control',
  'General TYPO3 Knowledge': 'category_general',
  'TYPO3 Core Architecture': 'category_architecture',
  'Extension Software Architecture': 'category_extension_arch',
  'Building TYPO3 Extensions': 'category_building',
  'Templating and Outputs (Fluid)': 'category_templating',
  'Security': 'category_security'
};
