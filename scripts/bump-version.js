#!/usr/bin/env node

import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Lese package.json
const packagePath = join(__dirname, '..', 'package.json');
const packageJson = JSON.parse(readFileSync(packagePath, 'utf8'));

// Zerlege Version in Teile
const versionParts = packageJson.version.split('.');
const major = parseInt(versionParts[0]);
const minor = parseInt(versionParts[1]);
const patch = parseInt(versionParts[2]);

// Erhöhe Patch-Version
const newPatch = patch + 1;
const newVersion = `${major}.${minor}.${newPatch}`;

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

console.log(`✓ Version erhöht: ${major}.${minor}.${patch} → ${newVersion}`);
