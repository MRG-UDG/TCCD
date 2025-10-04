# 🎯 Category Mastery System

## Übersicht

Das Category Mastery System bietet eine detaillierte Analyse deines Lernfortschritts in allen TCCD-Kategorien. Es zeigt dir auf einen Blick, wo deine Stärken liegen und in welchen Bereichen du dich noch verbessern kannst.

## Mastery Levels

Das System verwendet ein 5-Sterne-System zur Bewertung deiner Kategorie-Beherrschung:

### ⭐ Level 1: Grundlagen
- **Anforderungen:** 1-20 Fragen beantwortet ODER <50% Erfolgsrate
- **Bedeutung:** Du hast gerade erst mit dieser Kategorie begonnen oder baust die Grundlagen auf

### ⭐⭐ Level 2: In Übung
- **Anforderungen:** 20-50 Fragen UND 50-60% Erfolgsrate
- **Bedeutung:** Du übst aktiv und entwickelst ein erstes Verständnis für die Thematik

### ⭐⭐⭐ Level 3: Sicher
- **Anforderungen:** 50-100 Fragen UND 60-75% Erfolgsrate
- **Bedeutung:** Du fühlst dich sicher in dieser Kategorie und beantwortest die meisten Fragen korrekt

### ⭐⭐⭐⭐ Level 4: Sehr gut
- **Anforderungen:** 100+ Fragen UND 75-85% Erfolgsrate
- **Bedeutung:** Du beherrschst diese Kategorie sehr gut und bist auf fortgeschrittenem Niveau

### ⭐⭐⭐⭐⭐ Level 5: Meisterlich
- **Anforderungen:** 150+ Fragen UND 85%+ Erfolgsrate
- **Bedeutung:** Du beherrschst diese Kategorie meisterlich - Prüfungsniveau erreicht! 🏆

## Trend-Analyse

Das System analysiert automatisch deine Lern-Trends:

- **📈 Improving (Verbesserung):** Deine aktuelle Performance ist mindestens 5% besser als dein Gesamtdurchschnitt
- **➡️ Stable (Stabil):** Deine Performance schwankt um weniger als 5% vom Durchschnitt
- **📉 Declining (Rückgang):** Deine aktuelle Performance ist mindestens 5% schlechter als dein Gesamtdurchschnitt
- **🆕 New (Neu):** Weniger als 10 Fragen beantwortet - zu früh für Trend-Analyse

Die Trend-Berechnung basiert auf den letzten 10 beantworteten Fragen der jeweiligen Kategorie.

## Komponenten

### 1. Mastery Overview
Zeigt eine kompakte Übersicht über:
- Mastery Level Verteilung (wie viele Kategorien in welchem Level)
- Gesamt-Statistiken (Fragen, Erfolgsrate, Meisterlich-Kategorien)
- Trend-Analyse (wie viele Kategorien verbessern sich, sind stabil, oder fallen ab)
- Performance-Highlights (stärkste und schwächste Kategorie)

### 2. Kategorie-Detail-Karten
Jede Kategorie wird in einer eigenen Karte dargestellt mit:
- Aktuelles Mastery Level (Sterne & Badge)
- Trend-Indikator
- Detaillierte Statistiken (Fragen beantwortet, Erfolgsrate, aktuelle Form)
- Fortschrittsbalken zum nächsten Level
- Klare Anzeige was noch fehlt bis zum nächsten Level

## Technische Details

### Dateien
- **`src/db/database.ts`** - Interface `CategoryMastery`
- **`src/utils/categoryMastery.ts`** - Alle Berechnungslogik
- **`src/components/CategoryMasteryCard.tsx`** - Einzelne Kategorie-Karte
- **`src/components/MasteryOverview.tsx`** - Gesamt-Übersicht
- **`src/pages/StatsPage.tsx`** - Integration in Statistik-Seite

### Berechnung
```typescript
// Mastery Level basiert auf zwei Faktoren:
// 1. Anzahl beantworteter Fragen
// 2. Erfolgsrate (% korrekt beantwortet)

// Beide Kriterien müssen erfüllt sein für höhere Levels
```

### Datenquelle
Das System nutzt die vorhandene `QuestionStats`-Tabelle in IndexedDB:
- Jede Frage hat eigene Stats (timesAsked, timesCorrect, lastAsked)
- Mastery wird zur Laufzeit aus den aggregierten Stats berechnet
- Keine zusätzlichen Datenbank-Schreibvorgänge notwendig

## Verwendung

Das Mastery-System wird automatisch auf der **Statistik-Seite** angezeigt, sobald du mindestens ein Quiz abgeschlossen hast. Es aktualisiert sich automatisch mit jedem weiteren Quiz.

### Tipps
1. **Fokussiere auf niedrige Levels:** Beginne mit Kategorien auf Level 1-2, um sie systematisch zu verbessern
2. **Achte auf Trends:** 📉 Declining-Kategorien brauchen deine Aufmerksamkeit
3. **Ziele auf Meisterlich:** Versuche, alle Kategorien auf Level 5 zu bringen
4. **Nutze die Progress-Anzeige:** Sieh genau, was dir noch zum nächsten Level fehlt

## Gamification-Aspekt

Das Mastery-System motiviert durch:
- ✅ **Klare Ziele:** Jedes Level hat definierte Anforderungen
- ✅ **Visuelles Feedback:** Sterne, Badges, Farben
- ✅ **Fortschritts-Tracking:** Zeigt genau, wie weit du bis zum nächsten Level bist
- ✅ **Erfolgserlebnisse:** Meisterlich-Badge bei Level 5
- ✅ **Wettbewerb mit sich selbst:** Vergleiche deine Kategorien untereinander

## Design & Farbkonzept

Das Mastery-System verwendet TYPO3-konforme Farben mit klarer Hierarchie:

- **⭐⭐⭐⭐⭐ Meisterlich:** TYPO3 Orange (#FF8700) - Die wertvollste Farbe für das höchste Ziel!
- **⭐⭐⭐⭐ Sehr gut:** Grün - Du beherrschst es sehr gut
- **⭐⭐⭐ Sicher:** Blau - Solide Kenntnisse
- **⭐⭐ In Übung:** Gelb - Aktiv am Lernen
- **⭐ Grundlagen:** Petrol/Grau - Erste Schritte

Die Farbwahl reflektiert sowohl die TYPO3 Corporate Identity als auch eine klare visuelle Hierarchie vom Einsteiger bis zum Meister.

## Zukünftige Erweiterungen (Optional)

Mögliche Erweiterungen:
- Category-spezifische Achievements ("Security Specialist", "Extension Architect")
- Mastery-basierte Empfehlungen ("Du solltest mehr Security üben")
- Historischer Mastery-Verlauf (wie hat sich dein Level über Zeit entwickelt)
- Mastery-Zertifikate zum Ausdrucken
