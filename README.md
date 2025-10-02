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
- 📖 **PDF-Referenzen**: Jede Frage zeigt die Seitenzahl aus dem TCCD Study Guide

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

Die App enthält aktuell **113 Prüfungsfragen** aus folgenden Kategorien:

### Kategorien
1. **Programming Basics** (10 Fragen)
   - PHP Basics: Namespaces, Type Declarations, Data Types
   - Coding Standards: TYPO3 CGL, PSR-12
   - Semantic Versioning

2. **Version Control & Package Management** (14 Fragen)
   - Git: init, log, commit, push, pull, merge conflicts
   - Composer: require, install, update, dependencies, autoloading

3. **General TYPO3 Knowledge** (12 Fragen)
   - Terminologie: DBAL, TCA, CRUD, FAL, MVC, TCE
   - Deprecation Policy
   - Extension Scanner
   - Application Context

4. **TYPO3 Core Architecture & APIs** (14 Fragen)
   - Extensions, Plugins, Modules
   - Extension Files: ext_emconf, ext_localconf, ext_tables
   - Registry API
   - Flash Messages
   - Annotations: @internal, @deprecated
   - Middleware

5. **Extension Software Architecture** (14 Fragen)
   - Extension States
   - TCA (Table Configuration Array)
   - File Structure & Conventions
   - Caching Framework
   - Upgrade Wizards

6. **Building TYPO3 Extensions** (24 Fragen)
   - Extbase MVC: Controllers, Models, Repositories
   - Domain-Driven Design
   - Object Persistence
   - DataHandler (TYPO3 Core Engine)
   - FlexForms & T3DataStructure
   - Hooks and Events

7. **Templating and Outputs** (15 Fragen)
   - Fluid Basics: Layouts, Templates, Partials
   - ViewHelpers: Built-in & Custom
   - Inline Notation
   - Namespace Imports

8. **Security** (8 Fragen)
   - TYPO3 Security Team
   - Security Advisories
   - Vulnerabilities: SQL Injection, XSS
   - Password Hashing
   - OWASP Guidelines

9. **TypoScript** (2 Fragen)
   - Configuration
   - FlexForm Integration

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

### Build-Varianten & Versionierung

```bash
# Normaler Build (erhöht Patch-Version automatisch)
ddev npm run build                # 2.0.3 → 2.0.4

# Build ohne Version-Erhöhung
ddev npm run build:no-bump

# Nur Version erhöhen (ohne Build)
ddev npm run bump                 # Patch: 2.0.3 → 2.0.4
ddev npm run bump:patch           # Patch: 2.0.3 → 2.0.4
ddev npm run bump:minor           # Minor: 2.0.3 → 2.1.0
ddev npm run bump:major           # Major: 2.0.3 → 3.0.0

# Spezifische Version setzen
ddev npm run bump 2.5.0           # Setzt auf 2.5.0
ddev npm run bump 3.0.0-beta.1    # Pre-Release
```

## 🎓 Verwendung

### Erster Start
1. App öffnen im Browser
2. Datenbank wird automatisch initialisiert (113 Fragen)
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
- 📖 Nutze die **PDF-Seitenzahlen** zum Nachschlagen im Study Guide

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
│   │   ├── questions.ts    # Zentrale Fragen-Datei
│   │   └── questions/      # Kategorie-spezifische Fragen
│   │       ├── 01-programming-basics.ts
│   │       ├── 02-version-control.ts
│   │       ├── 03-general-typo3-knowledge.ts
│   │       ├── 04-typo3-core-architecture.ts
│   │       ├── 05-extension-architecture.ts
│   │       ├── 06-building-extensions.ts
│   │       ├── 07-templating-outputs.ts
│   │       ├── 08-security.ts
│   │       ├── 09-typoscript.ts
│   │       ├── README.md
│   │       ├── PDF_PAGE_MAPPING.md
│   │       └── PDF_PAGES_README.md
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
│   ├── bump-version.js     # Automatisches Version-Bump
│   └── README.md           # Bump-Script Dokumentation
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

Die App verwendet automatisches Semantic Versioning mit erweiterten Optionen:

```bash
# Automatisches Bump (Standard: Patch)
npm run build                     # Erhöht Patch + Build

# Manuelles Bump
npm run bump                      # Patch: 2.0.3 → 2.0.4
npm run bump:patch                # Patch: 2.0.3 → 2.0.4
npm run bump:minor                # Minor: 2.0.3 → 2.1.0
npm run bump:major                # Major: 2.0.3 → 3.0.0

# Spezifische Version setzen
npm run bump 2.5.0                # Direkt auf 2.5.0
npm run bump 3.0.0-beta.1         # Pre-Release Version
```

Version wird im Footer der App angezeigt.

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
Bearbeite die entsprechende Kategorie-Datei in `src/db/questions/`:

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
  difficulty: 'easy' | 'medium' | 'hard',
  pdfPage: 123  // Optional: Seitenzahl im TCCD Study Guide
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

### Version 3.0.0 - UI/UX-Verbesserungen, PDF-Integration & Quiz-Fortsetzen (02.10.2025)

**🎉 Major Update - Professionelles Design & Erweiterte Funktionalität**

**TYPO3 Orange Branding:**
- 🎨 TYPO3 Orange (#FE8600) als primäre Brand-Farbe implementiert
- 🟠 Header, Buttons, Links und alle UI-Elemente in TYPO3 Orange
- 🎭 Custom CSS Properties für Orange-Varianten
- 📱 Theme-Color in PWA Manifest aktualisiert
- ✨ Custom Scrollbar in TYPO3 Orange (Webkit)

**Animationen & Visuelles Feedback:**
- 📈 **Counter-Animationen**: Zahlen zählen beim Laden hoch (useCountUp Hook)
- 📊 **Animierte Progress Bars**: Balken füllen sich gestaffelt (useProgressBar Hook)
- ⏱️ Smooth Easing-Funktionen für professionelle Übergänge
- 🎭 Gestaffelte Animationen mit individuellen Delays

**Mobile-First Optimierungen:**
- 📱 Responsive 2x2 Grid für Statistik-Boxen auf Mobile (xs={6})
- 📅 Datum/Uhrzeit zweizeilig auf Mobile, einzeilig auf Desktop
- 📊 Spaltenüberschriften gekürzt ("Schwierigkeit" → "Level")
- 🔄 Umbruch-Optimierung für Ergebnis-Anzeige (4 / 5<br>(80%))
- 👆 Verbesserte Touch-Targets mit horizontalem Padding

**Statistik-Tabelle Redesign:**
- 🎨 **Pastellfarben**: Grün für bestanden, Gelb für nicht bestanden
- 🔳 Hintergrundfarben richtig implementiert (backgroundColor: 'inherit')
- 🏷️ Legende mit Farberärung unter der Tabelle
- ❌ Kein Hover-Effekt mehr auf Zeilen (cursor: default)
- 📉 Fortschrittsanzeige "3 / 10" statt "Nicht abgeschlossen"
- 📱 Offene Sessions haben weißen Hintergrund (nicht mehr grau)

**Quiz-Fortsetzen Feature:**
- ▶️ **Fortsetzen-Button** für unterbrochene Quiz in Statistik-Tabelle
- 🗑️ **Lösch-Button** für offene Sessions
- 💾 **Automatische Speicherung**: Fortschritt wird nach jeder Frage gesichert
- 🔄 **Neue ResumeQuizPage**: Nahtlose Fortsetzung unterbrochener Quiz
- 📏 Datenbank-Schema erweitert (questionIds, currentQuestionIndex, selectedAnswersMap)
- 🏷️ Badge "🔄 Fortgesetzt" zeigt an, dass Quiz fortgesetzt wurde

**Statistiken zurücksetzen:**
- ⚠️ **Gefahrenzone** mit Reset-Funktion am Ende der StatsPage
- 🔒 **Doppelte Sicherheitsabfrage** vor dem Löschen
- 🗑️ Löscht alle Sessions und Fragenstatistiken
- ✅ Fragen selbst bleiben erhalten
- 🔴 Roter Card-Header mit deutlicher Warnung

**PDF-Integration (Offline-fähig):**
- 📚 **Study Guide PDF** vollständig in PWA integriert (5.3 MB)
- 💾 **Offline verfügbar**: PDF wird automatisch gecacht
- 📄 **Neue PDFViewerPage** mit mobilem Fokus
- 📱 **PWA-Erkennung**: Optimale UX für Standalone-Apps
- 🖥️ **Desktop**: Iframe-Viewer mit voller Höhe
- 📲 **Mobile**: Klare Anleitung für Browser-Zurück-Navigation
- ⚠️ Warnhinweis mit Gesten-Anleitung (iOS: Wischen, Android: Button)
- 🔗 Navigation-Link "📚 Study Guide" hinzugefügt
- 📦 maximumFileSizeToCacheInBytes auf 10 MB erhöht

**Versionsverwaltung:**
- ⏱️ **Frühe Versionsprüfung**: Synchron beim App-Start (vor React-Rendering)
- 🚫 **Blockierender Modal**: App wird erst nach Bestätigung geladen
- 🎉 Keine Animationen mehr vor Versions-Bestätigung
- 💬 Release-Notes werden im Modal angezeigt

**Bugfixes & Verbesserungen:**
- ✅ Ungenutzten useEffect Import entfernt
- ✅ ProgressBar Import in StatsPage entfernt  
- ✅ HTML-Entity für < in Legende ("Nicht bestanden <70%")
- ✅ Gefahrenzone korrekt an Ende der Seite positioniert
- ✅ Pointer-Events für Version-Modal korrigiert
- ✅ Horizontal Padding für PDF-Viewer Buttons auf Mobile
- ✅ Responsive Breakpoints durchgehend optimiert

**Technische Änderungen:**
- 🎨 Neue CSS Custom Properties für TYPO3 Orange-Varianten
- 🧬 Neue Hooks: useCountUp.ts, useProgressBar.ts
- 🧩 Neue Komponente: AnimatedProgressBar.tsx
- 📄 Neue Seite: PDFViewerPage.tsx, ResumeQuizPage.tsx
- 🛣️ Neue Route: /pdf, /quiz/resume
- 💾 Datenbank-Schema erweitert für Quiz-Fortsetzen
- ⚡ Verbesserte Performance durch optimierte Re-Renders

**Breaking Changes:**
- ⚠️ QuizSession Interface erweitert (questionIds, currentQuestionIndex, selectedAnswersMap)
- ⚠️ VersionChangeNotification.tsx wird nicht mehr verwendet

**Nutzererfahrung:**
- 🎯 Professionelles, modernes Design im TYPO3 Corporate Identity
- 🚀 Flüssige Animationen für besseres visuelles Feedback
- 📱 Optimale Mobile-Erfahrung mit klaren Anleitungen
- 🔄 Kein Verlust mehr bei unterbrochenen Quiz
- 📚 Offline-Zugriff auf Study Guide für Lernen unterwegs
- ⚡ Schnellere Ladezeiten durch optimierte Assets

---

### Version 2.1.0 - Vollständiger Fragen-Import mit PDF-Referenzen (01.10.2025)

**🎉 Major Update - Produktionsreif für TCCD-Vorbereitung!**

**Neue Features:**
- ✨ **113 Prüfungsfragen** importiert (150% der echten Prüfung mit 75 Fragen!)
- 📖 **PDF-Seitenzahlen** bei jeder Frage zum Nachschlagen im Study Guide
- 🗂️ **Modulare Struktur**: Fragen in 9 Kategorie-Dateien organisiert
- 📚 **Vollständige Syllabus-Abdeckung**: Alle TCCD-Themen enthalten
- 🔧 **Erweitertes Versions-Management**: Spezifische Versionen setzen möglich

**Fragen-Statistik:**
- Programming Basics: 10 Fragen (9%)
- Version Control: 14 Fragen (12%)
- General TYPO3 Knowledge: 12 Fragen (11%)
- TYPO3 Core Architecture: 14 Fragen (12%)
- Extension Architecture: 14 Fragen (12%)
- Building Extensions: 24 Fragen (21%)
- Templating/Outputs: 15 Fragen (13%)
- Security: 8 Fragen (7%)
- TypoScript: 2 Fragen (2%)

**Schwierigkeitsverteilung:**
- 🟢 Easy: ~36 Fragen (32%)
- 🟡 Medium: ~65 Fragen (58%)
- 🔴 Hard: ~12 Fragen (10%)

**Technische Verbesserungen:**
- 📖 Jede Frage enthält Seitenzahl aus TCCD PDF Study Guide
- 🎨 UI zeigt PDF-Referenz dezent im Card-Header
- 📝 Zusätzliche Referenz in der Erklärung nach dem Feedback
- 🗂️ Fragen in separate Kategorie-Dateien ausgelagert (Wartbarkeit++)
- 📚 Ausführliche Dokumentation in `src/db/questions/README.md`
- 🗺️ Vollständige Seitenzahlen-Zuordnung in `PDF_PAGE_MAPPING.md`

**Version Bump Script Verbesserungen:**
- ✅ Spezifische Versionen setzen: `npm run bump 2.5.0`
- ✅ Bump-Typen: major, minor, patch
- ✅ Validierung und Warnungen bei Downgrade
- ✅ Hilfreiche Fehlermeldungen
- ✅ Dokumentation in `scripts/README.md`

**Neue npm-Befehle:**
```bash
npm run bump              # Patch bump
npm run bump:major        # Major bump
npm run bump:minor        # Minor bump
npm run bump:patch        # Patch bump
npm run bump 2.5.0        # Spezifische Version
```

**Datei-Struktur:**
```
src/db/questions/
├── 01-programming-basics.ts        (10 Fragen)
├── 02-version-control.ts          (14 Fragen)
├── 03-general-typo3-knowledge.ts  (12 Fragen)
├── 04-typo3-core-architecture.ts  (14 Fragen)
├── 05-extension-architecture.ts   (14 Fragen)
├── 06-building-extensions.ts      (24 Fragen)
├── 07-templating-outputs.ts       (15 Fragen)
├── 08-security.ts                 ( 8 Fragen)
├── 09-typoscript.ts               ( 2 Fragen)
├── README.md                      (Übersicht)
├── PDF_PAGE_MAPPING.md            (Seitenzahlen-Zuordnung)
└── PDF_PAGES_README.md            (Implementierungs-Guide)
```

**Breaking Changes:**
- ⚠️ Database Schema erweitert (neues Feld `pdfPage?: number`)
- ⚠️ Alte questions.ts Struktur durch modulare Struktur ersetzt
- 💡 Empfehlung: Datenbank zurücksetzen für saubere Migration

**Verbesserungen:**
- Bessere Code-Organisation durch Kategorie-Dateien
- Einfachere Wartung und Erweiterung
- Vollständige Abdeckung aller TCCD-Syllabus-Themen
- Professionelle Lern-Experience mit PDF-Referenzen

---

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

---

## 🤝 Beitragen

Weitere Fragen aus dem Study Guide können jederzeit hinzugefügt werden. Die modulare Struktur ist darauf ausgelegt, leicht erweiterbar zu sein.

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
