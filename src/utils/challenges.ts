import { Challenge, ChallengeRequirements, ChallengeRewards } from '../db/database';

/**
 * Challenge Template ohne Datum-Informationen
 */
export interface ChallengeTemplate {
  challengeType: Challenge['challengeType'];
  category?: string;
  name: string;
  description: string;
  icon: string;
  requirements: ChallengeRequirements;
  rewards: ChallengeRewards;
}

/**
 * Tägliche Challenge Templates
 */
export const DAILY_CHALLENGE_TEMPLATES: ChallengeTemplate[] = [
  // Speed Runs
  {
    challengeType: 'speed-run',
    category: 'Security',
    name: 'Security Speed Run',
    description: '10 Security-Fragen in unter 3 Minuten mit 80%+ Genauigkeit',
    icon: '🔒⚡',
    requirements: {
      questionCount: 10,
      timeLimit: 180, // 3 Minuten
      minAccuracy: 80,
      categories: ['Security']
    },
    rewards: {
      xp: 100,
      title: 'Speed Hacker'
    }
  },
  {
    challengeType: 'speed-run',
    category: 'Extension Software Architecture',
    name: 'Extension Sprint',
    description: '15 Extension-Fragen in unter 5 Minuten mit 75%+ Genauigkeit',
    icon: '🧩⚡',
    requirements: {
      questionCount: 15,
      timeLimit: 300, // 5 Minuten
      minAccuracy: 75,
      categories: ['Extension Software Architecture']
    },
    rewards: {
      xp: 120
    }
  },
  {
    challengeType: 'speed-run',
    category: 'Templating and Outputs (Fluid)',
    name: 'Fluid/TypoScript Blitz',
    description: '10 Templating-Fragen in unter 4 Minuten mit 80%+ Genauigkeit',
    icon: '🎨⚡',
    requirements: {
      questionCount: 10,
      timeLimit: 240, // 4 Minuten
      minAccuracy: 80,
      categories: ['Templating and Outputs (Fluid)']
    },
    rewards: {
      xp: 100
    }
  },

  // Perfect Challenges
  {
    challengeType: 'perfect',
    category: 'Programming Basics',
    name: 'Perfekte Programmierung',
    description: '20 Programming Basics-Fragen - alle richtig!',
    icon: '💻✨',
    requirements: {
      questionCount: 20,
      perfectRequired: true,
      categories: ['Programming Basics']
    },
    rewards: {
      xp: 150,
      title: 'Code Perfectionist'
    }
  },
  {
    challengeType: 'perfect',
    category: 'Templating and Outputs (Fluid)',
    name: 'Fluid Perfektion',
    description: '15 Fluid-Fragen - fehlerfreie Performance!',
    icon: '🎨✨',
    requirements: {
      questionCount: 15,
      perfectRequired: true,
      categories: ['Templating and Outputs (Fluid)']
    },
    rewards: {
      xp: 130
    }
  },

  // Mixed Master
  {
    challengeType: 'mixed-master',
    name: 'Mixed Master',
    description: '30 gemischte Fragen aus allen Kategorien mit 90%+ Erfolg',
    icon: '🌟',
    requirements: {
      questionCount: 30,
      minAccuracy: 90
    },
    rewards: {
      xp: 150,
      title: 'Allrounder'
    }
  },
  {
    challengeType: 'mixed-master',
    name: 'Quick Mixed Challenge',
    description: '20 zufällige Fragen mit 85%+ Erfolg',
    icon: '🎯',
    requirements: {
      questionCount: 20,
      minAccuracy: 85
    },
    rewards: {
      xp: 100
    }
  },

  // Accuracy Challenges
  {
    challengeType: 'accuracy',
    category: 'TYPO3 Core Architecture',
    name: 'Architektur-Präzision',
    description: '25 Core Architecture-Fragen mit 95%+ Genauigkeit',
    icon: '🏗️🎯',
    requirements: {
      questionCount: 25,
      minAccuracy: 95,
      categories: ['TYPO3 Core Architecture']
    },
    rewards: {
      xp: 180,
      title: 'Precision Architect'
    }
  },
  {
    challengeType: 'accuracy',
    category: 'Version Control & Package Management',
    name: 'Git-Genauigkeit',
    description: '15 Version Control-Fragen mit 90%+ Erfolg',
    icon: '🔀🎯',
    requirements: {
      questionCount: 15,
      minAccuracy: 90,
      categories: ['Version Control & Package Management']
    },
    rewards: {
      xp: 120
    }
  },

  // Endurance
  {
    challengeType: 'endurance',
    name: 'Ausdauer-Test',
    description: '40 Fragen in einer Session mit 70%+ Erfolg',
    icon: '🏃',
    requirements: {
      questionCount: 40,
      minAccuracy: 70
    },
    rewards: {
      xp: 140
    }
  }
];

/**
 * Wöchentliche Challenge Templates (schwieriger, höhere Belohnungen)
 */
export const WEEKLY_CHALLENGE_TEMPLATES: ChallengeTemplate[] = [
  {
    challengeType: 'category-conqueror',
    name: 'Category Conqueror',
    description: 'Beantworte je 10 Fragen aus jeder Kategorie mit 80%+ Gesamterfolg',
    icon: '👑',
    requirements: {
      questionCount: 80, // 8 Kategorien x 10 Fragen
      minAccuracy: 80
    },
    rewards: {
      xp: 500,
      title: 'Category Master'
    }
  },
  {
    challengeType: 'endurance',
    name: 'Endurance Master',
    description: '100 Fragen Marathon mit 75%+ Erfolg',
    icon: '🏆',
    requirements: {
      questionCount: 100,
      minAccuracy: 75
    },
    rewards: {
      xp: 600,
      title: 'Marathon Champion'
    }
  },
  {
    challengeType: 'perfect',
    name: 'Wöchentliche Perfektion',
    description: '50 gemischte Fragen - alle richtig!',
    icon: '💎',
    requirements: {
      questionCount: 50,
      perfectRequired: true
    },
    rewards: {
      xp: 800,
      title: 'Perfect Week'
    }
  },
  {
    challengeType: 'accuracy',
    name: 'Hochpräzisions-Woche',
    description: '60 Fragen mit 95%+ Genauigkeit',
    icon: '🎯',
    requirements: {
      questionCount: 60,
      minAccuracy: 95
    },
    rewards: {
      xp: 700,
      title: 'Precision Master'
    }
  },
  {
    challengeType: 'speed-run',
    name: 'Wöchentlicher Speed-Marathon',
    description: '50 Fragen in unter 20 Minuten mit 80%+ Erfolg',
    icon: '⚡',
    requirements: {
      questionCount: 50,
      timeLimit: 1200, // 20 Minuten
      minAccuracy: 80
    },
    rewards: {
      xp: 650,
      title: 'Speed Champion'
    }
  }
];

/**
 * Hilfsfunktion: Wählt ein zufälliges Template aus
 */
export function getRandomTemplate(templates: ChallengeTemplate[]): ChallengeTemplate {
  return templates[Math.floor(Math.random() * templates.length)];
}

/**
 * Generiert eine Challenge-ID basierend auf Typ und Datum
 */
export function generateChallengeId(type: 'daily' | 'weekly', date: Date): string {
  if (type === 'daily') {
    return `daily_${date.toISOString().split('T')[0]}`;
  } else {
    // Wöchentliche Challenge: Jahr-W[Wochennummer]
    const weekNumber = getWeekNumber(date);
    const year = date.getFullYear();
    return `weekly_${year}-W${String(weekNumber).padStart(2, '0')}`;
  }
}

/**
 * Berechnet die ISO-Wochennummer
 */
function getWeekNumber(date: Date): number {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
}

/**
 * Berechnet Start- und Enddatum für eine Challenge
 */
export function getChallengeDates(type: 'daily' | 'weekly', date: Date = new Date()): { startDate: Date; endDate: Date } {
  if (type === 'daily') {
    const startDate = new Date(date);
    startDate.setHours(0, 0, 0, 0);
    
    const endDate = new Date(date);
    endDate.setHours(23, 59, 59, 999);
    
    return { startDate, endDate };
  } else {
    // Wöchentlich: Montag 00:00 bis Sonntag 23:59
    const startDate = new Date(date);
    const day = startDate.getDay();
    const diff = startDate.getDate() - day + (day === 0 ? -6 : 1); // Montag
    startDate.setDate(diff);
    startDate.setHours(0, 0, 0, 0);
    
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + 6); // Sonntag
    endDate.setHours(23, 59, 59, 999);
    
    return { startDate, endDate };
  }
}
