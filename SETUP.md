# TCCD Quiz Trainer - Setup Guide

## ✅ Was wurde erstellt?

Eine vollständige, PWA-fähige Quiz-Anwendung für die TYPO3 Certified Developer Zertifizierung mit:

### Technologie
- **React 18** mit TypeScript
- **Bootstrap 5** für UI
- **Vite** als Build-Tool
- **IndexedDB** (via Dexie.js) für lokale Datenspeicherung
- **PWA-Unterstützung** für Offline-Funktionalität

### Features
1. **Zwei Quiz-Modi**
   - Übungsmodus: Sofortige Rückmeldung nach jeder Frage
   - Prüfungsmodus: Auswertung am Ende

2. **Intelligentes Lernsystem**
   - Gewichtung der Fragen basierend auf Erfolgsrate
   - Schwierige Fragen erscheinen häufiger
   - Gut bekannte Fragen seltener

3. **Umfangreiche Statistiken**
   - Gesamtfortschritt
   - Performance nach Kategorien
   - Stärken und Schwächen
   - Historie aller Sessions

4. **Flexible Konfiguration**
   - 3 Schwierigkeitsgrade + gemischt
   - 5-75 Fragen pro Quiz
   - Basiert auf offiziellem Study Guide

## 🚀 Installation

### 1. Dependencies installieren
```bash
cd /Users/marko.roeper-grewe/PROJEKTE/TCCD
ddev npm install
```

### 2. Development Server starten
```bash
ddev npm run dev
```

Die App läuft nun auf `http://localhost:5173`

### 3. Production Build erstellen
```bash
ddev npm run build
```

Der Build wird in `/dist` generiert (DDEV docroot).

### 4. DDEV starten
```bash
ddev start
```

## 📁 Projektstruktur

```
TCCD/
├── src/
│   ├── components/
│   │   └── Navigation.tsx           # Haupt-Navigation
│   ├── pages/
│   │   ├── HomePage.tsx             # Startseite mit Übersicht
│   │   ├── NewQuizPage.tsx          # Quiz-Konfiguration
│   │   ├── QuizPage.tsx             # Quiz durchführen
│   │   ├── StatsPage.tsx            # Statistiken
│   │   └── QuestionsPage.tsx        # Fragenverwaltung
│   ├── db/
│   │   ├── database.ts              # IndexedDB Schema (Dexie)
│   │   └── questions.ts             # 15 Beispiel-Fragen
│   ├── utils/
│   │   └── quizLogic.ts             # Kern-Logik
│   ├── App.tsx                      # Haupt-App mit Routing
│   ├── App.css                      # Styles
│   └── main.tsx                     # Entry Point
├── public/                          # Statische Assets
├── dist/                            # Build Output
├── package.json                     # Dependencies
├── vite.config.ts                   # Vite + PWA Config
├── tsconfig.json                    # TypeScript Config
└── README.md                        # Dokumentation
```

## 🎯 Erste Schritte

### Nach der Installation:

1. **App öffnen** (http://localhost:5173 im Dev-Mode)

2. **Datenbank initialisieren**
   - Gehe zu "Fragen verwalten"
   - Klicke auf "Datenbank initialisieren"
   - 15 Beispiel-Fragen werden geladen

3. **Erstes Quiz starten**
   - Gehe zu "Neues Quiz"
   - Wähle Modus, Schwierigkeit und Fragenanzahl
   - Los geht's!

## 📚 Fragen-Kategorien (aktuell 15 Fragen)

Die App enthält bereits Beispiel-Fragen aus folgenden Bereichen:

1. **Programming Basics** (2 Fragen)
   - Semantic Versioning
   - PHP Coding Standards

2. **General TYPO3 Knowledge** (3 Fragen)
   - Terminologie (TCA, DBAL, CRUD)

3. **Version Control** (1 Frage)
   - Git Basics

4. **TYPO3 Core Architecture** (1 Frage)
   - Flash Messages

5. **Building TYPO3 Extensions** (2 Fragen)
   - Extbase Controller

6. **Templating and Outputs** (6 Fragen)
   - Fluid Basics
   - ViewHelpers
   - ViewHelper Development

## 🔧 Weitere Fragen hinzufügen

Du kannst weitere Fragen in `/src/db/questions.ts` hinzufügen:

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
1. Datenbank zurücksetzen (in "Fragen verwalten")
2. Erneut initialisieren

## 💡 Tipps

### Für die Entwicklung:
- Hot-Reload ist aktiv im Dev-Mode
- TypeScript prüft automatisch Typ-Fehler
- Bootstrap-Klassen sind global verfügbar

### Für die Prüfungsvorbereitung:
- Starte mit **Übungsmodus** um zu lernen
- Nutze die **Erklärungen** intensiv
- Achte auf deine **Statistiken**
- Wechsle zu **Prüfungsmodus** zum Testen
- Die echte Prüfung: 75 Fragen, 90 Minuten, mind. 70%

## 🔐 Datenspeicherung

Alle Daten werden **lokal** im Browser gespeichert (IndexedDB):
- Fragen
- Quiz-Sessions
- Statistiken zu jeder Frage

**Vorteil:** Offline-fähig, keine Server benötigt
**Nachteil:** Bei Browser-Cache-Löschung gehen Daten verloren

## 🎨 Anpassungen

### Farben ändern:
Bearbeite Bootstrap-Variablen oder `/src/App.css`

### Neue Seiten hinzufügen:
1. Neue Komponente in `/src/pages/`
2. Route in `/src/App.tsx` hinzufügen
3. Link in `/src/components/Navigation.tsx`

## 📱 PWA-Features

Die App ist automatisch als PWA konfiguriert:
- **Installierbar** auf Desktop und Mobil
- **Offline-Funktionalität** durch Service Worker
- **App-Icons** und Manifest vorhanden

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
- Falls nötig: Browser-Cache löschen

## 📖 Weiterführende Ressourcen

- [TYPO3 Documentation](https://docs.typo3.org)
- [TCCD Syllabus](https://typo3.com/services/certifications/developer-certification/tccd-syllabus)
- [React Documentation](https://react.dev)
- [Bootstrap Documentation](https://getbootstrap.com)
- [Dexie.js Documentation](https://dexie.org)

## ✨ Nächste Schritte

1. Mehr Fragen aus dem Study Guide hinzufügen
2. Weitere Kategorien implementieren
3. Export/Import-Funktion für Fortschritt
4. Timer für Prüfungsmodus
5. Detaillierte Fehleranalyse nach Quiz

Viel Erfolg bei der Vorbereitung! 🎓
