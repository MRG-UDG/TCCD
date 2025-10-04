# TCCD Quiz Trainer

Interaktiver Quiz-Trainer für die **TYPO3 CMS Certified Developer (TCCD)** Zertifizierung.

## 🎯 Features

### 🏆 Gamification & Motivation (NEU in v4.1.0)
- ✅ **Trophäen-System**: 46 verschiedene Achievements in 7 Kategorien
  - 🔥 Streak (3, 7, 14, 30, 100 Tage)
  - 📊 Quantität (50, 100, 250, 500, 1000 Fragen)
  - ⭐ Qualität (Perfekte Quiz, Bestandene Sessions)
  - 📚 Kategorien (90%+ in einzelnen Bereichen)
  - ⚡ Speed (Schnelle Antworten bei hoher Genauigkeit)
  - 🏃 Ausdauer (30, 50, 100 Fragen pro Quiz)
  - 💪 Comeback (Nach Fehlversuchen bestehen)
- 🎺 **Achievement-Feier**: Prominentes Modal mit Fanfare-Sound und Animationen
  - Konfetti-Effekt, Trophy-Bounce, Glow-Animation
  - Kategorie-spezifische Farben
  - Multi-Achievement Support (nacheinander)
- 📊 **Fortschritts-Tracking**: Aktueller & längster Streak, Level-System vorbereitet
- 🏆 **Trophäen-Seite**: Vollständige Übersicht mit Filtern und Fortschrittsbalken
- 🔗 **URL**: `/trophies` für konsistente Benennung

### Quiz-Modi
- ✅ **Übungsmodus (Dry-Run)**: Direkte Rückmeldung nach jeder Frage mit ausführlicher Erklärung
- ✅ **Prüfungsmodus**: Auswertung erst am Ende des Quiz (wie in der echten Prüfung)
- ▶️ **Quiz fortsetzen**: Unterbrochene Quiz nahtlos fortsetzen

### Antwort-Validierung (NEU in v4.1.0)
- ⚠️ **Intelligente Prüfung**: System warnt bei falscher Anzahl ausgewählter Antworten
- 💡 **Info-Hinweis**: Zeigt Anzahl der richtigen Antworten pro Frage
- ✅ **Grammatisch korrekt**: Singular/Plural-Anpassung in Meldungen

### Intelligentes Lernsystem
- 📊 **Adaptive Fragegewichtung**: Schwierige Fragen erscheinen häufiger
- 🎯 **Erfolgsrate-basiert**: Fragen mit niedriger Erfolgsrate (< 30%) werden 4x häufiger gezeigt
- 📈 **Lernfortschritt-Tracking**: Detaillierte Statistiken zu jedem Themenbereich
- 📚 **Historie**: Alle Quiz-Sessions werden gespeichert und ausgewertet
- 📖 **PDF-Referenzen**: Jede Frage zeigt die Seitenzahl aus dem TCCD Study Guide

### Statistiken & Fortschritt
- 📊 **Erweiterte Filter**: Nach Modus, Status (auch offene!) und Ergebnis filterbar
- 📄 **Pagination**: 10 Sessions pro Seite mit vollständiger Navigation
- 🔍 **Unbegrenzt**: Alle Quiz-Sessions werden angezeigt (keine Limitierung)
- 📈 **Offene Quizzes**: Auch ohne abgeschlossene Sessions sichtbar und löschbar
- 📈 **Visuelle Darstellung**: Farbige Hinterlegung für bestandene/nicht bestandene Quiz
- ⏱️ **Zeit-Tracking**: Präzise Zeitmessung mit Pause-Erkennung
- 🎯 **Prüfungs-Tempo-Analyse**: Hochrechnung auf Prüfungsbedingungen (75 Fragen / 90 Min)
- 📈 **Zeit-Trend-Diagramm**: Visualisierung der Entwicklung über Zeit
- 🚀 **Verbesserungs-Tracking**: "X% schneller geworden"

### Offene Quiz-Verwaltung
- 🎯 **Limit**: Maximal 5 offene Quiz gleichzeitig
- 📋 **Übersicht**: Alert-Banner zeigt Anzahl offener Sessions
- ▶️ **Fortsetzen**: Direkter Zugriff zum Fortsetzen auf Homepage und NewQuiz
- 🗂️ **Auswahl-Modal**: Bei mehreren offenen Sessions wählbar (sortiert nach ältestem)
- ⚠️ **Validierung**: Klare Fehlermeldung wenn Limit erreicht

### PWA-Funktionalität
- 📱 **Native App Experience**: Optimierte Bottom Navigation
  - 🎯 Quiz, 📊 Statistik, 🏆 Trophäen, ⚙️ Einstellungen
  - Home-Icon im Header (nur PWA, nicht auf Startseite)
  - Kein Home-Tab mehr nötig (über Titel erreichbar)
- 🌗 **Dark/Light Mode**: Automatische System-Erkennung oder manuell wählbar
- 💾 **Offline-fähig**: Funktioniert ohne Internetverbindung
- 🔄 **Auto-Update**: Benachrichtigung bei neuen Versionen
- 📲 **Installierbar**: Als App auf Desktop und Mobile

### Flexible Konfiguration
- 🔧 **Schwierigkeitsgrade**: Einfach, Mittel, Schwer, Gemischt
- 🔢 **Anzahl der Fragen**: 5-75 (echte Prüfung hat 75 Fragen)
- 📋 **Kategorien**: Aus dem offiziellen TCCD Study Guide (3. Edition)

### Benutzerfreundlichkeit
- 🚀 **Automatische Initialisierung**: Fragen werden beim ersten Start automatisch geladen
- 🎨 **Responsive Design**: Funktioniert auf allen Geräten
- ⚡ **Schnell**: Optimierte Performance mit Vite & Vendor-Chunking
- 🔢 **Versionierung**: Automatisches Version-Tracking im Footer
- 👤 **Autor-Info**: Kontaktinformationen in den Einstellungen

### 🎮 Entwickler-Tools (v4.1.0)
- 🎮 **CheatMode**: Schnelles Testing von Achievements und Statistiken
  - Aktivierbar über `CHEAT_MODE_ENABLED` in `/src/config.ts`
  - Gelber "🎮 CheatMode starten" Button auf NewQuizPage
  - Cheat-Button im Quiz mit Modal für Ergebnis (✅/❌) und Zeit (⚡⏱️🐌)
  - Automatische Antwort-Simulation für schnelles Durchlaufen
  - ⚠️ Vor Production-Deploy deaktivieren!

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
# Normaler Build (interaktives Version-Bump)
ddev npm run build

# Build ohne Version-Erhöhung
ddev npm run build:no-bump

# Nur Version erhöhen (ohne Build)
ddev npm run bump                 # Interaktiv
ddev npm run bump:patch           # Patch: 4.0.0 → 4.0.1
ddev npm run bump:minor           # Minor: 4.0.0 → 4.1.0
ddev npm run bump:major           # Major: 4.0.0 → 5.0.0

# Spezifische Version setzen
ddev npm run bump 4.1.0           # Setzt auf 4.1.0
ddev npm run bump 4.2.0-beta.1    # Pre-Release
```

## 🎓 Verwendung

### Erster Start
1. App öffnen im Browser
2. Datenbank wird automatisch initialisiert (113 Fragen + Trophäen-System)
3. "Neues Quiz" starten und loslegen!

### Quiz-Konfiguration
- **Modus wählen**: Übung oder Prüfung
- **Schwierigkeit**: Einfach, Mittel, Schwer oder Gemischt
- **Fragenanzahl**: 5-75 Fragen per Slider einstellen
- **CheatMode** (nur Dev): Für schnelles Testing verfügbar

### Trophäen sammeln
- 🏆 **Automatisch**: Trophäen werden nach jedem Quiz geprüft
- 🎺 **Celebration**: Prominentes Modal mit Fanfare beim Freischalten
- 📊 **Übersicht**: Alle Trophäen unter `/trophies` einsehbar
- 🔍 **Filter**: Nach Kategorie und Status (freigeschaltet/gesperrt)
- 📈 **Fortschritt**: Sichtbarer Progress-Balken für jede Trophäe

### Offene Quiz
- **Limit**: Maximal 5 offene Quiz gleichzeitig
- **Fortsetzen**: Button auf Homepage oder in Statistiken
- **Löschen**: Offene Sessions können in Statistiken gelöscht werden (auch ohne abgeschlossene)

### Statistiken
- **Filter**: Nach Modus, Status (offen/abgeschlossen), Ergebnis
- **Pagination**: 10 Sessions pro Seite
- **Alle Sessions**: Keine Limitierung, vollständiger Verlauf

### Tipps für die Prüfungsvorbereitung
- 📖 Beginne mit dem **Übungsmodus** um die Fragen kennenzulernen
- 🧠 Nutze die **Erklärungen** um dein Verständnis zu vertiefen
- 📊 Achte auf die **Statistiken** um Schwachstellen zu identifizieren
- 🏆 **Sammle Trophäen** für zusätzliche Motivation
- 🔥 **Halte deinen Streak** für tägliches Lernen aufrecht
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
│   │   ├── PWABottomNav.tsx
│   │   ├── PWAHeader.tsx (NEU)
│   │   ├── AchievementModal.tsx (NEU)
│   │   ├── AchievementBadge.tsx (NEU)
│   │   ├── CheatModal.tsx (NEU)
│   │   └── OpenQuizModal.tsx
│   ├── pages/              # Haupt-Seiten
│   │   ├── HomePage.tsx
│   │   ├── NewQuizPage.tsx
│   │   ├── QuizPage.tsx
│   │   ├── ResumeQuizPage.tsx
│   │   ├── StatsPage.tsx
│   │   ├── AchievementsPage.tsx (NEU)
│   │   ├── SettingsPage.tsx
│   │   └── QuestionsPage.tsx
│   ├── db/                 # Datenbank-Layer
│   │   ├── database.ts     # Dexie Schema (v3)
│   │   ├── questions.ts    # Zentrale Fragen-Datei
│   │   └── questions/      # Kategorie-spezifische Fragen
│   ├── utils/              # Utility-Funktionen
│   │   ├── quizLogic.ts
│   │   ├── achievements.ts (NEU)
│   │   └── achievementLogic.ts (NEU)
│   ├── hooks/              # Custom React Hooks
│   │   ├── useAutoInitializeDB.ts
│   │   ├── useIsPWA.ts
│   │   └── useTheme.ts
│   ├── config.ts           # Entwickler-Konfiguration (NEU)
│   ├── App.tsx
│   └── main.tsx
├── public/                 # Statische Assets
│   ├── sounds/             # Fanfare-Sounds (NEU)
│   └── ...
└── dist/                   # Build Output
    └── js/                 # Optimierte Vendor-Chunks (NEU)
        ├── vendor-react-*.js
        ├── vendor-router-*.js
        ├── vendor-bootstrap-*.js
        └── vendor-dexie-*.js
```

## 🔧 Technologie-Stack

- **Frontend**: React 18 + TypeScript
- **Build-Tool**: Vite 5 mit optimiertem Vendor-Chunking
- **UI Framework**: Bootstrap 5 + React-Bootstrap
- **Routing**: React Router v6
- **Datenbank**: Dexie.js v3 (IndexedDB) - 3 Versionen mit Migrations
- **PWA**: vite-plugin-pwa mit Workbox
- **State Management**: React Hooks (useState, useEffect)
- **Sound**: Web Audio API mit MP3-Fallback
- **Styling**: Bootstrap 5 + Custom CSS mit TYPO3 Brand Guidelines

## 📊 Trophäen-System

Das Gamification-System motiviert durch:

### Kategorien
- **Streak** 🔥: Tägliches Lernen (3-100 Tage)
- **Quantität** 📊: Anzahl beantworteter Fragen (50-1000)
- **Qualität** ⭐: Perfekte Quiz und Bestehensquote
- **Kategorien** 📚: Meisterschaft in einzelnen Themenbereichen
- **Speed** ⚡: Schnelle Antworten bei hoher Genauigkeit
- **Ausdauer** 🏃: Lange Quiz-Sessions (30-100 Fragen)
- **Comeback** 💪: Erfolg nach Rückschlägen

### Automatische Überprüfung
Nach jedem abgeschlossenen Quiz:
1. System prüft alle 46 Achievements
2. Neu freigeschaltete werden erkannt
3. 🎺 Fanfare spielt ab
4. Modal zeigt Trophäe mit Animation
5. Fortschritt wird gespeichert

## 🎮 CheatMode (nur Entwicklung)

Für schnelles Testing von Achievements:

1. **Aktivieren** in `/src/config.ts`:
   ```typescript
   export const CHEAT_MODE_ENABLED = true;
   ```

2. **Verwenden**:
   - "🎮 CheatMode starten" auf NewQuizPage
   - Im Quiz: "🎮 Cheat" Button klicken
   - Ergebnis (✅/❌) und Zeit wählen
   - "Simulieren" → Automatisch weiter

3. **Deaktivieren** vor Production:
   ```typescript
   export const CHEAT_MODE_ENABLED = false;
   ```

## 🔄 Versionierung

Die App verwendet automatisches Semantic Versioning:

```bash
# Interaktives Bump (empfohlen)
ddev npm run build

# Automatisches Bump
ddev npm run bump:patch   # 4.1.0 → 4.1.1
ddev npm run bump:minor   # 4.1.0 → 4.2.0
ddev npm run bump:major   # 4.1.0 → 5.0.0
```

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

**Problem:** Datenbank lässt sich nicht initialisieren
- Browser-Konsole öffnen (F12)
- IndexedDB in Developer Tools prüfen
- In Einstellungen "Statistiken zurücksetzen"
- Seite neu laden

**Problem:** Trophäen werden nicht freigeschaltet
- Browser-Konsole öffnen (F12)
- Schaue nach `🏆 Neue Achievements: [...]`
- Datenbank-Version prüfen (sollte v3 sein)
- Optional: IndexedDB löschen und neu initialisieren

## 📖 Weiterführende Ressourcen

- [TYPO3 Documentation](https://docs.typo3.org)
- [TCCD Syllabus](https://typo3.com/services/certifications/developer-certification/tccd-syllabus)
- [TCCD Study Guide (Buch)](https://leanpub.com/typo3-certified-developer-3rd-edition-en)
- [React Documentation](https://react.dev)
- [Bootstrap Documentation](https://getbootstrap.com)
- [Dexie.js Documentation](https://dexie.org)
- [Vite Documentation](https://vitejs.dev)

## 📋 Release Notes

### Version 4.1.0 - Gamification & Trophäen-System (04.10.2025)

**🏆 Major Feature Release - Motivation durch Achievements**

**Trophäen-System:**
- 🏆 **46 Achievements** in 7 Kategorien implementiert
  - Streak: 3, 7, 14, 30, 100 Tage tägliches Lernen
  - Quantität: 50, 100, 250, 500, 1000 Fragen beantwortet
  - Qualität: Perfekte Quiz, Bestandene Sessions, Konsistenz
  - Kategorien: 90%+ Meisterschaft in einzelnen Bereichen
  - Speed: < 30s oder < 20s pro Frage bei 80%+ Genauigkeit
  - Ausdauer: 30, 50, 100 Fragen pro Quiz
  - Comeback: Erfolg nach mehreren Fehlversuchen
- 🎺 **Achievement Modal**: Vollbild-Celebration beim Freischalten
  - Fanfare-Sound (MP3 oder Web Audio API Fallback)
  - Konfetti-Animation (20 fallende Partikel)
  - Trophy-Bounce mit Glow-Effekt
  - Gestaffelte Animationen (Trophy → Titel → Icon → Name → Badge → Button)
  - Multi-Achievement Support (zeigt mehrere nacheinander)
  - Kategorie-spezifische Farben
- 📊 **Fortschritts-Tracking**:
  - Aktueller Streak & längster Streak
  - Freigeschaltete vs. gesperrte Trophäen
  - Fortschrittsbalken für alle Achievements
- 🏆 **Trophäen-Seite** (`/trophies`):
  - Gesamtfortschritt mit Percentage
  - Filter nach Kategorie und Status
  - Gruppierung nach Kategorien
  - AchievementBadge-Komponente mit Progress-Balken
  - Unlock-Datum für freigeschaltete Trophäen

**Antwort-Validierung:**
- 💡 **Info-Hinweis**: Zeigt erwartete Anzahl richtiger Antworten
- ⚠️ **Smart Validation**: Prüft Anzahl vor dem Absenden
  - "Du hast nur 2 von 3 Antworten markiert"
  - "Du hast 4 Antworten, aber nur 3 sind richtig"
- ✅ **Grammatisch korrekt**: Singular/Plural dynamisch angepasst
- 🔄 **Auto-Reset**: Warning verschwindet beim Ändern der Auswahl

**PWA Navigation optimiert:**
- 🏠 **Home-Icon im Header**: Ersetzt Home-Tab in Bottom Nav
  - Erscheint nur in PWA, nicht auf Startseite selbst
  - Fixer Header mit "TCCD Quiz Trainer" Titel
  - Scroll-to-Top Funktion
- 📱 **4 Bottom-Tabs**: Quiz, Statistik, Trophäen, Einstellungen
  - Kürzere Labels (Trophäen statt Achievements)
  - Optimale One-Hand-Bedienung
  - Mehr Platz für wichtige Features

**CheatMode für Entwicklung:**
- 🎮 **Aktivierbar** via `CHEAT_MODE_ENABLED` in `/src/config.ts`
- 🚀 **Schnelles Testing**:
  - "🎮 CheatMode starten" Button auf NewQuizPage
  - Cheat-Button im Quiz neben "Antwort überprüfen"
  - Modal mit Randomisierten Defaults (80% richtig, zufällige Zeit)
  - Auto-Simulation von Antworten
  - Valide Daten für Statistiken und Trophäen
- ⏱️ **Zeit-Optionen**: Schnell (5s), Normal (30s), Langsam (60s)
- 🎲 **Smart Defaults**: Randomisiert bei jedem Öffnen, änderbar

**StatsPage Verbesserungen:**
- 📊 **Offene Quizzes**: Auch ohne abgeschlossene Sessions sichtbar
- 💡 **Info-Hinweis**: Erklärt Situation bei nur offenen Sessions
- 🗑️ **Löschen möglich**: Auch vor erstem abgeschlossenen Quiz
- 📈 **Bedingte Anzeige**: Statistik-Cards nur bei abgeschlossenen Sessions
- 🎯 **Bessere UX**: Kein leerer Screen mehr

**Build-Optimierungen:**
- 📦 **Vendor-Chunking**: Libraries in separate, cachbare Dateien
  - `vendor-react-*.js` (~180 KB) - React + React-DOM
  - `vendor-router-*.js` (~50 KB) - React Router
  - `vendor-bootstrap-*.js` (~200 KB) - Bootstrap
  - `vendor-dexie-*.js` (~80 KB) - Dexie
- 🗂️ **Strukturierte Outputs**:
  - `/js/` - JavaScript Bundles
  - `/css/` - Stylesheets
  - `/img/` - Bilder
  - `/fonts/` - Schriftarten
- ⚡ **Performance**: Paralleles Laden, besseres Caching
- 🔧 **Terser**: drop_console für Production (optional)

**Datenbank v3:**
- 📊 **completedAt Index**: Effiziente Queries für Achievements
- 🏆 **achievements Table**: Speichert alle 46 Trophäen
- 📈 **userProgress Table**: Streak, Level, XP, unlocked Achievements
- 🔄 **Auto-Migration**: Von v1/v2 zu v3 automatisch

**Technische Details:**
- 🎨 **Neue Komponenten**:
  - `AchievementModal.tsx` + CSS (Fullscreen-Celebration)
  - `AchievementBadge.tsx` (Einzelne Trophäen-Karte)
  - `CheatModal.tsx` (Dev-Testing)
  - `PWAHeader.tsx` + CSS (Home-Icon für PWA)
- 🔧 **Neue Utils**:
  - `achievements.ts` (46 Achievement-Definitionen)
  - `achievementLogic.ts` (Check & Unlock-Logik)
  - `config.ts` (CHEAT_MODE_ENABLED)
- 🎵 **Sound-System**:
  - `/public/sounds/fanfare.mp3` (optional)
  - Web Audio API Fallback (C-E-G-C Akkord)
- 📦 **Dependencies**: Keine neuen (nutzt bestehende)

**Bug Fixes:**
- 🐛 React Vendor-Chunking: Scheduler in react-vendor Bundle
- 🐛 PWA Manifest: Korrekte `purpose` Attribute für Icons
- 🐛 TypeScript: Ungenutzte Imports entfernt (Badge, progress)
- 🐛 Achievement-Anzeige: Modal außerhalb isFinished-Bedingung

**Breaking Changes:**
- ⚠️ Datenbank-Version 3 (automatische Migration)
- ⚠️ PWA Bottom-Nav: Home-Tab entfernt
- ⚠️ URL-Struktur: `/trophies` statt `/achievements`
- ⚠️ Redirect: `/achievements` → `/trophies` (backward compatible)

---

### Version 3.10.1 - Zeit-Tracking & Prüfungs-Tempo-Analyse (04.10.2025)

**⏱️ Umfassendes Zeit-Tracking für optimale Prüfungsvorbereitung**

[Vorherige Release Notes beibehalten...]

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
- **Entwickler**: Marko Röper-Grewe (marko.roeper-grewe@udg.de)

---

**Viel Erfolg bei deiner TCCD-Zertifizierung!** 🎓🚀
