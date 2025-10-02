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
