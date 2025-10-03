# PWA & Theme Features

## Neue Features in dieser Version

### 1. PWA Bottom Navigation
Die App erkennt automatisch, ob sie im PWA-Modus (installiert) läuft und zeigt dann eine native App-ähnliche Bottom Navigation an.

**Hauptmenü-Punkte (PWA):**
- 🏠 Home
- 🎯 Quiz
- 📊 Statistik
- ⚙️ Einstellungen

**Funktionsweise:**
- Im Browser: Klassische Top-Navigation (Bootstrap Navbar)
- Als installierte PWA: Bottom Navigation mit Icons + Text
- Automatische Erkennung via `useIsPWA()` Hook

### 2. Einstellungen-Seite
Neue dedizierte Seite für App-Einstellungen unter `/settings`

**Inhalte:**
- **Theme-Switcher:** Light / Dark / Auto Mode
- **Lernmaterialien:** Direktlink zum TCCD Study Guide PDF
- **App-Informationen:** Version, Framework, Basis
- **Gefahrenzone:** Datenbank-Reset (Sessions + Stats, nicht Questions)

**Theme-System:**
- Auto-Modus folgt System-Präferenz
- Manuelle Auswahl: Hell oder Dunkel
- Persistierung in localStorage
- Verwendet Bootstrap 5 Dark Mode (`data-bs-theme` Attribut)

### 3. Dark Mode Unterstützung
Vollständige Dark Mode Integration mit:
- Auto-Detection der System-Präferenz
- Konsistente TYPO3 Orange Farben in beiden Modi
- Optimierte Kontraste für Cards, Modals, Footer
- Smooth Transitions zwischen Themes

## Technische Details

### Neue Hooks
1. **`useIsPWA()`**
   - Erkennt ob App als PWA läuft
   - Prüft: `display-mode: standalone`, `navigator.standalone`, Android App

2. **`useTheme()`**
   - Verwaltet Theme-State (light/dark/auto)
   - Setzt `data-bs-theme` Attribut
   - Reagiert auf System-Theme-Änderungen
   - Persistiert Preference in localStorage

### Neue Komponenten
1. **`PWABottomNav.tsx`**
   - Native App Style Bottom Navigation
   - Nur sichtbar im PWA-Modus
   - Active States mit TYPO3 Orange
   - iOS Safe Area Support

2. **`SettingsPage.tsx`**
   - Theme Switcher (ButtonGroup)
   - PDF-Link
   - Database Reset mit Confirmation
   - App Info Display

### Routing-Änderungen
- Neue Route: `/settings` → SettingsPage
- Web-Navigation: Enthält alle Menüpunkte inkl. "Einstellungen"
- PWA-Navigation: Nur 4 Hauptpunkte in Bottom Nav

### CSS-Anpassungen
**`App.css`:**
- Dark Mode CSS Variables
- Theme-spezifische Overrides
- Konsistente TYPO3 Orange in beiden Modi

**`PWABottomNav.css`:**
- Native App Styling
- Backdrop Blur für iOS-Effekt
- Safe Area Insets Support
- Active States mit Indicator-Line

## Migration / Breaking Changes

### Keine Breaking Changes
- Bestehende Funktionalität bleibt erhalten
- Automatische Erkennung von Web vs. PWA
- Theme wird beim ersten Start auf Auto/Dark gesetzt

### QuestionsPage Anpassung
Die "Gefahrenzone" wurde von QuestionsPage nach SettingsPage verschoben.
- ⚠️ Falls direkte Links zu `/questions` mit Reset-Funktion existieren, diese auf `/settings` umleiten

## Testing Checklist

### Browser-Modus
- [ ] Top-Navigation ist sichtbar
- [ ] Alle Menüpunkte funktionieren
- [ ] Settings-Link ist im Menü
- [ ] Keine Bottom Navigation sichtbar

### PWA-Modus
- [ ] Top-Navigation ist versteckt
- [ ] Bottom Navigation ist sichtbar
- [ ] Alle 4 Icons funktionieren
- [ ] Active States werden korrekt angezeigt
- [ ] Content wird nicht von Bottom Nav überdeckt

### Theme-System
- [ ] Auto-Modus folgt System-Theme
- [ ] Manueller Wechsel funktioniert
- [ ] Theme wird nach Reload beibehalten
- [ ] Alle Components unterstützen Dark Mode
- [ ] TYPO3 Orange ist in beiden Modi konsistent

### Settings-Seite
- [ ] Theme-Switcher funktioniert
- [ ] PDF öffnet in neuem Tab
- [ ] Database Reset hat Confirmation Dialog
- [ ] App-Version wird korrekt angezeigt

## Zukünftige Verbesserungen
- [ ] Offline-Modus für Quiz-Daten
- [ ] Push-Benachrichtigungen für Lern-Erinnerungen
- [ ] Erweiterte PWA Features (Share API, etc.)
- [ ] Animationen für Theme-Wechsel
- [ ] Benutzerdefinierte Theme-Farben
