# TCCD Quiz Trainer

Interaktiver Quiz-Trainer für die **TYPO3 CMS Certified Developer (TCCD)** Zertifizierung.

## 🎯 Features

### Quiz-Modi
- ✅ **Übungsmodus (Dry-Run)**: Direkte Rückmeldung nach jeder Frage mit ausführlicher Erklärung
- ✅ **Prüfungsmodus**: Auswertung erst am Ende des Quiz (wie in der echten Prüfung)
- ▶️ **Quiz fortsetzen**: Unterbrochene Quiz nahtlos fortsetzen

### Intelligentes Lernsystem
- 📊 **Adaptive Fragegewichtung**: Schwierige Fragen erscheinen häufiger
- 🎯 **Erfolgsrate-basiert**: Fragen mit niedriger Erfolgsrate (< 30%) werden 4x häufiger gezeigt
- 📈 **Lernfortschritt-Tracking**: Detaillierte Statistiken zu jedem Themenbereich
- 📚 **Historie**: Alle Quiz-Sessions werden gespeichert und ausgewertet
- 📖 **PDF-Referenzen**: Jede Frage zeigt die Seitenzahl aus dem TCCD Study Guide

### Statistiken & Fortschritt
- 📊 **Erweiterte Filter**: Nach Modus, Status und Ergebnis filterbar
- 📄 **Pagination**: 10 Sessions pro Seite mit vollständiger Navigation
- 🔍 **Unbegrenzt**: Alle Quiz-Sessions werden angezeigt (keine Limitierung)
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
- 📱 **Native App Experience**: Bottom Navigation in installierter PWA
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
- ⚡ **Schnell**: Optimierte Performance mit Vite
- 🔢 **Versionierung**: Automatisches Version-Tracking im Footer
- 👤 **Autor-Info**: Kontaktinformationen in den Einstellungen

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
# Normaler Build (erhöht Patch-Version automatisch)
ddev npm run build                # 3.2.0 → 3.2.1

# Build ohne Version-Erhöhung
ddev npm run build:no-bump

# Nur Version erhöhen (ohne Build)
ddev npm run bump                 # Patch: 3.2.0 → 3.2.1
ddev npm run bump:patch           # Patch: 3.2.0 → 3.2.1
ddev npm run bump:minor           # Minor: 3.2.0 → 3.3.0
ddev npm run bump:major           # Major: 3.2.0 → 4.0.0

# Spezifische Version setzen
ddev npm run bump 3.5.0           # Setzt auf 3.5.0
ddev npm run bump 4.0.0-beta.1    # Pre-Release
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

### Offene Quiz
- **Limit**: Maximal 5 offene Quiz gleichzeitig
- **Fortsetzen**: Button auf Homepage oder in Statistiken
- **Löschen**: Offene Sessions können in Statistiken gelöscht werden

### Statistiken
- **Filter**: Nach Modus, Status (offen/abgeschlossen), Ergebnis
- **Pagination**: 10 Sessions pro Seite
- **Alle Sessions**: Keine Limitierung, vollständiger Verlauf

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
│   │   ├── PWABottomNav.tsx
│   │   ├── OpenQuizModal.tsx
│   │   └── PWAUpdatePrompt.tsx
│   ├── pages/              # Haupt-Seiten
│   │   ├── HomePage.tsx
│   │   ├── NewQuizPage.tsx
│   │   ├── QuizPage.tsx
│   │   ├── StatsPage.tsx
│   │   ├── SettingsPage.tsx
│   │   └── QuestionsPage.tsx
│   ├── db/                 # Datenbank-Layer
│   │   ├── database.ts     # Dexie Schema
│   │   ├── questions.ts    # Zentrale Fragen-Datei
│   │   └── questions/      # Kategorie-spezifische Fragen
│   ├── utils/              # Utility-Funktionen
│   │   └── quizLogic.ts    # Quiz-Logik & Algorithmen
│   ├── hooks/              # Custom React Hooks
│   │   ├── useAutoInitializeDB.ts
│   │   ├── useIsPWA.ts
│   │   └── useTheme.ts
│   ├── App.tsx             # Haupt-App
│   ├── App.css             # Styles
│   ├── main.tsx            # Entry Point
│   └── version.ts          # Auto-generiert beim Build
├── public/                 # Statische Assets
│   ├── manifest.json       # PWA Manifest
│   ├── pwa-192x192.png     # PWA Icon
│   ├── pwa-512x512.svg     # PWA Icon
│   └── favicon.svg         # Favicon
├── scripts/                # Build-Scripts
│   └── bump-version.js     # Automatisches Version-Bump
├── docs/                   # Dokumentation
│   ├── PWA_THEME_FEATURES.md
│   ├── PWA_THEME_UPDATE.md
│   ├── IMPLEMENTATION_COMPLETE.md
│   └── OPEN_QUIZ_STATS_UPDATE.md
├── dist/                   # Build Output (docroot)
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
- **Styling**: Bootstrap 5 + Custom CSS mit TYPO3 Orange Branding

## 📊 Statistiken & Fortschritt

Die App trackt automatisch:
- ✅ Anzahl absolvierter Quiz
- ✅ Gesamtzahl beantworteter Fragen
- ✅ Durchschnittliche Erfolgsrate
- ✅ Performance nach Kategorien
- ✅ Stärkste und schwächste Bereiche
- ✅ Historie aller Sessions mit Filter und Pagination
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
npm run bump                      # Patch: 3.2.0 → 3.2.1
npm run bump:patch                # Patch: 3.2.0 → 3.2.1
npm run bump:minor                # Minor: 3.2.0 → 3.3.0
npm run bump:major                # Major: 3.2.0 → 4.0.0

# Spezifische Version setzen
npm run bump 3.5.0                # Direkt auf 3.5.0
npm run bump 4.0.0-beta.1         # Pre-Release Version
```

Version wird im Footer der App angezeigt.

## 🎨 Anpassungen

### Farben ändern
Bearbeite `src/App.css` oder Bootstrap-Variablen:
```css
:root {
  --typo3-orange: #FE8600;
}
```

### Logo/Icons ändern
Ersetze Dateien in `/public`:
- `favicon.svg` - Browser-Icon
- `pwa-192x192.png` - PWA Icon (klein)
- `pwa-512x512.svg` - PWA Icon (groß)

### Weitere Fragen hinzufügen
Bearbeite die entsprechende Kategorie-Datei in `src/db/questions/`

Nach dem Hinzufügen:
1. In "Einstellungen" → "Statistiken zurücksetzen"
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

**Problem:** Datenbank lässt sich nicht initialisieren
- Browser-Konsole öffnen (F12)
- IndexedDB in Developer Tools prüfen
- In Einstellungen "Statistiken zurücksetzen"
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

### Version 3.10.1 - Zeit-Tracking & Prüfungs-Tempo-Analyse (04.10.2025)

**⏱️ Umfassendes Zeit-Tracking für optimale Prüfungsvorbereitung**

**Zeit-Erfassung & Messung:**
- ⏱️ **Präzise Zeitmessung**: Millisekunden-genaue Erfassung pro Frage
- 📊 **Gesamtzeit-Tracking**: totalTimeSpent und averageTimePerQuestion pro Session
- 🎯 **Intelligente Pause-Erkennung**: Page Visibility API pausiert Timer bei:
  - Tab-Wechsel (z.B. zu PDF-Viewer)
  - App-Minimierung
  - Telefon-Anrufe (PWA)
  - Nur aktive Bearbeitungszeit wird gezählt
- 📝 **Historische Daten**: Zeit-Verlauf über alle Sessions

**Prüfungs-Tempo-Analyse:**
- 🎓 **Exam-Modus Simulation**: Hochrechnung auf 75 Fragen in 90 Minuten
- ⏰ **Zielzeit**: 72 Sekunden pro Frage
- ✅ **Bereitschafts-Check**: Kombiniert Tempo + Genauigkeit
- 💬 **Intelligentes Feedback**:
  - Prüfungsbereit: "🎉 15 Minuten Zeitreserve!"
  - Fast bereit: "👍 Noch etwas schneller werden"
  - Zu langsam: "⏱️ 12 Minuten Überziehung - übe schneller!"
  - Genauigkeit zuerst: "📊 Fokus auf Genauigkeit (62%), dann Tempo"

**Zeit-Trend-Visualisierung:**
- 📈 **Neues Balkendiagramm**: Zeigt Entwicklung über Zeit
  - Balkenhöhe = Antwortzeit
  - Farbe = Erfolgsrate (Grün ≥70%, Gelb ≥50%, Rot <50%)
  - Tooltip mit Details (Datum, Zeit, Erfolgsrate)
- 🔄 **Verbesserungs-Analyse**: Vergleicht erste 5 vs. letzte 5 Sessions
- 📊 **Statistiken**: Min/Max/Durchschnitt Antwortzeit
- 💬 **Trend-Feedback**:
  - "🚀 18% schneller geworden - wachsende Sicherheit!"
  - "⏱️ Gleichmäßiger Lernrhythmus"
  - Erscheint ab 6 abgeschlossenen Quiz

**UI-Erweiterungen:**
- 🏆 **Zeit-Anzeige im Erfolgs-Screen**:
  - "⏱️ 15:30 Min · Ø 37 Sek/Frage"
  - Unter Prozentsatz und Fragen-Count
- 📊 **StatsPage neue Sektionen**:
  - Zeit-Trend-Diagramm (ab 2 Quiz)
  - Zeit-Verbesserungs-Alert (ab 6 Quiz)
  - Prüfungsbereit-Check mit Zeitanalyse
- 🎨 **TCCD-Logo Badge-Circle**:
  - Weißer Kreis mit orangenem Rand
  - Ragt 10px über Header hinaus
  - Bessere Sichtbarkeit auf orangenem Hintergrund

**Technische Optimierungen:**
- 🔧 **usePageVisibility Hook**: Zentrale Pause-Logik
- 📦 **TimeTrendChart Komponente**: Wiederverwendbares Trend-Diagramm
- 🎯 **checkExamReadiness()**: Prüfungs-Bereitschafts-Funktion
- 📈 **calculateTimeImprovement()**: Trend-Analyse-Funktion
- ⚡ **Synchronisierte Animationen**: Counter + Progress-Bars starten gleichzeitig

**Datenbank-Schema:**
- 📊 QuizSession.totalTimeSpent (Gesamtzeit in Sekunden)
- ⏱️ QuizSession.averageTimePerQuestion (Durchschnitt)
- 📈 QuestionStats.averageTimeSpent (wird korrekt berechnet)

**Bug Fixes:**
- 🐛 TypeScript: Ungenutzte sessionStartTime entfernt
- 🐛 StatsPage: Alert-Import fehlte
- 🐛 StatsPage: Ungenutzte index-Variable entfernt
- 🐛 Animationen: Delay entfernt für gleichzeitigen Start

---

### Version 3.9.0 - TYPO3 Brand Guidelines & Erweiterte Fragenverwaltung (04.10.2025)

**🎨 Vollständige TYPO3 Brand Compliance & Professionelle Fragenverwaltung**

**TYPO3 Brand Guidelines Implementation:**
- 🎨 **Offizielle TYPO3 Farben**:
  - Key Orange #FF8700, Stage Orange Varianten (Dark, Mid, Light)
  - Sekundärfarben: Petrol #006792, Blue #0080C9
  - Komplette Grauskala: Anthracite, Dark/Mid/Light Grey
- ✍️ **Offizielle Schriftarten**:
  - Source Sans Pro (Regular, Light, Bold) für Body-Text
  - Share (Regular, Bold) für Headlines
  - Lokale Fonts mit WOFF2/WOFF Fallback
- 🏷️ **Intelligentes Badge-System**:
  - Difficulty-Badges mit Orange-Abstufungen (Easy/Medium/Hard)
  - Info-Badges in TYPO3 Blue
  - Secondary-Badges in TYPO3 Petrol
- 🎭 **Button-Varianten**: Primary (Orange), Secondary (Petrol), Info (Blue)
- 📐 **8px Spacing-System**: Konsistente Abstände nach TYPO3 Design Grid
- 🎨 **Card-Akzente**: Top/Left Border in Brand-Farben, Gradient-Cards
- 🦋 **TYPO3 Soul Integration**: Logo als Watermark und Icon-Element
- 🖼️ **TCCD-Zertifikats-Logo**: Motivationselement an 6 strategischen Stellen

**Erweiterte Fragenverwaltung:**
- 🔍 **Umfassende Filter**:
  - Freitext-Suche (Frage, Antwort, Erklärung)
  - Kategorie-Filter mit dynamischer Auswahl
  - Schwierigkeits-Filter (Easy/Medium/Hard/Mixed)
  - Reset-Button für alle Filter
- 📊 **Erweiterte Statistik-Cards**:
  - Fragen insgesamt, Gefilterte Fragen, Kategorien, Mit PDF-Referenz
  - TYPO3 Farb-Codierung (Orange, Blue, Petrol, Grün)
  - 2x2 Grid auf Mobile (optimierte Platznutzung)
- 🔀 **Intelligente Sortierung**:
  - Klickbare Tabellenüberschriften
  - Auf-/Absteigend Toggle
  - Sekundäre Sortierung nach Frage (alphabetisch)
  - Visuelle Indikatoren (↑ ↓ ⇅)
- 📄 **PDF-Seiten-Spalte**: Direkte Referenz zum Study Guide
- 📱 **Mobile-Optimierung**: 2-Spalten-Layout statt 4 (kein horizontales Scrollen)
- 🔍 **Detail-Modal**: Klick auf Frage zeigt vollständige Details
  - Frage, alle Antworten (mit Markierung der richtigen), Erklärung
  - Klickbare PDF-Referenzen (Badge + Button)
  - Farbcodierte Cards (Primary, Info, Warning)
- 🎯 **PWA-Zugang**: Fragenverwaltung über Einstellungen erreichbar

**PDF-Navigation:**
- 📖 **Direct Page Jumping**: URL-Parameter für direkte Seitenzahlen
- 🔗 **Klickbare Referenzen**: Alle PDF-Seitenzahlen sind Links
  - In Fragenverwaltung (Modal Badge + Button)
  - In Quiz (Header Badge + Erklärungstext Button)
- ➕ **Automatischer Offset**: +15 Seiten für korrekte PDF-Seitenzahlen
- 🔄 **State-Preservation**: Quiz-Position bleibt beim PDF-Besuch erhalten
- 🛠️ **Utility-Helper**: Zentrale pdfNavigation.ts mit 3 Helper-Funktionen

**Dark Mode Verbesserungen:**
- 🌗 **Perfekte Kontraste**: Alle Form-Controls optimiert
  - Input-Felder: Dark Grey Background, Super Light Grey Text
  - Labels & Placeholder: Optimierte Lesbarkeit
  - Range-Slider: Orange Thumb auf dunklem Track
- 🎨 **Card-Header**: Dark Grey mit Light Grey Text
- ✅ **Quiz-Antworten**: Weiße Schrift auf orangenem Hintergrund (Primary-Subtle)
- 🏷️ **Badges**: Immer weiß, auch in hervorgehobenen Bereichen
- 📊 **Alert-Info**: Super Light Grey Text statt Blue
- 🔘 **Buttons**: Outline-Secondary mit optimierten Kontrasten

**UI/UX-Verbesserungen:**
- ✨ **Button-Hover**: Weißer Text auf orangenem Hintergrund (Outline-Primary)
- 📱 **Scroll-to-Top**: Alle Bottom-Nav Buttons scrollen nach oben
- 🎯 **Logo-Integration**: TYPO3-Logo mit Auto-Wechsel (Orange/Weiß)
- 🏆 **TCCD-Logo Platzierungen**:
  1. Erfolgs-Screen (120px, prominent bei ≥70%)
  2. HomePage Journey-Visualisierung (TYPO3 → TCCD)
  3. Statistik "Prüfungsbereit" Alert (bei ≥70% Erfolgsrate)
  4. Quiz-Konfiguration Header-Badge
  5. Settings Ziel-Reminder Card
  6. Nicht-Bestanden Motivation (80px, 40% opacity)
  7. PWA Bottom-Nav Watermark (subtil, 8% opacity)
- 🧭 **Navigation vereinfacht**: Fragenverwaltung aus Menü entfernt, über Settings erreichbar
- 📚 **Study Guide konsistent**: Gleiche Funktionalität in Settings wie im Menü

**Datenbank-Optimierungen:**
- 🔄 **Kategorien neu organisiert**: TypoScript-Fragen korrekt zugeordnet
  - FlexForm/TypoScript → Building TYPO3 Extensions
  - Plugin-Konfiguration → TYPO3 Core Architecture
  - Kategorie 9 (TypoScript) entfernt (war leer)
- 📊 **Aktualisierte Zählung**: 113 Fragen in 8 Kategorien

**Technische Updates:**
- 📦 **Neue Dependencies**: PDF-Navigation Utilities
- 🎨 **CSS-Refactoring**: Alle TYPO3 Brand Colors als CSS-Variablen
- 🏗️ **Spacing-System**: Einheitliches 8px Grid
- 🖼️ **Asset-Management**: TYPO3-Logos und TCCD-Zertifikat integriert
- 📝 **Dokumentation**: TYPO3_BRAND_IMPLEMENTATION.md erstellt

**Bug Fixes:**
- 🐛 **Quiz-State-Preservation**: Position bleibt beim PDF-Besuch erhalten
- 🐛 **TypeScript-Errors**: Null-Checks für selectedQuestion
- 🐛 **Mobile Scrolling**: Fragentabelle ohne horizontales Scrollen
- 🐛 **Dark Mode**: Alle Kontrast-Probleme behoben

---

### Version 3.3.0 - PWA Native UI & Erweiterte Quiz-Verwaltung (03.10.2025)

**🎉 Major Update - Native App Experience & verbesserte Quiz-Verwaltung**

**PWA Native UI:**
- 📱 **Bottom Navigation**: Native App-ähnliche Navigation in installierter PWA
  - 4 Haupt-Icons: Home 🏠, Quiz 🎯, Statistik 📊, Einstellungen ⚙️
  - Active States mit TYPO3 Orange Indicator-Line
  - iOS Safe Area Support
  - Backdrop Blur Effekt für modernen Look
- 🌗 **Dark/Light Mode**: Vollständiges Theme-System
  - Light, Dark und Auto-Modus (folgt System-Präferenz)
  - Persistierung in localStorage
  - Bootstrap 5 Dark Mode Integration
  - FOUC Prevention durch frühe Initialisierung
  - Konsistente TYPO3 Orange in beiden Modi
- 🎨 **Einstellungen-Seite**: Neue dedizierte Settings-Seite
  - Theme Switcher ganz oben
  - Link zum TCCD Study Guide PDF
  - App-Informationen mit Autor-Kontakt
  - Gefahrenzone (von Stats verschoben)
- 🧭 **Adaptive Navigation**:
  - Web: Klassische Top-Navigation mit allen Links
  - PWA: Versteckte Top-Nav, Bottom-Nav aktiv
  - Automatische Erkennung via Display Mode

**Offene Quiz-Verwaltung:**
- 🎯 **Prominente Informationen**: Alert-Banner auf HomePage und NewQuizPage
- ▶️ **Quiz fortsetzen Button**: Direkt neben "Quiz konfigurieren"
  - Bei 1 offener Session: Direkter Start
  - Bei mehreren: Modal zur Auswahl (sortiert nach ältestem)
- 🔒 **Limit von 5 offenen Quiz**:
  - Validierung beim Erstellen neuer Quiz
  - Klare Fehlermeldung bei Limit-Überschreitung
  - Button disabled wenn Limit erreicht
- 📋 **Auswahl-Modal**: Übersichtliche Darstellung aller offenen Sessions
  - Anzeige: Modus, Schwierigkeit, Datum, Fortschritt
  - Click zum Fortsetzen
  - Automatisches Schließen nach Auswahl

**Statistiken erweitert:**
- 📊 **Keine Limitierung mehr**: Alle Quiz-Sessions werden angezeigt (vorher nur 10)
- 📄 **Pagination**: 10 Sessions pro Seite
  - Vollständige Navigation (First, Prev, Next, Last)
  - Seitenzahlen mit Ellipsis
  - Anzeige: "Seite X von Y (Z Sessions)"
- 🔍 **3 Filter kombinierbar**:
  - **Modus**: Alle / Übungsmodus / Prüfungsmodus
  - **Status**: Alle / Abgeschlossen / Offen
  - **Ergebnis**: Alle / Bestanden (≥70%) / Nicht bestanden
  - Automatischer Reset zu Seite 1 bei Filter-Änderung
- ⚙️ **Gefahrenzone verschoben**: Von Stats nach Settings
  - Identische Funktionalität (2-stufige Confirmation)
  - Success-Alert + Auto-Reload nach 2 Sekunden

**Neue Komponenten & Hooks:**
- `OpenQuizModal.tsx` - Modal zur Auswahl offener Sessions
- `PWABottomNav.tsx` - Bottom Navigation für PWA
- `SettingsPage.tsx` - Einstellungen-Seite
- `useIsPWA.ts` - PWA Detection Hook
- `useTheme.ts` - Theme Management Hook

**Technische Verbesserungen:**
- 🎨 Dark Mode CSS Variables für alle Components
- 🧩 Modulare Hook-Architektur
- 📱 PWA Manifest vollständig konfiguriert
- ⚡ Optimierte Performance durch gezieltes State-Management
- 🔧 TypeScript-Fehler behoben (unused imports)

**UX-Verbesserungen:**
- 🚀 Kein Verlust mehr von offenen Quiz (Limit + Warnung)
- 📱 Native App Feeling in installierter PWA
- 🌗 Augenfreundlicher Dark Mode
- 🔍 Bessere Übersicht durch Filter und Pagination
- ⚙️ Zentrale Einstellungen statt verstreute Funktionen

**Breaking Changes:**
- ⚠️ Neue Route `/settings` für Einstellungen
- ⚠️ Gefahrenzone nicht mehr in Stats (jetzt in Settings)
- ⚠️ Navigation versteckt sich automatisch in PWA-Modus

---

### Version 3.0.0 - UI/UX-Verbesserungen, PDF-Integration & Quiz-Fortsetzen (02.10.2025)

**🎉 Major Update - Professionelles Design & Erweiterte Funktionalität**

[... vorherige Release Notes bleiben erhalten ...]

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
