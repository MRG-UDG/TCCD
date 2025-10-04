# Sound-Dateien

## 🏆 Fanfare für Trophäen

Sound wird beim Freischalten von Achievement-Trophäen abgespielt.

### Dateiname: `fanfare.mp3`

**Empfohlene Eigenschaften:**
- Format: MP3
- Dauer: 1-2 Sekunden
- Lautstärke: Mittel (wird auf 50% abgespielt)
- Typ: Kurze Fanfare oder "Ta-da!" Sound

**Fallback:** Wenn keine `fanfare.mp3` vorhanden ist, wird automatisch ein synthetischer Sound mit der Web Audio API generiert (C-E-G-C Akkord).

---

## 🎯 Level-Up Sound

Sound wird beim Erreichen eines neuen Levels abgespielt.

### Aktuelle Datei: `applause.wav` ✅

**Eigenschaften:**
- Format: WAV
- Typ: Applaus-Sound
- Wird automatisch beim Level-Up verwendet

### Alternative: `levelup.mp3` (optional)

Falls du einen anderen Sound bevorzugst, kannst du optional auch `levelup.mp3` hinzufügen.

**Empfohlene Eigenschaften:**
- Format: MP3 oder WAV
- Dauer: 1-3 Sekunden
- Lautstärke: Mittel-Hoch (wird auf 60% abgespielt)
- Typ: Aufsteigendes Arpeggio, triumphaler Sound, Applaus oder "Level Up!" Sound

**Fallback-Reihenfolge:**
1. `applause.wav` (Standard, wird bevorzugt)
2. `levelup.mp3` (falls applause.wav fehlt)
3. Synthetischer Sound (falls beide fehlen)

**Fallback:** Wenn keine Sound-Dateien vorhanden sind, wird automatisch ein synthetischer aufsteigender Sound mit der Web Audio API generiert (C4-E4-G4-C5-E5-G5-C6 Arpeggio).

---

## 📚 Kostenlose Sound-Quellen

- **Freesound.org** - https://freesound.org (Creative Commons)
  - Suche nach: "fanfare", "achievement", "level up", "victory", "success"
  
- **Zapsplat** - https://www.zapsplat.com (Free für Non-Commercial)
  - Kategorie: "User Interface" oder "Game Sounds"
  
- **Mixkit** - https://mixkit.co/free-sound-effects/ (Free License)
  - Kategorie: "Game & UI Sounds"

- **Pixabay Sounds** - https://pixabay.com/sound-effects/
  - Suche nach: "level up", "achievement", "fanfare"

---

## 🎨 Sound-Design Tipps

### Für Fanfare (Achievements):
- Kurz und prägnant
- Freudig und positiv
- Nicht zu laut oder aufdringlich
- Klassische "Ta-da!" oder Fanfaren-Melodie

### Für Level-Up:
- Aufsteigend (vermittelt Fortschritt)
- Triumphaler als Achievement-Sound
- Etwas länger als Achievement-Sound (1-2 Sek)
- Klar erkennbar als "wichtiger" als normales Achievement

---

## 🔧 Technische Details

Die Sound-Files werden über die `soundEffects.ts` Utility geladen:

```typescript
// Achievement Sound
playAchievementSound();

// Level-Up Sound
playLevelUpSound();
```

Bei fehlendem Audio-File wird automatisch ein synthetischer Fallback-Sound mit der Web Audio API generiert, sodass die App immer funktioniert auch ohne Audio-Dateien.
