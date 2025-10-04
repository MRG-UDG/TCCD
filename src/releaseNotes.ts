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
    message: 'Verbesserte Abstände & Layout:',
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
  },

  {
    version: '3.6.8',
    message: 'Mobile-optimierte Tabelle',
    date: '2025-10-03'
  },

  {
    version: '3.6.7',
    message: 'Card-Abstände optimiert',
    date: '2025-10-03'
  },

  {
    version: '3.6.6',
    message: 'Responsive Layout-Verbesserung',
    date: '2025-10-03'
  },

  {
    version: '3.6.5',
    message: 'Hover-Lesbarkeit für Outline-Primary Buttons verbessert',
    date: '2025-10-03'
  },

  {
    version: '3.6.4',
    message: 'Study Guide Button mit voller Funktionalität',
    date: '2025-10-03'
  },

  {
    version: '3.6.3',
    message: 'Fragenverwaltung in Einstellungen hinzugefügt',
    date: '2025-10-03'
  },

  {
    version: '3.6.2',
    message: 'Badge-Farbe in hervorgehobenen Antworten korrigiert',
    date: '2025-10-03'
  },

  {
    version: '3.6.1',
    message: 'Darkmode Verbesserungen',
    date: '2025-10-03'
  },

  {
    version: '3.6.0',
    message: 'Vollständige TYPO3 Brand Guidelines Implementation',
    date: '2025-10-03'
  },

  {
    version: '3.5.0',
    message: 'Neue Sortier-Funktion',
    date: '2025-10-03'
  },

  {
    version: '3.4.1',
    message: 'Fragen verschoben',
    date: '2025-10-03'
  },

  {
    version: '3.4.0',
    message: 'Fragenverwaltung',
    date: '2025-10-03'
  },

  {
    version: '3.3.1',
    message: 'Verbesserte Textfarbe im Darkmode',
    date: '2025-10-03'
  },

  {
    version: '3.3.0',
    message: 'Offizielle TYPO3 Farbpalette implementiert',
    date: '2025-10-03'
  },

  {
    version: '3.2.2',
    message: 'Nach oben Scrollen bei Menüwechsel',
    date: '2025-10-03'
  },

  {
    version: '3.2.1',
    message: 'Ein paar CSS Verbesserungen',
    date: '2025-10-03'
  },

  {
    version: '3.2.0',
    message: 'Offene Quiz-Verwaltung',
    date: '2025-10-03'
  },

  {
    version: '3.1.0',
    message: 'PWA Bottom Navigation',
    date: '2025-10-02'
  },

  {
    version: '3.0.0',
    message: 'Umfassende UI/UX-Verbesserungen und PDF-Integration',
    date: '2025-10-02'
  },

  {
    version: '2.5.5',
    message: 'CSS fixes',
    date: '2025-10-02'
  },

  {
    version: '2.5.3',
    message: 'Neue PDF-Viewer-Seite',
    date: '2025-10-02'
  },

  {
    version: '2.5.2',
    message: 'Bootstrap Modal für Versionsupdate',
    date: '2025-10-02'
  },

  {
    version: '2.5.1',
    message: 'Overlay und Modal getrennt',
    date: '2025-10-02'
  },

  {
    version: '2.5.0',
    message: 'PDF Integration',
    date: '2025-10-02'
  },

  {
    version: '2.4.4',
    message: 'Versionsprüfung verschoben',
    date: '2025-10-02'
  },

  {
    version: '2.4.2',
    message: 'Letzte Quiz-Sessions besser eingefärbt',
    date: '2025-10-02'
  },

  {
    version: '2.4.1',
    message: 'Neue Reihenfolge auf der StatsPage',
    date: '2025-10-02'
  },

  {
    version: '2.4.0',
    message: 'Gefahrenzone Features',
    date: '2025-10-02'
  },

  {
    version: '2.3.2',
    message: 'Responsive Datums-/Uhrzeitanzeige',
    date: '2025-10-02'
  },

  {
    version: '2.3.1',
    message: 'Optimierungen für mobile Ansicht',
    date: '2025-10-02'
  },

  {
    version: '2.3.0',
    message: 'Quiz fortsetzen & Löschen',
    date: '2025-10-02'
  },

  {
    version: '2.2.6',
    message: 'Balkenanimation',
    date: '2025-10-02'
  },

  {
    version: '2.2.5',
    message: 'kleine Spielerei mit Zahlenanimationen',
    date: '2025-10-02'
  },

  {
    version: '2.2.4',
    message: 'Noch bessere Responsivität.',
    date: '2025-10-02'
  },

  {
    version: '2.2.3',
    message: 'Resp. Verbesserungen',
    date: '2025-10-02'
  },

  {
    version: '2.2.2',
    message: 'Icon verbessert',
    date: '2025-10-02'
  },

  {
    version: '2.2.1',
    message: 'Farbanpassungen',
    date: '2025-10-02'
  },

  {
    version: '2.1.4',
    message: 'Hallo neue Version :-)',
    date: '2025-10-02'
  }
  // Weitere Release-Notes hier hinzufügen
  // {
  //   version: '2.2.0',
  //   message: 'Neue Features: PWA-Installation und Versionserkennung!',
  //   date: '2025-10-03'
  // }
];

/**
 * Gibt die Release-Note für eine bestimmte Version zurück
 */
export function getReleaseNote(version: string): ReleaseNote | undefined {
  return RELEASE_NOTES.find(note => note.version === version);
}
