# Changelog

Alle wichtigen Änderungen an diesem Projekt werden in dieser Datei dokumentiert.

Das Format basiert auf [Keep a Changelog](https://keepachangelog.com/de/1.0.0/),
und dieses Projekt folgt [Semantic Versioning](https://semver.org/lang/de/).

---

## [4.5.2] - 2025-10-04

### 🎯 Category Mastery System mit TYPO3-Farbpalette

**🎯 Vollständiges Kategorie-Meisterschafts-System zur Lernfortschritts-Visualisierung**

**Mastery Level System:**
- ⭐ **5-Stufen-System** mit deutschen Bezeichnungen:
  - Level 1 (⭐): Grundlagen - 1-20 Fragen ODER <50% Erfolgsrate
  - Level 2 (⭐⭐): In Übung - 20-50 Fragen UND 50-60% Erfolgsrate
  - Level 3 (⭐⭐⭐): Sicher - 50-100 Fragen UND 60-75% Erfolgsrate
  - Level 4 (⭐⭐⭐⭐): Sehr gut - 100+ Fragen UND 75-85% Erfolgsrate
  - Level 5 (⭐⭐⭐⭐⭐): Meisterlich - 150+ Fragen UND 85%+ Erfolgsrate 🏆
- 🎯 **Beide Kriterien erforderlich**: Anzahl Fragen UND Erfolgsrate müssen erfüllt sein
- 📊 **Pro Kategorie**: Jede der 8 TCCD-Kategorien hat eigenes Mastery Level
- 🏼 **Automatische Berechnung**: Basiert auf vorhandenen QuestionStats (timesAsked, timesCorrect)

**TYPO3-konforme Farbpalette:**
- 🎨 **5 unterschiedliche Farben** für klare visuelle Hierarchie:
  - ⭐⭐⭐⭐⭐ Meisterlich: **TYPO3 Orange** (#FF8700) - Die wertvollste Farbe!
  - ⭐⭐⭐⭐ Sehr gut: **Grün** (success) - Sehr gute Leistung
  - ⭐⭐⭐ Sicher: **Blau** (info) - Solide Kenntnisse
  - ⭐⭐ In Übung: **Gelb** (warning) - Aktiv am Lernen
  - ⭐ Grundlagen: **Petrol/Grau** (secondary) - Erste Schritte
- 🍾️ **Nur EIN Blauton**: Statt vorher zwei verschiedene Blautöne
- 🔶 **Custom Orange-Badge**: `.bg-orange` für höchstes Level implementiert
- 🌙 **Dark Mode Support**: Alle Farben in beiden Themes gut sichtbar

**Trend-Analyse:**
- 📈 **4 Trend-Typen** basierend auf letzten 10 Fragen vs. Gesamtperformance:
  - 📈 **improving**: Recent Performance +5% besser als Gesamt
  - ➡️ **stable**: Differenz <5%
  - 📉 **declining**: Recent Performance -5% schlechter als Gesamt
  - 🆕 **new**: <10 Fragen beantwortet (zu früh für Trend)
- 👁️ **Visuelle Indikatoren**: Farbige Badges mit Emojis
- 📝 **Beschreibungen**: "Verbesserung erkennbar", "Performance gesunken", etc.

**Mastery Overview Component:**
- 📄 **4 Info-Cards** in responsivem Grid (2x2):
  1. **Mastery Level Verteilung**: Wie viele Kategorien in welchem Level
  2. **Gesamt-Statistiken**: Fragen, Erfolgsrate, Meisterlich-Kategorien
  3. **Trend-Analyse**: Anzahl improving/stable/declining Kategorien
  4. **Performance-Highlights**: Stärkste und schwächste Kategorie
- 🎯 **Level-Übersicht**: Alle 5 Levels mit Icon, Label und Anzahl
- 💡 **Best/Worst**: Zeigt erfolgreichste und herausforderndste Kategorie

**Category Mastery Cards:**
- 🏆 **Einzelkarten pro Kategorie** mit umfassenden Informationen:
  - Kategorie-Name mit Sterne-Darstellung (⭐⭐⭐)
  - Mastery Level Badge (farbcodiert)
  - Trend-Badge rechts oben
  - Statistiken: Fragen beantwortet, Erfolgsrate, Aktuelle Form
  - Fortschrittsbalken zum nächsten Level
  - Klare Angabe was noch fehlt (Fragen & Erfolgsrate)
- 🏼 **"MEISTERLICH ERREICHT" Badge**: Grün bei Level 5 🏆
- 👁️ **"Aktuelle Form"**: Zeigt Recent Performance mit Farbe (besser/schlechter)
- 🎨 **Farbiger Rahmen**: Border-Color entspricht Mastery Level
- 📈 **Progress-Details**: "Noch X Fragen" und "+Y% Erfolgsrate"

**Integration in StatsPage:**
- 📊 **Neue Sektion** "Kategorie-Meisterschaft" nach Streak-Counter
- 🎯 **Zwei Bereiche**:
  1. Mastery Overview (Kompakte Zusammenfassung)
  2. Kategorie-Details (Einzelne Cards im Grid)
- 📱 **Responsive Grid**: 1 Spalte (Mobile) / 2 (Tablet) / 3 (Desktop)
- 🔄 **Sortierung**: Nach Mastery Level (höchste zuerst), dann nach Erfolgsrate
- 📊 **Nur bei abgeschlossenen Sessions**: Erscheint wenn min. 1 Quiz absolviert

**Technische Details:**
- 🏛️ **Neue Dateien**:
  - `utils/categoryMastery.ts` - Komplette Berechnungslogik (14 Funktionen)
  - `components/CategoryMasteryCard.tsx` - Einzelkarte-Komponente
  - `components/MasteryOverview.tsx` - Übersichts-Komponente
  - `docs/MASTERY_SYSTEM.md` - Vollständige Dokumentation
- 📦 **Interface `CategoryMastery`**: In database.ts hinzugefügt
  - category, masteryLevel, questionsAnswered, successRate
  - trend, recentPerformance, lastAsked
- 🛠️ **Utility-Funktionen**:
  - `calculateMasteryLevel()` - Level-Berechnung
  - `calculateAllCategoryMastery()` - Für alle Kategorien
  - `calculateTrend()` - Trend-Analyse
  - `getNextLevelProgress()` - Fortschritt zum nächsten Level
  - `getMasteryLabel/Stars/Color()` - Helper für UI
- 🔍 **Datenquelle**: Nutzt bestehende QuestionStats-Tabelle
  - Keine zusätzlichen Datenbank-Schreibvorgänge
  - Aggregierte Berechnung zur Laufzeit
  - Effiziente Queries mit bulkGet

**CSS-Erweiterungen:**
- 🎨 **Custom Badge-Varianten**:
  - `.badge.bg-orange` für TYPO3 Orange
  - `.border-orange` für Card-Borders
  - `.text-orange` für Text
- 🌙 **Dark Mode Optimiert**:
  - Orange in beiden Themes gut sichtbar
  - Konsistente Border-Farben
  - Weiße Schrift auf allen farbigen Badges
- 🎯 **Border-Farben** für alle Levels definiert

**UX-Verbesserungen:**
- 🎯 **Klare Ziele**: Jedes Level hat definierte Anforderungen
- 📈 **Motivierend**: Zeigt genau was noch zum nächsten Level fehlt
- 👁️ **Visuell ansprechend**: Farbcodierung + Sterne + Icons
- 📊 **Informativ**: 3 Ebenen (Overview, Cards, Fortschritt)
- 📉 **Trend-Awareness**: Erkennt Verbesserung/Verschlechterung
- 🏼 **Erfolgserlebnisse**: "MEISTERLICH ERREICHT" Badge bei Level 5
- 🎯 **Wettbewerb mit sich selbst**: Kategorien untereinander vergleichen

**Design-Prinzipien:**
- 🎨 **TYPO3 Corporate Identity**: Orange als höchste Auszeichnung
- 🌍 **Klare Hierarchie**: Von neutral (grau) über aktiv (gelb/blau/grün) zum Ziel (orange)
- 📈 **Progressiv**: Jedes Level baut auf dem vorherigen auf
- 👁️ **Scannable**: Wichtige Infos auf einen Blick erfassbar
- 📱 **Mobile-First**: Alle Komponenten voll responsive

**Dokumentation:**
- 📖 **Umfassendes Docs**: `MASTERY_SYSTEM.md` mit:
  - Übersicht aller Level und Anforderungen
  - Trend-Analyse erklärt
  - Komponenten-Beschreibungen
  - Technische Details
  - Verwendungs-Tipps
  - Design & Farbkonzept
  - Zukünftige Erweiterungen
- 💡 **Code-Kommentare**: Alle Funktionen ausführlich dokumentiert

**Performance:**
- ⚡ **Effiziente Berechnung**: Nutzt vorhandene Stats ohne neue DB-Writes
- ⚡ **Optimierte Queries**: bulkGet für multiple Questions
- ⚡ **Cached Results**: Berechnung einmal pro StatsPage-Load
- ⚡ **Smart Sorting**: Client-side mit JavaScript sort()

**Breaking Changes:**
- ⚠️ `CategoryMastery` Interface in database.ts hinzugefügt
- ⚠️ Neue CSS-Klassen (`.bg-orange`, `.border-orange`)
- ⚠️ StatsPage Layout erweitert (neue Sektionen)

**Bug Fixes:**
- 🐛 Ungenutzter `QuizSession` Import in categoryMastery.ts entfernt
- 🐛 TypeScript Build-Error behoben

**Zukünftige Erweiterungen (Optional):**
- Category-spezifische Achievements ("Security Specialist", "Extension Architect")
- Mastery-basierte Empfehlungen ("Du solltest mehr Security üben")
- Historischer Mastery-Verlauf (Entwicklung über Zeit)
- Mastery-Zertifikate zum Ausdrucken

---

## [4.4.11] - 2025-10-04

### 💪 Challenge Mode System & PWA Navigation optimiert

**💪 Vollständiges Challenge-System mit zeitlich begrenzten Herausforderungen**

**Challenge Mode Implementation:**
- 🎯 **Tägliche Challenges**: Wechseln jeden Tag um Mitternacht
  - 10+ verschiedene Challenge-Typen zur Auswahl
  - Zufällige Auswahl aus Template-Pool
  - Bonus-XP: 100-150 XP pro Challenge
- 🏆 **Wöchentliche Challenges**: Wechseln jeden Montag
  - Höhere Schwierigkeit & bessere Belohnungen
  - 5 verschiedene Challenge-Typen
  - Bonus-XP: 500-800 XP pro Challenge
- 🎯 **Challenge-Typen**:
  - **Speed-Run**: Zeitlimit + Genauigkeits-Anforderung (z.B. 10 Fragen in 3 Min, 80%+)
  - **Perfect**: Alle Fragen müssen korrekt sein (z.B. 20 Fragen, 100%)
  - **Mixed-Master**: Gemischte Fragen mit hoher Genauigkeit (z.B. 30 Fragen, 90%+)
  - **Category-Conqueror**: Mehrere Kategorien abdecken (z.B. 80 Fragen aus allen, 80%+)
  - **Accuracy**: Sehr hohe Genauigkeit erforderlich (z.B. 25 Fragen, 95%+)
  - **Endurance**: Lange Quiz-Sessions (z.B. 100 Fragen, 75%+)
- 🏆 **Belohnungen**:
  - Bonus-XP (100-800 je nach Challenge)
  - Spezielle Titel ("Speed Demon", "Code Perfectionist", "Category Master")
- 📊 **Challenge-Cards**: Vollständige Darstellung mit:
  - Icon, Name, Beschreibung, Challenge-Typ Badge
  - Anforderungen (Fragen, Zeit, Genauigkeit, Kategorie)
  - Fortschrittsbalken (50% Fragen + 50% Genauigkeit)
  - Zeit bis Ablauf / Abgeschlossen-Status
  - CheatMode-Button (wenn aktiviert)
- 🔔 **Challenge-Completion**: Integration in GamificationModal
  - Celebration mit Konfetti & Trophy-Animation
  - XP-Belohnung + optionaler Titel angezeigt
  - Sequentielle Anzeige mit Achievements & Level-Ups
  - Orange TYPO3-Branding
- 💪 **Challenges-Seite** (`/challenges`):
  - Aktive Challenges (Täglich + Wöchentlich)
  - Abgeschlossene Challenges (letzte 10)
  - Statistik-Übersicht (Abgeschlossen, Tägliche, Wöchentliche, XP verdient)
  - Direkter Challenge-Start mit Buttons
- 🏠 **HomePage Integration**: Aktive Challenges in eigenem Card-Bereich
  - Verwendet ChallengeCard-Komponente
  - "Alle anzeigen" Link zur Challenge-Seite
- ⏱️ **Automatisches Cleanup**: Löscht Challenges älter als 30 Tage

**Challenge-Start-Flow:**
- 🚀 **Direkter Quiz-Start**: "Challenge starten" → Quiz läuft sofort
  - Keine zusätzliche Konfigurations-Seite mehr
  - Quiz mit exakten Challenge-Parametern vorkonfiguriert
  - Kategorie-Filter: Nur Fragen aus erlaubten Kategorien
  - challengeId wird in QuizSession gespeichert
- 🎮 **CheatMode-Support**: Separater Button für schnelles Testing
  - "Challenge starten" (normaler Modus)
  - "🎮 CheatMode starten" (nur wenn CHEAT_MODE_ENABLED)
  - Funktioniert auf ChallengesPage UND HomePage

**Challenge-Überprüfung:**
- ✅ **Automatische Validierung** nach Quiz-Abschluss:
  1. Anzahl der Fragen erfüllt?
  2. Kategorien korrekt? (wenn spezifiziert)
  3. Zeit-Limit eingehalten? (wenn spezifiziert)
  4. Genauigkeit erreicht? (minAccuracy oder perfectRequired)
- 🔍 **Debug-Logging**: Detaillierte Console-Ausgabe
  - "💪 Challenge Check: [Name]"
  - Zeigt Requirements vs. Session-Daten
  - Klar markierte Erfolge/Fehler (✓/❌)
  - Genauigkeits-Prozente und Vergleichswerte
- 📈 **Fortschritts-Berechnung**:
  - 50% = Alle Fragen beantwortet
  - +50% = Genauigkeit erfüllt
  - Realistischer Progress (nicht sofort 100%)

**PWA Navigation Redesign:**
- 📊 **Expandierbares Menü**: Gamification-Bereiche vereint
  - **Vorher**: 5 Icons (Quiz, Statistik, Trophäen, Challenges, Level, Settings)
  - **Jetzt**: 3 Icons (Quiz, Stats, Settings)
  - Stats-Icon öffnet Popup nach oben mit 4 Unterpunkten
- 🎨 **Menu-Popup Design**:
  - Weißer Background (Light) / #2c3e50 (Dark)
  - Border-Radius 16px mit Box-Shadow
  - Arrow-Indicator zeigt nach unten zum Icon
  - Slide-up Animation mit Cubic-Bezier
  - Gestaffelte Item-Animations (0.05s Delay)
- 👁️ **Visuelles Feedback**:
  - **Sub-Indicator Badge**: Kleines Icon zeigt aktiven Bereich
    - Orange Badge rechts oben am Haupt-Icon
    - Zeigt Icon des aktiven Unterbereichs (z.B. 💪 bei Challenges)
    - 2px weißer Rand, Box-Shadow
  - **Label Änderung**: Zeigt aktiven Bereich ("Challenges" statt "Stats")
  - **Active State**: Orange Hintergrund im Popup-Menü
  - **Hover**: Orange-transparente Hintergrundfarbe (10% Opacity)
- 💭 **Auto-Close**: Menü schließt bei Klick außerhalb
  - Click-Outside Detection via useEffect + useRef
  - Schließt sich auch bei Navigation
- 📱 **Responsive**: Mobile-optimiert mit kleinerem Font bei <380px

**UI/UX-Verbesserungen:**
- 📍 **Sticky Navigation**: Bleibt beim Scrollen oben sichtbar (nur außerhalb PWA)
  - `sticky="top"` Prop
  - Box-Shadow für bessere Sichtbarkeit
  - zIndex: 1020
- 📄 **Footer am Viewport-Ende**: Flexbox-Layout für konsistente Positionierung
  - Haupt-Container: `d-flex flex-column min-vh-100`
  - Content: `flex-grow-1` füllt verfügbaren Raum
  - Footer klebt am unteren Ende (nicht sticky!)
- 🏆 **Achievement Badges optimiert**:
  - Category Badge in obere linke Ecke verschoben
  - Teil des Card-Rahmens (absolute positioning)
  - Graue Farbe bei gesperrten Trophäen (#dee2e6)
  - Kategorie-Farbe nur bei freigeschalteten
  - minHeight für einheitliche Card-Höhen
  - Deutsche Labels: "Streak", "Menge", "Qualität", etc.
- 📝 **Release Notes erweitert**: Zeigt alle Änderungen zwischen Versionen
  - Vorher: Nur letzte Version
  - Jetzt: Alle Versionen zwischen Browser & Server
  - Aufsteigende Reihenfolge (älteste zuerst)
  - Scrollbar bei vielen Updates (maxHeight: 60vh)
  - Version-Badge + Datum pro Note
  - Versions-Sprung im Titel (z.B. "4.2.0 → 4.4.11")

**Technische Details:**
- 🏛️ **Neue Komponenten**:
  - `ChallengeCard.tsx` - Challenge-Darstellung mit Progress & Buttons
  - `PWAExpandableMenu.tsx` + CSS - Expandierbares Navigation-Menü
  - `ChallengesPage.tsx` - Übersichtsseite für Challenges
- 🛠️ **Neue Utils**:
  - `challenges.ts` - Challenge-Templates (Daily/Weekly)
  - `challengeLogic.ts` - Challenge-Generierung & -Überprüfung
  - `compareVersions()` in releaseNotes.ts - Semantic Versioning Compare
  - `getReleaseNotesBetween()` - Release Notes zwischen Versionen
- 💾 **Datenbank Version 4**: Challenges-Tabelle hinzugefügt
  - Challenge Interface mit Requirements & Rewards
  - Automatische Migration von v3 → v4
  - Index: id, type, startDate, endDate, completed
- 🔧 **QuizConfig erweitert**:
  - `categories?: string[]` - Kategorie-Filter
  - `challengeId?: string` - Challenge-Tracking
  - QuizSession speichert challengeId
- 🎯 **selectQuestions() erweitert**: Unterstützt Kategorie-Filter

**Bug Fixes:**
- 🐛 **Challenge-Routing**: `/new-quiz` → `/quiz/new` korrigiert
- 🐛 **AnimatedProgressBar Props**: `percentage` statt `value/max/color`
- 🐛 **GamificationModal Type Guards**: Prüft `item.category` vor Zugriff
- 🐛 **Ungenutzte Imports entfernt**: CHEAT_MODE_ENABLED, Badge, ReleaseNote
- 🐛 **CSS Newlines**: PWAExpandableMenu.css mit echten Zeileumbrüchen
- 🐛 **Kategorie-Namen korrigiert**:
  - "TypoScript" → "Templating and Outputs (Fluid)"
  - "Extension Architecture" → "Extension Software Architecture"

**Performance:**
- ⚡ Effiziente Challenge-Überprüfung mit früher Rückkehr
- ⚡ Progress-Berechnung berücksichtigt Zeit & Genauigkeit
- ⚡ Optimierte Popup-Animationen (CSS transform statt left/top)
- ⚡ Release Notes werden nur beim App-Start berechnet

**Breaking Changes:**
- ⚠️ Datenbank-Version 4 (automatische Migration)
- ⚠️ PWA Bottom-Nav: 3 statt 5 Icons
- ⚠️ ChallengeCard benötigt `onStart` mit optionalem `cheatMode` Parameter
- ⚠️ QuizConfig Interface erweitert (categories, challengeId)

**UX-Verbesserungen:**
- 🎯 Challenge-Start ohne Umwege (direkt ins Quiz)
- 📱 Übersichtlichere PWA-Navigation (weniger Überladung)
- 👁️ Klares visuelles Feedback bei Unterbereich-Navigation
- 📖 Vollständige Release-Historie beim App-Update
- 📄 Footer immer sichtbar (auch bei wenig Content)
- 📍 Sticky Navigation für bessere Orientierung

---

## [4.3.4] - 2025-10-04

### 🎯 Level-System & XP-Progression

**🎯 Vollständiges Leveling-System mit Experience Points & Icon-Design**

**Level-System Implementation:**
- 🎯 **8 Erfahrungsstufen** mit TYPO3-inspirierten Titeln:
    - Level 1: Junior Developer (0 XP)
    - Level 2: Developer (100 XP)
    - Level 3: Senior Developer (300 XP)
    - Level 4: Team Lead (600 XP)
    - Level 5: TYPO3 Specialist (1000 XP)
    - Level 6: Solution Architect (1500 XP)
    - Level 7: TYPO3 Expert (2500 XP)
    - Level 8: CMS Master (4000 XP)
- ⭐ **XP-Vergabe-System**:
    - +10 XP pro korrekt beantworteter Frage
    - +20 XP für schwere Fragen korrekt
    - +50 XP Bonus für bestandenes Quiz (≥70%)
    - +100 XP Bonus für perfektes Quiz (100%)
    - -5 XP Malus für falsche Antworten (motiviert sorgfältiges Lernen)
- 📈 **Automatische Level-Berechnung**: XP werden nach jedem Quiz vergeben
- 📊 **Progress-Tracking**: XP-Balken zeigt Fortschritt zum nächsten Level
- 🎯 **Level-Seite** (`/level`):
    - Aktueller Level-Status mit Icon und Fortschrittsbalken
    - XP-Vergabe-Regeln erklärt
    - Alle 8 Level im Überblick mit Checkmarks für erreichte
    - Detaillierte XP-Anforderungen pro Level

**Level-Icon-System:**
- 🎨 **Passende Icons pro Level**:
    - 🌱 Level 1: Sprössling (Wachstum, Beginn)
    - 💻 Level 2: Computer (Standard-Entwicklung)
    - 🏅 Level 3: Medaille (Erfahrung/Erfolg)
    - 👥 Level 4: Gruppe (Führung/Moderation)
    - ⚙️ Level 5: Zahnrad (TYPO3 Specialist)
    - 🏛️ Level 6: Gebäude (Solution Architect)
    - ⭐ Level 7: Stern (TYPO3 Expert)
    - 👑 Level 8: Krone (CMS Master)
- 🎨 **Farbkodierung**: Jedes Level hat eigene Farbe und Hintergrund
- 💡 **Integration**:
    - LevelDisplay (compact): Icon statt Zahl auf HomePage
    - LevelPage: Große Icons bei allen Level-Karten
    - GamificationModal: Level-Icon bei Level-Up Celebration
- ✅ **Lesbarkeit**: Kreisförmiger Badge mit passendem Background (Light & Dark Mode)

**Vereinheitlichtes Benachrichtigungssystem:**
- 🎉 **GamificationModal**: Ersetzt AchievementModal + XPGainToast
    - Kombiniert Achievements und Level-Ups in einem Modal
    - Sequentielle Darstellung (nacheinander durchklicken)
    - Verhindert Sound-Überlagerungen durch sequentielle Wiedergabe
    - Einheitliches Design für beide Notification-Typen
- 🎯 **NotificationItem-System**:
    - `type: 'achievement' | 'levelup'`
    - Alle Benachrichtigungen in einem Array
    - Progress-Dots zeigen Position in der Sequenz
- 🎆 **Level-Up Celebration**:
    - Großes Icon (6rem) mit Konfetti-Animation
    - Kategorie-spezifische Farben für Level
    - "Level X erreicht!" mit Titel-Anzeige
    - Level Badge statt Kategorie-Badge
- ❌ **Kein Auto-Hide**: Muss manuell geschlossen werden
    - Verhindert versehentliches Übersehen von Benachrichtigungen
    - Klarer "Weiter" / "Schließen" Button

**Sound-System verbessert:**
- 🔊 **Level-Up Sound**: `applause.wav` als Hauptsound
    - Fallback zu `levelup.mp3`
    - Synthetischer Fallback (aufsteigendes C-Dur Arpeggio)
    - Lautstärke: 60%
- 🎺 **Achievement Sound**: `fanfare.mp3`
    - Synthetischer Fallback (C-E-G-C Akkord)
    - Lautstärke: 50%
- 🔊 **WAV-Format Support**: applause.wav wird korrekt abgespielt
- 🔍 **Debugging**: Ausführliches Console-Logging
    - "🔊 Versuche Level-Up Sound abzuspielen..."
    - "✅ applause.wav erfolgreich abgespielt"
    - "❌ applause.wav konnte nicht geladen werden: [Error]"
- 🔄 **Sequentielle Wiedergabe**: Sounds spielen nacheinander
    - Kein Überlappen mehr möglich
    - Ein Sound pro Benachrichtigung
    - Nahtloser Übergang zwischen Notifications

**PWA Navigation erweitert:**
- 📱 **5 Menüpunkte** in Bottom Navigation:
    1. 🎯 Quiz - Neues Quiz starten
    2. 📊 Statistik - Statistiken ansehen
    3. 🏆 Trophäen - Achievements
    4. 🎯 Level - Level-Übersicht ← **NEU**
    5. ⚙️ Einstellungen - App-Einstellungen
- 💡 **Konsistentes Design**: Alle Items gleichmäßig verteilt
- 📱 **iOS Safe Area**: Unterstützung für iPhone-Notch
- 🎨 **Active States**: Orange Indicator-Line bei aktivem Tab

**Technische Details:**
- 🏛️ **Neue Dateien**:
    - `utils/levelingSystem.ts` - Komplette Level-Logik (calculateXPGain, addXP, getLevelProgress)
    - `utils/levelIcons.ts` - Icon-Definitionen für alle 8 Level
    - `components/LevelDisplay.tsx` - Level-Anzeige (compact/full Varianten)
    - `components/GamificationModal.tsx` - Vereinheitlichtes Notification-Modal
    - `pages/LevelPage.tsx` - Detaillierte Level-Übersicht
    - `utils/soundEffects.ts` - Zentrales Sound-System
- 💾 **Datenbank**: Nutzt bestehende `UserProgress` (totalXP, level)
- ⚙️ **Interface-Erweiterungen**:
    - `XPBreakdown` - Detaillierte XP-Aufschlüsselung
    - `NotificationItem` - Unified notification type
    - `LevelIconData` - Icon + Farben pro Level
- 🗑️ **Entfernte Komponenten**:
    - `XPGainToast.tsx` - Durch GamificationModal ersetzt
    - `AchievementModal.tsx` - Durch GamificationModal ersetzt

**UI/UX-Verbesserungen:**
- ✅ **Bessere Lesbarkeit**: Level-Icon statt Zahl im Light Mode
- 💡 **Visuelle Hierarchie**: Große Icons zeigen Bedeutung
- 🎨 **Konsistente Farben**: Jedes Level hat eigene Brand-Farbe
- 👁️ **Klare Fortschrittsanzeige**: XP-Balken mit Prozentangabe
- 📱 **Mobile-optimiert**: Alle neuen Komponenten responsive
- 🎆 **Motivierend**: Große Celebration bei Level-Up
- 🎯 **Zentraler Zugriff**: Level in Navigation und auf HomePage

**Bug Fixes:**
- 🐛 **TypeScript**: Ungenutzter `unlockedAchievements` State entfernt
- 🐛 **Toast Auto-Hide**: Level-Up Toast verschwindet nicht mehr automatisch
- 🐛 **Kontrast**: Level-Badge in Light Mode jetzt gut lesbar
- 🐛 **Sound-Loading**: Klare Fehlerbehandlung mit Console-Logging
- 🐛 **Modal-Reihenfolge**: Level-Ups erscheinen nach Achievements

**Breaking Changes:**
- ⚠️ `XPGainToast.tsx` wird nicht mehr verwendet
- ⚠️ `AchievementModal.tsx` durch `GamificationModal.tsx` ersetzt
- ⚠️ Neue Route `/level` für Level-Übersicht
- ⚠️ PWA Bottom-Nav: 5 statt 4 Menüpunkte
- ⚠️ `NotificationItem` Interface für unified notifications

**Performance:**
- ⚡ Effiziente XP-Berechnung nach Quiz
- ⚡ Optimierte Icon-Rendering durch cached LevelIconData
- ⚡ Reduzierte Re-Renders durch useEffect-Optimierung
- ⚡ Schnellere Sound-Wiedergabe durch Fallback-Kette

---

## [4.2.9] - 2025-10-04

### 🔥 Streak-System & Lernfortschritt-Visualisierung

**🔥 Motivation durch tägliche Lern-Serien & Aktivitäts-Tracking**

**Streak Counter System:**
- 🔥 **Zwei Anzeigevarianten**:
    - **Compact**: Kompakte Ansicht auf HomePage unter dem Header
    - **Full**: Detaillierte Card-Ansicht in Statistiken
- 📊 **Funktionen**:
    - Aktueller Streak & Rekord-Anzeige
    - Emoji-Visualisierung (Flammen 🔥 basierend auf Streak-Länge)
    - Farbcodierte Badges (Warning/Primary/Success/Danger)
    - Motivations-Texte & Ermutigung
    - Warnung bei Streak-Gefahr ("Nicht verlieren!")
- 📍 **Tooltip**: Zeigt Details beim Hover (Aktuell, Rekord, Status)
- 🏆 **Achievement-Integration**: Streak-Trophies 3, 7, 14, 30, 100 Tage

**GitHub-Style Aktivitäts-Heatmap:**
- 📅 **Visualisierung**: Letzte 12 Wochen Lernaktivität
    - 7x12 Grid (Wochentage x Wochen)
    - Monatslabels (absolute Positionierung, kein Layout-Einfluss)
    - Wochentags-Labels (Mo, Mi, Fr, So)
- 🎨 **5 Intensitäts-Level**:
    - Level 0: Keine Aktivität (Grau)
    - Level 1-4: 1-5+ Quiz (TYPO3-Orange mit steigender Deckkraft)
    - Light Mode: `#ff8700` mit 30-100% Opacity
    - Dark Mode: `#ff9933` (heller) mit 40-100% Opacity
- 💬 **Tooltips**: Datum + Anzahl absolvierter Quiz
- 📏 **Legende**: "Weniger - Mehr" mit 5 Beispiel-Zellen
- 📱 **Mobile-optimiert**: Horizontales Scrollen bei Bedarf

**Zeit-Tracking Erweiterungen:**
- ⏱️ **Neue "Dauer"-Spalte** in Quiz-Sessions Tabelle:
    - Gesamtzeit im Format "MM:SS Min" (z.B. "5:32 Min")
    - Durchschnitt pro Frage ("Ø 40s/Frage")
- 📉 **Vergleichsindikator**:
    - ↑ Roter Pfeil: Langsamer als Gesamtdurchschnitt
    - ↓ Grüner Pfeil: Schneller als Gesamtdurchschnitt
    - Tooltip zeigt exakten Durchschnittswert
- 📊 **Globaler Durchschnitt**: Berechnet aus allen abgeschlossenen Sessions
- 📄 **TimeTrendChart**: Einheit "Sek/Frage" in Header & Legende ergänzt

**Dark Mode Perfektion:**
- 🎨 **Kontrast-Verbesserungen** in allen Komponenten:
    - **StreakCounter**: `bg-body-secondary` statt `bg-light`, `opacity: 0.7` statt `text-muted`
    - **StreakHeatmap**: Labels mit `text-body` + `opacity: 0.6`, helleres Orange im Dark Mode
    - **HomePage**: Achievement-Cards mit `bg-body-secondary` & optimierter Opacity
    - **Trophäen-Seite**: Filter als Buttons statt Nav Pills (klare Farben)
    - **Pagination**: Weiße Schrift (Light) / Schwarze Schrift (Dark) auf Orange
- 🖘️ **Einheitliche Opacity-Werte**: `0.6-0.7` statt Bootstrap `text-muted` Klasse
- ✅ **Theme-spezifisches CSS**: `[data-bs-theme="light/dark"]` Selektoren

**Layout-Optimierungen:**
- 📏 **HomePage 50/50 Layout**:
    - Heatmap: 50% Breite (statt 66%)
    - Stats-Grid: 50% Breite als 2x2 Flexbox (statt Bootstrap Grid)
    - Beide Bereiche exakt gleich hoch mit `h-100` + `flex-fill`
- 🎲 **Achievement-Cards auf HomePage**:
    - Nutzt `AchievementBadge` Komponente (wie auf Trophäen-Seite)
    - Zeigt Icon, Name, Beschreibung, Kategorie-Badge, Datum
    - Farbiger Rahmen je nach Kategorie
    - Grid: 1 Spalte (Mobile) / 2 Spalten (Tablet) / 3 Spalten (Desktop)
- 🔘 **Trophäen-Filter**: Button-Chips statt Nav Pills für bessere Lesbarkeit
    - Aktiv: `btn-primary` (Orange)
    - Inaktiv: `btn-outline-secondary`
    - Flexbox mit `gap-2` für konsistente Abstände

**Technische Details:**
- 🏛️ **Neue Komponenten**:
    - `StreakCounter.tsx`: Zwei Varianten (compact/full)
    - `StreakHeatmap.tsx`: GitHub-Style Heatmap mit Monatslabels
- 🛠️ **Utility-Funktionen**:
    - `getMonthLabelForWeek()`: Intelligente Monatslabel-Logik
    - Globaler Durchschnitt-Berechnung in StatsPage
- 🎨 **CSS-Optimierungen**:
    - Custom Pagination Styles für beide Themes
    - Heatmap-Farben theme-spezifisch
    - Absolute Positionierung für Monatslabels
- 📊 **Datenbank**: Nutzt bestehende `UserProgress` (currentStreak, longestStreak)

**Bug Fixes:**
- 🐛 **TypeScript**: Ungenutzte Imports entfernt (`Nav`, `lastActivity`)
- 🐛 **Heatmap Monatslabels**: Fehlerhafte Logik durch intelligente Prüfung ersetzt
- 🐛 **Heatmap Abstand**: Labels mit absoluter Positionierung (kein Layout-Einfluss)
- 🐛 **Pagination Lesbarkeit**: Kontrast in beiden Modi optimiert
- 🐛 **Stats Flexbox**: Pure Flexbox statt Bootstrap Grid für exakte Höhen

**UX-Verbesserungen:**
- 🚀 **Motivations-System**: Tägliche Erinnerung durch Streak-Counter
- 📈 **Visuelle Fortschritte**: Heatmap zeigt Lernkonsistenz auf einen Blick
- ⏱️ **Geschwindigkeits-Tracking**: Vergleich mit eigenem Durchschnitt
- 🎨 **Professionelles Design**: Konsistente Farben & Kontraste in beiden Themes
- 📱 **Mobile-First**: Alle neuen Features responsive optimiert

---

## [4.1.0] - 2025-10-04

### 🏆 Gamification & Trophäen-System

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

## [3.10.1] - 2025-10-04

### Zeit-Tracking & Prüfungs-Tempo-Analyse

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

### [3.9.0] - 2025-10-04

### TYPO3 Brand Guidelines & Erweiterte Fragenverwaltung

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

## [3.3.0] - 2025-10-03

### PWA Native UI & Erweiterte Quiz-Verwaltung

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

## [3.0.0] - 02.10.2025-10-02

### UI/UX-Verbesserungen, PDF-Integration & Quiz-Fortsetzen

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

## [2.1.0] - 2025-10-01

### Vollständiger Fragen-Import mit PDF-Referenzen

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

## [1.1.1] - 2025-10-01

### Erste MVP-Version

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