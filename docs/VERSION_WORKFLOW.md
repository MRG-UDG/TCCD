# Version & Release-Notes Management

## Interaktiver Workflow (Empfohlen)

### Build mit interaktivem Bump

```bash
npm run build
```

Du wirst dann gefragt:

```
📦 Interaktiver Version-Bump

Aktuelle Version: 2.1.4

Bump-Type [patch/minor/major/VERSION/n] (default: patch, n=überspringen): minor

Release-Nachricht (optional, Enter für keine): Neue Features: PWA-Installation und Versionserkennung

✓ Minor Version erhöht: 2.1.4 → 2.2.0
📦 package.json aktualisiert
📄 src/version.ts generiert
📝 src/releaseNotes.ts aktualisiert
   → "Neue Features: PWA-Installation und Versionserkennung"
```

**Das war's!** Version, Release-Notes und Build werden automatisch erstellt.

### Nur Version bumpen (ohne Build)

```bash
npm run bump
```

Gleicher interaktiver Prozess, aber ohne anschließenden Build.

## Nicht-interaktive Varianten

### Automatischer Patch-Bump ohne Nachfrage

```bash
npm run build:auto    # Patch-Bump + Build (keine Nachfrage)
npm run bump:patch    # Nur Patch-Bump
npm run bump:minor    # Nur Minor-Bump
npm run bump:major    # Nur Major-Bump
```

### Build ohne Version-Bump

```bash
npm run build:no-bump
```

## Manuelle Release-Notes

Wenn du die nicht-interaktiven Varianten nutzt, kannst du Release-Notes manuell in `src/releaseNotes.ts` eintragen:

```typescript
export const RELEASE_NOTES: ReleaseNote[] = [
  {
    version: '2.2.0',
    message: 'Neue Features und Verbesserungen',
    date: '2025-10-03'
  },
  // Ältere Versionen...
];
```

## Funktionsweise

- Beim ersten Start nach einem Update erkennt die App die neue Version
- Wenn für diese Version Release-Notes existieren, wird ein Modal angezeigt
- Der Hinweis erscheint nur einmal pro Version
- Die zuletzt gesehene Version wird in `localStorage` gespeichert

## Funktionsweise der automatischen Release-Notes

- Release-Notes werden automatisch an den **Anfang** des Arrays eingefügt
- Das Datum wird automatisch auf heute gesetzt
- Sonderzeichen in der Nachricht werden korrekt escaped
- Bei Mehrfach-Builds ohne neue Nachricht bleibt die letzte Nachricht erhalten

## Hinweise

- **Version-Bump überspringen**: Eingabe von `n` oder `N` beendet den Prozess ohne Änderungen
- **Ohne Release-Note**: Die App zeigt trotzdem einen generischen Update-Hinweis
- **Mehrere Versionen übersprungen**: Es wird nur die Release-Note der aktuellen Version angezeigt
- **Leere Nachricht**: Einfach Enter drücken wenn keine spezifische Nachricht gewünscht ist
- **Interaktiv abbrechen**: Strg+C zum Abbrechen des Prozesses
