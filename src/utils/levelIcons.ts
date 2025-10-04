/**
 * Level-Icons für verschiedene Erfahrungsstufen
 * Jedes Level hat ein passendes Icon und Farbe
 */

export interface LevelIconData {
  icon: string;
  color: string;
  bgColor: string;
}

/**
 * Level-Icons mit passenden Emojis/Icons
 */
export const LEVEL_ICONS: Record<number, LevelIconData> = {
  1: {
    icon: '🌱', // Sprössling - Wachstum, Beginn
    color: '#4CAF50',
    bgColor: '#E8F5E9'
  },
  2: {
    icon: '💻', // Computer - Standard-Entwicklung
    color: '#2196F3',
    bgColor: '#E3F2FD'
  },
  3: {
    icon: '🏅', // Medaille - Erfahrung/Erfolg
    color: '#FF9800',
    bgColor: '#FFF3E0'
  },
  4: {
    icon: '👥', // Gruppe - Führung/Moderation
    color: '#9C27B0',
    bgColor: '#F3E5F5'
  },
  5: {
    icon: '⚙️', // Zahnrad - TYPO3 Specialist (Know-How+System)
    color: '#FF8700',
    bgColor: '#FFF5EB'
  },
  6: {
    icon: '🏛️', // Gebäude/Säule - Solution Architect (Struktur)
    color: '#607D8B',
    bgColor: '#ECEFF1'
  },
  7: {
    icon: '⭐', // Stern - TYPO3 Expert (Expertise)
    color: '#FFD700',
    bgColor: '#FFFDE7'
  },
  8: {
    icon: '👑', // Krone - CMS Master (Meisterschaft)
    color: '#E91E63',
    bgColor: '#FCE4EC'
  }
};

/**
 * Gibt das Icon für ein bestimmtes Level zurück
 */
export function getLevelIcon(level: number): LevelIconData {
  return LEVEL_ICONS[level] || LEVEL_ICONS[1];
}

/**
 * Gibt nur das Emoji-Icon für ein Level zurück
 */
export function getLevelEmoji(level: number): string {
  return getLevelIcon(level).icon;
}
