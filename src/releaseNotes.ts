/**
 * Release Notes für die App
 * 
 * Trage hier manuell Release-Notes ein, NACHDEM du einen Version-Bump durchgeführt hast.
 * Die Version wird automatisch durch das bump-version.js Script generiert.
 * 
 * Workflow:
 * 1. npm run bump [major|minor|patch] oder npm run build (automatischer Patch-Bump)
 * 2. Neue Version wird in package.json und version.ts geschrieben
 * 3. Trage hier die Release-Note für die neue Version ein
 * 4. Commit & Deploy
 */

export interface ReleaseNote {
  version: string;
  message: string;
  date?: string;
}

export const RELEASE_NOTES: ReleaseNote[] = [
  {
    version: '4.5.2',
    message: 'Neue TYPO3-konforme Farbpalette',
    date: '2025-10-04'
  },

  {
    version: '4.5.1',
    message: 'Neue deutsche Mastery Level',
    date: '2025-10-04'
  },

  {
    version: '4.5.0',
    message: 'Mastery Progress System',
    date: '2025-10-04'
  },

  {
    version: '4.4.11',
    message: '💪 Challenge Mode System komplett! Tägliche/wöchentliche Challenges mit Bonus-XP & Titeln. Expandierbares PWA-Menü vereint Gamification-Bereiche (3 statt 5 Icons). Sticky Navigation außerhalb PWA. Footer immer am unteren Viewport-Ende. Release Notes zeigen alle Änderungen zwischen Versionen.',
    date: '2025-10-04'
  },

  {
    version: '4.4.10',
    message: 'Challenge-Benachrichtigungen in GamificationModal integriert',
    date: '2025-10-04'
  },

  {
    version: '4.4.9',
    message: 'Challenge-Start direkt aus Cards mit allen Parametern',
    date: '2025-10-04'
  },

  {
    version: '4.4.8',
    message: 'Challenge-Überprüfung nach Quiz-Abschluss implementiert',
    date: '2025-10-04'
  },

  {
    version: '4.4.7',
    message: 'Category Badges verwenden jetzt die gleiche graue Farbe wie der Rand',
    date: '2025-10-04'
  },

  {
    version: '4.4.6',
    message: 'Category Badge in obere linke Ecke verschoben',
    date: '2025-10-04'
  },

  {
    version: '4.4.5',
    message: 'PWAExpandableMenu Komponente',
    date: '2025-10-04'
  },

  {
    version: '4.4.4',
    message: 'HomePage verwendet jetzt ChallengeCard-Komponente',
    date: '2025-10-04'
  },

  {
    version: '4.4.3',
    message: 'Cheat-Mode in Challenge-Config',
    date: '2025-10-04'
  },

  {
    version: '4.4.2',
    message: 'Challenge startet sofort ein Quiz',
    date: '2025-10-04'
  },

  {
    version: '4.4.1',
    message: 'div. Korrekturen bei der Challenge Auswertung',
    date: '2025-10-04'
  },

  {
    version: '4.4.0',
    message: 'Challenge Mode System',
    date: '2025-10-04'
  },

  {
    version: '4.3.4',
    message: '🎯 Level-System komplett! 8 Level mit XP-Progression, passende Icons pro Level (🌱💻🏅👥⚙️🏛️⭐👑), vereinheitlichtes Benachrichtigungssystem (Achievements + Level-Ups), Applaus-Sound bei Level-Up, 5 Menüpunkte in PWA Navigation.',
    date: '2025-10-04'
  },

  {
    version: '4.3.3',
    message: 'Neues GamificationModal (Level ups in Trophäen Modal)',
    date: '2025-10-04'
  },

  {
    version: '4.3.2',
    message: 'LevelDisplay angepasst',
    date: '2025-10-04'
  },

  {
    version: '4.3.1',
    message: 'Level-Up Sound',
    date: '2025-10-04'
  },

  {
    version: '4.3.0',
    message: 'Leveling System implementiert',
    date: '2025-10-04'
  },

  {
    version: '4.2.9',
    message: 'neue "Dauer"-Spalte hinzugefügt',
    date: '2025-10-04'
  },

  {
    version: '4.2.8',
    message: 'Custom CSS für die Pagination',
    date: '2025-10-04'
  },

  {
    version: '4.2.7',
    message: 'Erklärung hinzugefügt',
    date: '2025-10-04'
  },

  {
    version: '4.2.6',
    message: '"Kürzlich freigeschaltet" Section komplett überarbeitet',
    date: '2025-10-04'
  },

  {
    version: '4.2.5',
    message: 'Trophäen-Seite für besseren Kontrast optimiert',
    date: '2025-10-04'
  },

  {
    version: '4.2.4',
    message: 'Layout optimiert für eine bessere Raumnutzung auf Desktop',
    date: '2025-10-04'
  },

  {
    version: '4.2.3',
    message: 'Monatslabels absolute positioniert',
    date: '2025-10-04'
  },

  {
    version: '4.2.2',
    message: 'Logik für die Monatsbezeichnungen verbessert',
    date: '2025-10-04'
  },

  {
    version: '4.2.1',
    message: 'Dark Mode Kontrast-Probleme behoben',
    date: '2025-10-04'
  },

  {
    version: '4.2.0',
    message: 'Streak Counter System',
    date: '2025-10-04'
  },

  {
    version: '4.1.0',
    message: '🏆 Gamification-Update! 46 Trophäen in 7 Kategorien, Achievement-Feier mit Fanfare & Animationen, Antwort-Validierung, optimierte PWA-Navigation mit Home-Icon, CheatMode für Dev-Testing, Build-Optimierungen.',
    date: '2025-10-04'
  },

  {
    version: '4.0.10',
    message: 'Verbesserte Abstände & Layout',
    date: '2025-10-04'
  },

  {
    version: '4.0.9',
    message: 'Quiz beenden → Achievement-Checks laufen',
    date: '2025-10-04'
  },

  {
    version: '4.0.8',
    message: 'Randomisierte CheatMode Defaults',
    date: '2025-10-04'
  },

  {
    version: '4.0.7',
    message: 'Achievement Modal - Prominente Anzeige mit Fanfare!',
    date: '2025-10-04'
  },

  {
    version: '4.0.6',
    message: 'Die StatsPage zeigt jetzt auch offene Quizzes an, selbst wenn noch keine abgeschlossen wurden.',
    date: '2025-10-04'
  },

  {
    version: '4.0.5',
    message: 'CheatMode - Vollständig implementiert!',
    date: '2025-10-04'
  },

  {
    version: '4.0.4',
    message: 'Neue URL-Struktur',
    date: '2025-10-04'
  },

  {
    version: '4.0.3',
    message: 'Datenbank-Schema Version 3; Info-Hinweis',
    date: '2025-10-04'
  },

  {
    version: '4.0.2',
    message: 'PWA Bottom Navigation',
    date: '2025-10-04'
  },

  {
    version: '4.0.1',
    message: 'React Chunking-Fehler behoben',
    date: '2025-10-04'
  },

  {
    version: '4.0.0',
    message: 'Achievement System implementiert! Step 1',
    date: '2025-10-04'
  },

  {
    version: '3.10.1',
    message: '⏱️ Zeit-Tracking komplett! Präzise Zeitmessung mit Pause-Erkennung, Prüfungs-Tempo-Analyse, Zeit-Trend-Diagramm, intelligentes Feedback für optimale Prüfungsvorbereitung.',
    date: '2025-10-04'
  },

  {
    version: '3.10.0',
    message: 'Zeit-Tracking & Tempo-Analyse vollständig implementiert',
    date: '2025-10-03'
  },

  {
    version: '3.9.3',
    message: 'Animationen synchronisiert',
    date: '2025-10-03'
  },

  {
    version: '3.9.2',
    message: 'TCCD-Logo als Badge-Circle',
    date: '2025-10-03'
  },

  {
    version: '3.9.1',
    message: 'TCCD-Logo auf orangenem Hintergrund korrigiert',
    date: '2025-10-03'
  },

  {
    version: '3.9.0',
    message: '🎨 TYPO3 Brand Guidelines komplett! Offizielle Farben & Fonts, erweiterte Fragenverwaltung mit Filter & Sortierung, klickbare PDF-Referenzen, TCCD-Logo Integration, perfekte Dark Mode Kontraste.',
    date: '2025-10-04'
  },

  {
    version: '3.8.3',
    message: 'Quiz-Position wird beim PDF-Besuch beibehalten',
    date: '2025-10-03'
  },

  {
    version: '3.8.2',
    message: 'PDF-Seitenverweise auf Quiz-Seiten verlinkt',
    date: '2025-10-03'
  },

  {
    version: '3.8.1',
    message: 'Dark Mode Textfarben korrigiert',
    date: '2025-10-03'
  },

  {
    version: '3.8.0',
    message: 'TCCD-Logo vollständig integriert - Alle 7 Platzierungen',
    date: '2025-10-03'
  },

  {
    version: '3.7.1',
    message: 'PDF-Seiten-Offset korrigiert',
    date: '2025-10-03'
  },

  {
    version: '3.7.0',
    message: 'PDF-Seiten-Navigation vollständig implementiert',
    date: '2025-10-03'
  }
];

/**
 * Gibt die Release-Note für eine bestimmte Version zurück
 */
export function getReleaseNote(version: string): ReleaseNote | undefined {
  return RELEASE_NOTES.find(note => note.version === version);
}

/**
 * Vergleicht zwei Versionen nach Semantic Versioning
 * Returns: -1 wenn v1 < v2, 0 wenn gleich, 1 wenn v1 > v2
 */
function compareVersions(v1: string, v2: string): number {
  const parts1 = v1.split('.').map(Number);
  const parts2 = v2.split('.').map(Number);
  
  for (let i = 0; i < Math.max(parts1.length, parts2.length); i++) {
    const num1 = parts1[i] || 0;
    const num2 = parts2[i] || 0;
    
    if (num1 < num2) return -1;
    if (num1 > num2) return 1;
  }
  
  return 0;
}

/**
 * Gibt alle Release Notes zwischen zwei Versionen zurück (exklusiv fromVersion, inklusiv toVersion)
 * Reihenfolge: Aufsteigend (älteste zuerst)
 */
export function getReleaseNotesBetween(fromVersion: string, toVersion: string): ReleaseNote[] {
  return RELEASE_NOTES
    .filter(note => {
      const isNewerThanFrom = compareVersions(note.version, fromVersion) > 0;
      const isUpToTarget = compareVersions(note.version, toVersion) <= 0;
      return isNewerThanFrom && isUpToTarget;
    })
    .sort((a, b) => compareVersions(a.version, b.version)); // Aufsteigend sortieren
}
