# Version Bump Script

Automatisches Versions-Management für das TCCD Quiz Projekt.

## 🎯 Verwendung

### Standard-Befehle

```bash
# Patch-Version erhöhen (Standard beim Build)
npm run bump              # 2.0.3 → 2.0.4
npm run bump patch        # 2.0.3 → 2.0.4

# Minor-Version erhöhen
npm run bump minor        # 2.0.3 → 2.1.0

# Major-Version erhöhen
npm run bump major        # 2.0.3 → 3.0.0
```

### Spezifische Version setzen

```bash
# Direkt eine bestimmte Version setzen
npm run bump 2.1.0        # Setzt auf 2.1.0
npm run bump 3.0.0        # Setzt auf 3.0.0
npm run bump 2.5.1        # Setzt auf 2.5.1

# Pre-Release Versionen
npm run bump 3.0.0-beta.1
npm run bump 2.1.0-rc.1
```

## 📋 Optionen im Detail

| Befehl | Beispiel | Beschreibung |
|--------|----------|--------------|
| `npm run bump` | 2.0.3 → 2.0.4 | Erhöht Patch (default) |
| `npm run bump patch` | 2.0.3 → 2.0.4 | Erhöht Patch explizit |
| `npm run bump minor` | 2.0.3 → 2.1.0 | Erhöht Minor, setzt Patch auf 0 |
| `npm run bump major` | 2.0.3 → 3.0.0 | Erhöht Major, setzt Minor und Patch auf 0 |
| `npm run bump 2.5.0` | 2.0.3 → 2.5.0 | Setzt spezifische Version |

## 🔧 Was macht das Skript?

1. **Liest** die aktuelle Version aus `package.json`
2. **Berechnet** die neue Version oder verwendet die angegebene
3. **Aktualisiert** `package.json` mit der neuen Version
4. **Generiert** `src/version.ts` mit Version und Build-Datum
5. **Gibt Feedback** über die Änderung aus

## 📦 Automatische Integration

Das Skript wird automatisch beim Build ausgeführt:

```bash
npm run build              # Führt bump-version.js aus + Build
npm run build:no-bump      # Build ohne Version Bump
```

## ✨ Features

- ✅ Semantic Versioning (Major.Minor.Patch)
- ✅ Spezifische Versionen setzen
- ✅ Validierung des Versionsformats
- ✅ Warnung bei Downgrade
- ✅ Generierung von version.ts für die App
- ✅ Hilfreiche Fehlermeldungen
- ✅ Build-Datum wird automatisch gesetzt

## 🎓 Semantic Versioning

Nach [SemVer](https://semver.org/):

- **Major (X.0.0)**: Breaking Changes, inkompatible API-Änderungen
- **Minor (x.X.0)**: Neue Features, abwärtskompatibel
- **Patch (x.x.X)**: Bug-Fixes, abwärtskompatibel

## 📝 Beispiele

### Szenario 1: Neue Features hinzugefügt
```bash
npm run bump minor        # 2.0.3 → 2.1.0
```

### Szenario 2: Bug-Fix
```bash
npm run bump              # 2.0.3 → 2.0.4
# oder
npm run bump patch
```

### Szenario 3: Breaking Changes
```bash
npm run bump major        # 2.0.3 → 3.0.0
```

### Szenario 4: Release vorbereiten
```bash
npm run bump 2.1.0        # Bereite Version 2.1.0 vor
npm run build:no-bump     # Build ohne weitere Version-Erhöhung
```

### Szenario 5: Hotfix direkt auf spezifische Version
```bash
npm run bump 2.0.5        # Springe direkt zu 2.0.5
```

## 🚨 Wichtige Hinweise

- Das Skript validiert das Versionsformat
- Bei manuell gesetzten Versionen erfolgt eine Warnung bei Downgrade
- Die Version wird in `src/version.ts` für die App verfügbar gemacht
- Beim normalen `npm run build` wird automatisch die Patch-Version erhöht
- Nutze `npm run build:no-bump` wenn du die Version nicht erhöhen willst

## 🔍 Generierte Dateien

### src/version.ts
```typescript
// Diese Datei wird automatisch beim Build generiert
export const APP_VERSION = '2.1.0';
export const BUILD_DATE = '2025-01-15T10:30:00.000Z';
```

Diese Konstanten kannst du in der App verwenden:

```typescript
import { APP_VERSION, BUILD_DATE } from './version';

console.log(`TCCD Quiz v${APP_VERSION}`);
console.log(`Build: ${BUILD_DATE}`);
```

## 🛠️ Troubleshooting

**Problem:** "Ungültiges Versionsformat"
```bash
# ❌ Falsch
npm run bump 2.1          
npm run bump v2.1.0       
npm run bump 2.1.0.0      

# ✅ Richtig
npm run bump 2.1.0
```

**Problem:** Version wird nicht erhöht
```bash
# Prüfe ob das Skript ausgeführt wird
node scripts/bump-version.js patch

# Prüfe package.json
cat package.json | grep version
```
