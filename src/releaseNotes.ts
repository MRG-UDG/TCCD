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
