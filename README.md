# TCCD Quiz Trainer

Interaktiver Quiz-Trainer für die **TYPO3 CMS Certified Developer (TCCD)** Zertifizierung.

## 🎯 Features

### Quiz-Modi
- ✅ **Übungsmodus (Dry-Run)**: Direkte Rückmeldung nach jeder Frage mit ausführlicher Erklärung
- ✅ **Prüfungsmodus**: Auswertung erst am Ende des Quiz (wie in der echten Prüfung)

### Intelligentes Lernsystem
- 📊 **Adaptive Fragegewichtung**: Schwierige Fragen erscheinen häufiger
- 🎯 **Erfolgsrate-basiert**: Fragen mit niedriger Erfolgsrate (< 30%) werden 4x häufiger gezeigt
- 📈 **Lernfortschritt-Tracking**: Detaillierte Statistiken zu jedem Themenbereich
- 📚 **Historie**: Alle Quiz-Sessions werden gespeichert und ausgewertet

### Flexible Konfiguration
- 🔧 **Schwierigkeitsgrade**: Einfach, Mittel, Schwer, Gemischt
- 🔢 **Anzahl der Fragen**: 5-75 (echte Prüfung hat 75 Fragen)
- 📋 **Kategorien**: Aus dem offiziellen TCCD Study Guide (3. Edition)

### PWA-Funktionalität
- 📱 **Offline-fähig**: Funktioniert ohne Internetverbindung
- 💾 **Lokale Speicherung**: IndexedDB für Fragen, Sessions und Statistiken
- 🔄 **Auto-Update**: Benachrichtigung bei neuen Versionen
- 📲 **Installierbar**: Als App auf Desktop und Mobile

### Benutzerfreundlichkeit
- 🚀 **Automatische Initialisierung**: Fragen werden beim ersten Start automatisch geladen
- 🎨 **Responsive Design**: Funktioniert auf allen Geräten
- ⚡ **Schnell**: Optimierte Performance mit Vite
- 🔢 **Versionierung**: Automatisches Version-Tracking im Footer

## 📚 Inhalt

Die App enthält aktuell **15 Beispiel-Fragen** aus folgenden Kategorien:

### Kategorien
1. **Programming Basics** (2 Fragen)
   - Semantic Versioning
   - PHP Coding Standards (PSR-12)

2. **General TYPO3 Knowledge** (3 Fragen)
   - Terminologie (TCA, DBAL, CRUD)

3. **Version Control** (1 Frage)
   - Git Basics

4. **TYPO3 Core Architecture** (1 Frage)
   - Flash Messages

5. **Building TYPO3 Extensions** (2 Fragen)
   - Extbase Controller
   - Controller Actions

6. **Templating and Outputs** (6 Fragen)
   - Fluid Basics
   - ViewHelpers
   - Inline Notation
   - ViewHelper Development

Alle Fragen basieren auf dem **TCCD Study Guide (3rd Edition)** von Michael Schams.

## 🚀 Installation & Setup

### Voraussetzungen
- Node.js (v18 oder höher)
- DDEV (für lokale Entwicklung)

### Installation

1. **Dependencies installieren**
   ```bash
   ddev npm install
   ```

2. **Entwicklungsserver starten**
   ```bash
   ddev npm run dev
   ```
   App läuft auf: http://localhost:5173

3. **Production Build erstellen**
   ```bash
   ddev npm run build
   ```
   Build wird in `/dist` generiert (DDEV docroot)

4. **DDEV starten**
   ```bash
   ddev start
   ```
   App läuft auf der DDEV-URL

### Build-Varianten

```bash
# Normaler Build (erhöht Version automatisch)
ddev npm run build

# Build ohne Version-Erhöhung (für Testing)
ddev npm run build:no-bump
```

## 🎓 Verwendung

### Erster Start
1. App öffnen im Browser
2. Datenbank wird automatisch initialisiert (15 Fragen)
3. "Neues Quiz" starten und loslegen!

### Quiz-Konfiguration
- **Modus wählen**: Übung oder Prüfung
- **Schwierigkeit**: Einfach, Mittel, Schwer oder Gemischt
- **Fragenanzahl**: 5-75 Fragen per Slider einstellen

### Tipps für die Prüfungsvorbereitung
- 📖 Beginne mit dem **Übungsmodus** um die Fragen kennenzulernen
- 🧠 Nutze die **Erklärungen** um dein Verständnis zu vertiefen
- 📊 Achte auf die **Statistiken** um Schwachstellen zu identifizieren
- 🎯 Wechsle zum **Prüfungsmodus** wenn du dich sicher fühlst
- ⏱️ Die echte TCCD-Prüfung: **75 Fragen** in **90 Minuten**
- ✅ Zum Bestehen sind **mindestens 70%** erforderlich

## 🏗️ Projektstruktur

```
TCCD/
├── src/
│   ├── components/          # React-Komponenten
│   │   ├── Navigation.tsx
│   │   └── PWAUpdatePrompt.tsx
│   ├── pages/              # Haupt-Seiten
│   │   ├── HomePage.tsx
│   │   ├── NewQuizPage.tsx
│   │   ├── QuizPage.tsx
│   │   ├── StatsPage.tsx
│   │   └── QuestionsPage.tsx
│   ├── db/                 # Datenbank-Layer
│   │   ├── database.ts     # Dexie Schema
│   │   └── questions.ts    # Fragen-Daten
│   ├── utils/              # Utility-Funktionen
│   │   └── quizLogic.ts    # Quiz-Logik & Algorithmen
│   ├── hooks/              # Custom React Hooks
│   │   └── useAutoInitializeDB.ts
│   ├── App.tsx             # Haupt-App
│   ├── App.css             # Styles
│   ├── main.tsx            # Entry Point
│   └── version.ts          # Auto-generiert beim Build
├── public/                 # Statische Assets
│   ├── pwa-192x192.svg     # PWA Icon
│   ├── pwa-512x512.svg     # PWA Icon
│   └── favicon.svg         # Favicon
├── scripts/                # Build-Scripts
│   └── bump-version.js     # Automatisches Version-Bump
├── dist/                   # Build Output (docroot)
├── package.json            # Dependencies
├── vite.config.ts          # Vite + PWA Config
├── tsconfig.json           # TypeScript Config
└── README.md               # Diese Datei
```

## 🔧 Technologie-Stack

- **Frontend**: React 18 + TypeScript
- **Build-Tool**: Vite 5
- **UI Framework**: Bootstrap 5 + React-Bootstrap
- **Routing**: React Router v6
- **Datenbank**: Dexie.js (IndexedDB Wrapper)
- **PWA**: vite-plugin-pwa mit Workbox
- **State Management**: React Hooks (useState, useEffect)
- **Styling**: Bootstrap 5 + Custom CSS

## 📊 Statistiken & Fortschritt

Die App trackt automatisch:
- ✅ Anzahl absolvierter Quiz
- ✅ Gesamtzahl beantworteter Fragen
- ✅ Durchschnittliche Erfolgsrate
- ✅ Performance nach Kategorien
- ✅ Stärkste und schwächste Bereiche
- ✅ Historie aller Sessions
- ✅ Pro Frage: Wie oft richtig/falsch beantwortet

### Intelligente Gewichtung

Das System passt die Häufigkeit der Fragen automatisch an:
- **Neue Fragen**: 2x Gewichtung
- **Erfolgsrate < 30%**: 4x Gewichtung (sehr schwierig)
- **Erfolgsrate 30-60%**: 3x Gewichtung (mittelmäßig)
- **Erfolgsrate 60-80%**: 2x Gewichtung (gut bekannt)
- **Erfolgsrate > 80%**: 1x Gewichtung (sehr gut bekannt)

## 🔄 Versionierung

Die App verwendet automatisches Semantic Versioning:
- **Major.Minor.Patch** (z.B. 1.0.5)
- Bei jedem Build wird die **Patch-Version automatisch erhöht**
- Major und Minor müssen manuell in `package.json` angepasst werden
- Version wird im Footer angezeigt

```bash
# Beispiel
1.0.0 → 1.0.1 → 1.0.2 → ... → 1.0.10 → 1.0.11

# Manuelle Anpassung für Major/Minor
# Bearbeite package.json: "version": "2.0.0"
# Nächster Build: 2.0.0 → 2.0.1
```

## 🎨 Anpassungen

### Farben ändern
Bearbeite `src/App.css` oder Bootstrap-Variablen:
```css
.bg-primary { background-color: deine-farbe !important; }
```

### Logo/Icons ändern
Ersetze Dateien in `/public`:
- `favicon.svg` - Browser-Icon
- `pwa-192x192.svg` - PWA Icon (klein)
- `pwa-512x512.svg` - PWA Icon (groß)

### Weitere Fragen hinzufügen
Bearbeite `src/db/questions.ts`:
```typescript
{
  category: 'Kategorie Name',
  question: 'Deine Frage hier (X)',  // (X) = Anzahl richtige Antworten
  answers: [
    { text: 'Antwort 1', isCorrect: true },
    { text: 'Antwort 2', isCorrect: false },
    // ...
  ],
  correctAnswerIndices: [0],  // Indices der richtigen Antworten
  explanation: 'Erklärung zur Frage',
  difficulty: 'easy' | 'medium' | 'hard'
}
```

Nach dem Hinzufügen:
1. In "Fragen verwalten" → "Datenbank zurücksetzen"
2. Seite neu laden (Auto-Initialisierung lädt neue Fragen)

## 🐛 Troubleshooting

**Problem:** Dependencies können nicht installiert werden
```bash
ddev npm install --legacy-peer-deps
```

**Problem:** Build schlägt fehl
```bash
ddev exec rm -rf node_modules
ddev npm install
ddev npm run build
```

**Problem:** Version wird nicht angezeigt
```bash
# Service Worker löschen
# Browser DevTools (F12) → Application → Service Workers → Unregister
# Seite mit Strg+Shift+R neu laden
```

**Problem:** Datenbank lässt sich nicht initialisieren
- Browser-Konsole öffnen (F12)
- IndexedDB in Developer Tools prüfen
- Browser-Cache löschen
- Seite neu laden

## 📖 Weiterführende Ressourcen

- [TYPO3 Documentation](https://docs.typo3.org)
- [TCCD Syllabus](https://typo3.com/services/certifications/developer-certification/tccd-syllabus)
- [TCCD Study Guide (Buch)](https://leanpub.com/typo3-certified-developer-3rd-edition-en)
- [React Documentation](https://react.dev)
- [Bootstrap Documentation](https://getbootstrap.com)
- [Dexie.js Documentation](https://dexie.org)
- [Vite Documentation](https://vitejs.dev)

## 📋 Release Notes

### Version 1.1.1 - Erste MVP-Version (01.10.2025)

**Neue Features:**
- ✨ Vollständiger Quiz-Trainer mit zwei Modi (Übung & Prüfung)
- 🎯 Intelligentes Lernsystem mit adaptiver Fragegewichtung
- 📊 Umfangreiche Statistiken und Fortschrittsverfolgung
- 📚 15 Beispiel-Fragen aus 6 Kategorien des TCCD Study Guide
- 🚀 Automatische Datenbank-Initialisierung beim ersten Start
- 💾 Offline-fähige PWA mit IndexedDB
- 🔄 Service Worker mit automatischen Updates
- 📱 Responsive Design für alle Geräte
- 🔢 Automatisches Versions-Bump-System
- 🎨 Bootstrap 5 UI mit modernem Design

**Technische Details:**
- React 18 mit TypeScript
- Vite 5 als Build-Tool
- Dexie.js für IndexedDB-Verwaltung
- React Router v6 für Navigation
- vite-plugin-pwa für Service Worker

**Kategorien & Fragen:**
- Programming Basics: 2 Fragen
- General TYPO3 Knowledge: 3 Fragen
- Version Control: 1 Frage
- TYPO3 Core Architecture: 1 Frage
- Building TYPO3 Extensions: 2 Fragen
- Templating and Outputs: 6 Fragen

**Bekannte Einschränkungen:**
- Nur 15 Beispiel-Fragen (echte Prüfung hat 75)
- Kein Timer im Prüfungsmodus
- Keine Bild-Uploads für Fragen
- Daten gehen bei Browser-Cache-Löschung verloren (lokal gespeichert)

**Installation:**
```bash
ddev npm install
ddev npm run build
ddev start
```

Die App ist produktionsreif und sofort einsatzbereit!

---

## 🤝 Beitragen

Weitere Fragen aus dem Study Guide können jederzeit hinzugefügt werden. Die Struktur ist darauf ausgelegt, leicht erweiterbar zu sein.

## 📄 Lizenz

Dieses Projekt basiert auf dem offiziellen TCCD Study Guide (3rd Edition) von Michael Schams.

Die Fragen und Inhalte sind ausschließlich für Lernzwecke bestimmt.

## ⭐ Credits

- **TCCD Study Guide**: Michael Schams
- **TYPO3**: TYPO3 Association
- **Icons & Design**: Bootstrap 5
- **Entwicklung**: DDEV + Vite + React

---

**Viel Erfolg bei deiner TCCD-Zertifizierung!** 🎓🚀
