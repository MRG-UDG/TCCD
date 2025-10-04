/**
 * Spielt einen Fanfare-Sound für freigeschaltete Achievements
 */
export function playAchievementSound() {
  console.log('🔊 Versuche Achievement Sound abzuspielen...');
  
  const audio = new Audio('/sounds/fanfare.mp3');
  audio.volume = 0.5;
  
  audio.play()
    .then(() => {
      console.log('✅ fanfare.mp3 erfolgreich abgespielt');
    })
    .catch((error) => {
      console.log('❌ fanfare.mp3 konnte nicht geladen werden:', error);
      console.log('🎵 Verwende synthetischen Fallback-Sound');
      // Fallback: Synthetischer Sound mit Web Audio API
      playFallbackAchievementSound();
    });
}

/**
 * Spielt einen Level-Up Sound (aufsteigendes Arpeggio)
 * Verwendet vorhandene Sound-Dateien in dieser Reihenfolge:
 * 1. applause.wav (falls vorhanden)
 * 2. levelup.mp3 (falls vorhanden)
 * 3. Synthetischer Fallback-Sound
 */
export function playLevelUpSound() {
  console.log('🔊 Versuche Level-Up Sound abzuspielen...');
  
  // Versuche erst applause.wav
  const audio = new Audio('/sounds/applause.wav');
  audio.volume = 0.6;
  
  audio.play()
    .then(() => {
      console.log('✅ applause.wav erfolgreich abgespielt');
    })
    .catch((error) => {
      console.log('❌ applause.wav konnte nicht geladen werden:', error);
      console.log('🔄 Versuche levelup.mp3...');
      
      // Fallback zu levelup.mp3
      const audioFallback = new Audio('/sounds/levelup.mp3');
      audioFallback.volume = 0.6;
      
      audioFallback.play()
        .then(() => {
          console.log('✅ levelup.mp3 erfolgreich abgespielt');
        })
        .catch((error2) => {
          console.log('❌ levelup.mp3 konnte nicht geladen werden:', error2);
          console.log('🎵 Verwende synthetischen Fallback-Sound');
          // Letzter Fallback: Synthetischer aufsteigender Sound
          playFallbackLevelUpSound();
        });
    });
}

/**
 * Fallback Achievement Sound (C-E-G-C Akkord)
 */
function playFallbackAchievementSound() {
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  
  const notes = [
    { freq: 523.25, time: 0, duration: 0.15 },      // C5
    { freq: 659.25, time: 0.15, duration: 0.15 },   // E5
    { freq: 783.99, time: 0.3, duration: 0.15 },    // G5
    { freq: 1046.50, time: 0.45, duration: 0.4 }    // C6
  ];
  
  notes.forEach(note => {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = note.freq;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0, audioContext.currentTime + note.time);
    gainNode.gain.linearRampToValueAtTime(0.3, audioContext.currentTime + note.time + 0.01);
    gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + note.time + note.duration);
    
    oscillator.start(audioContext.currentTime + note.time);
    oscillator.stop(audioContext.currentTime + note.time + note.duration);
  });
}

/**
 * Fallback Level-Up Sound (aufsteigendes C-Dur Arpeggio mit triumphaler Kadenz)
 */
function playFallbackLevelUpSound() {
  const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
  
  // Aufsteigendes Arpeggio: C4-E4-G4-C5-E5-G5-C6
  const notes = [
    { freq: 261.63, time: 0, duration: 0.1 },       // C4
    { freq: 329.63, time: 0.1, duration: 0.1 },     // E4
    { freq: 392.00, time: 0.2, duration: 0.1 },     // G4
    { freq: 523.25, time: 0.3, duration: 0.1 },     // C5
    { freq: 659.25, time: 0.4, duration: 0.1 },     // E5
    { freq: 783.99, time: 0.5, duration: 0.15 },    // G5
    { freq: 1046.50, time: 0.65, duration: 0.5 }    // C6 (länger, triumphaler Abschluss)
  ];
  
  notes.forEach(note => {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = note.freq;
    oscillator.type = 'triangle'; // Weicherer Klang als sine
    
    gainNode.gain.setValueAtTime(0, audioContext.currentTime + note.time);
    gainNode.gain.linearRampToValueAtTime(0.4, audioContext.currentTime + note.time + 0.01);
    gainNode.gain.linearRampToValueAtTime(0, audioContext.currentTime + note.time + note.duration);
    
    oscillator.start(audioContext.currentTime + note.time);
    oscillator.stop(audioContext.currentTime + note.time + note.duration);
  });
}
