#!/usr/bin/env node

import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import * as readline from 'readline';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Hilfsfunktion für interaktive Eingabe
function question(query) {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  return new Promise(resolve => {
    rl.question(query, (answer) => {
      rl.close();
      resolve(answer);
    });
  });
}

// Lese package.json
const packagePath = join(__dirname, '..', 'package.json');
const packageJson = JSON.parse(readFileSync(packagePath, 'utf8'));

const currentVersion = packageJson.version;
let newVersion;

// Parse Command-Line Arguments
const args = process.argv.slice(2);
const interactiveMode = args.includes('--interactive') || args.includes('-i');
let bumpType = args.find(arg => !arg.startsWith('-')); // 'major', 'minor', 'patch', or specific version like '2.1.0'
let releaseMessage = '';

// Interaktiver Modus
if (interactiveMode) {
  console.log('\n📦 Interaktiver Version-Bump\n');
  console.log(`Aktuelle Version: ${currentVersion}\n`);
  
  const bumpAnswer = await question('Bump-Type [patch/minor/major/VERSION/n] (default: patch, n=überspringen): ');
  const trimmedAnswer = bumpAnswer.trim().toLowerCase();
  
  if (trimmedAnswer === 'n') {
    console.log('\n⏭️  Version-Bump übersprungen\n');
    process.exit(0);
  }
  
  bumpType = trimmedAnswer || 'patch';
  
  console.log('');
  const messageAnswer = await question('Release-Nachricht (optional, Enter für keine): ');
  releaseMessage = messageAnswer.trim();
  console.log('');
}

// Zerlege aktuelle Version
const versionParts = currentVersion.split('.');
let major = parseInt(versionParts[0]);
let minor = parseInt(versionParts[1]);
let patch = parseInt(versionParts[2]);

// Bestimme neue Version basierend auf Parameter
if (bumpType) {
  // Prüfe ob es eine spezifische Version ist (enthält Punkte)
  if (bumpType.includes('.')) {
    // Validiere Format (z.B. "2.1.0")
    const versionRegex = /^\d+\.\d+\.\d+$/;
    if (!versionRegex.test(bumpType)) {
      console.error('❌ Fehler: Ungültiges Versionsformat. Nutze: major.minor.patch (z.B. 2.1.0)');
      process.exit(1);
    }
    
    // Prüfe ob die neue Version höher ist als die aktuelle
    const newParts = bumpType.split('.').map(n => parseInt(n));
    const currentParts = [major, minor, patch];
    
    let isHigher = false;
    for (let i = 0; i < 3; i++) {
      if (newParts[i] > currentParts[i]) {
        isHigher = true;
        break;
      } else if (newParts[i] < currentParts[i]) {
        break;
      }
    }
    
    if (!isHigher && bumpType !== currentVersion) {
      console.warn(`⚠️  Warnung: Die neue Version ${bumpType} ist nicht höher als ${currentVersion}`);
      console.log('   Fortfahren? Die Version wird trotzdem gesetzt.');
    }
    
    newVersion = bumpType;
    console.log(`✓ Setze spezifische Version: ${currentVersion} → ${newVersion}`);
  } else {
    // Bump-Type: major, minor, oder patch
    switch (bumpType.toLowerCase()) {
      case 'major':
        major++;
        minor = 0;
        patch = 0;
        newVersion = `${major}.${minor}.${patch}`;
        console.log(`✓ Major Version erhöht: ${currentVersion} → ${newVersion}`);
        break;
      
      case 'minor':
        minor++;
        patch = 0;
        newVersion = `${major}.${minor}.${patch}`;
        console.log(`✓ Minor Version erhöht: ${currentVersion} → ${newVersion}`);
        break;
      
      case 'patch':
        patch++;
        newVersion = `${major}.${minor}.${patch}`;
        console.log(`✓ Patch Version erhöht: ${currentVersion} → ${newVersion}`);
        break;
      
      default:
        console.error(`❌ Fehler: Unbekannter Bump-Type "${bumpType}"`);
        console.log('\n📖 Verwendung:');
        console.log('  npm run bump [TYPE|VERSION]');
        console.log('\n🎯 Optionen:');
        console.log('  major           - Erhöht Major-Version (1.0.0 → 2.0.0)');
        console.log('  minor           - Erhöht Minor-Version (1.0.0 → 1.1.0)');
        console.log('  patch           - Erhöht Patch-Version (1.0.0 → 1.0.1) [Standard]');
        console.log('  <version>       - Setzt spezifische Version (z.B. 2.1.0)');
        console.log('\n💡 Beispiele:');
        console.log('  npm run bump              # Erhöht Patch (1.0.0 → 1.0.1)');
        console.log('  npm run bump major        # Erhöht Major (1.0.0 → 2.0.0)');
        console.log('  npm run bump minor        # Erhöht Minor (1.0.0 → 1.1.0)');
        console.log('  npm run bump 2.1.0        # Setzt auf Version 2.1.0');
        console.log('  npm run bump 3.0.0-beta.1 # Setzt Pre-Release Version');
        process.exit(1);
    }
  }
} else {
  // Kein Parameter: Standard = Patch erhöhen
  patch++;
  newVersion = `${major}.${minor}.${patch}`;
  console.log(`✓ Patch Version erhöht: ${currentVersion} → ${newVersion}`);
}

// Aktualisiere package.json
packageJson.version = newVersion;
writeFileSync(packagePath, JSON.stringify(packageJson, null, 2) + '\n');

// Erstelle version.ts Datei
const versionFilePath = join(__dirname, '..', 'src', 'version.ts');
const versionFileContent = `// Diese Datei wird automatisch beim Build generiert
export const APP_VERSION = '${newVersion}';
export const BUILD_DATE = '${new Date().toISOString()}';
`;
writeFileSync(versionFilePath, versionFileContent);

console.log(`📦 package.json aktualisiert`);
console.log(`📄 src/version.ts generiert`);

// Release-Notes aktualisieren wenn Nachricht vorhanden
if (releaseMessage) {
  const releaseNotesPath = join(__dirname, '..', 'src', 'releaseNotes.ts');
  let releaseNotesContent = readFileSync(releaseNotesPath, 'utf8');
  
  // Erstelle neuen Release-Note Eintrag
  const today = new Date().toISOString().split('T')[0];
  const newEntry = `  {
    version: '${newVersion}',
    message: '${releaseMessage.replace(/'/g, "\\'").replace(/\n/g, '\\n')}',
    date: '${today}'
  }`;
  
  // Finde die Position nach "export const RELEASE_NOTES: ReleaseNote[] = ["
  const arrayStartRegex = /export const RELEASE_NOTES: ReleaseNote\[\] = \[/;
  const match = releaseNotesContent.match(arrayStartRegex);
  
  if (match) {
    const insertPosition = match.index + match[0].length;
    
    // Prüfe ob bereits Einträge existieren
    const afterArray = releaseNotesContent.substring(insertPosition);
    const hasExistingEntries = /\{\s*version:/.test(afterArray.substring(0, 200));
    
    const newContent = 
      releaseNotesContent.substring(0, insertPosition) +
      '\n' + newEntry + (hasExistingEntries ? ',' : '') + '\n' +
      releaseNotesContent.substring(insertPosition);
    
    writeFileSync(releaseNotesPath, newContent);
    console.log(`📝 src/releaseNotes.ts aktualisiert`);
    console.log(`   → "${releaseMessage}"`);
  } else {
    console.warn('⚠️  Warnung: Konnte releaseNotes.ts nicht automatisch aktualisieren');
    console.log(`   Bitte füge manuell hinzu:\n${newEntry}`);
  }
}
