import { Question } from './database';

// Import all category question files
import { programmingBasicsQuestions } from './questions/01-programming-basics';
import { versionControlQuestions } from './questions/02-version-control';
import { generalTypo3KnowledgeQuestions } from './questions/03-general-typo3-knowledge';
import { typo3CoreArchitectureQuestions } from './questions/04-typo3-core-architecture';
import { extensionArchitectureQuestions } from './questions/05-extension-architecture';
import { buildingExtensionsQuestions } from './questions/06-building-extensions';
import { templatingOutputsQuestions } from './questions/07-templating-outputs';
import { securityQuestions } from './questions/08-security';
import { typoscriptQuestions } from './questions/09-typoscript';

/**
 * Central questions file that combines all category question files
 * 
 * TCCD Quiz - TYPO3 Certified Developer Questions
 * Based on the official TCCD Study Guide (3rd Edition, TYPO3 v12 LTS)
 * 
 * Categories:
 * 1. Programming Basics (PHP, Coding Standards, Semantic Versioning) ✅ 10 questions
 * 2. Version Control & Package Management (Git, Composer) ✅ 14 questions
 * 3. General TYPO3 Knowledge (Terminology, Deprecation, Extension Scanner, Context) ✅ 12 questions
 * 4. TYPO3 Core Architecture & APIs (Extensions, Files, Registry, Flash Messages) ✅ 14 questions
 * 5. Extension Software Architecture (TCA, Caching, Files, Upgrade Wizards) ✅ 14 questions
 * 6. Building TYPO3 Extensions (Extbase, DataHandler, FlexForms) ✅ 24 questions
 * 7. Templating and Outputs (Fluid, ViewHelpers) ✅ 15 questions
 * 8. Security (Security Team, Vulnerabilities, Password Hashing) ✅ 8 questions
 * 9. TypoScript (Configuration, Content Objects, FlexForms) ✅ 2 questions
 * 
 * Total: 113 questions
 * Target for real TCCD exam: 75 questions in 90 minutes
 * 
 * Difficulty Distribution:
 * - Easy: ~36 questions (32%)
 * - Medium: ~65 questions (58%)
 * - Hard: ~12 questions (10%)
 */

export const questions: Omit<Question, 'id'>[] = [
  ...programmingBasicsQuestions,
  ...versionControlQuestions,
  ...generalTypo3KnowledgeQuestions,
  ...typo3CoreArchitectureQuestions,
  ...extensionArchitectureQuestions,
  ...buildingExtensionsQuestions,
  ...templatingOutputsQuestions,
  ...securityQuestions,
  ...typoscriptQuestions,
];

// Export individual categories for specific use cases
export {
  programmingBasicsQuestions,
  versionControlQuestions,
  generalTypo3KnowledgeQuestions,
  typo3CoreArchitectureQuestions,
  extensionArchitectureQuestions,
  buildingExtensionsQuestions,
  templatingOutputsQuestions,
  securityQuestions,
  typoscriptQuestions
};

// Statistics Helper
export const questionStats = {
  total: questions.length,
  byCategory: questions.reduce((acc, q) => {
    acc[q.category] = (acc[q.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>),
  byDifficulty: questions.reduce((acc, q) => {
    acc[q.difficulty] = (acc[q.difficulty] || 0) + 1;
    return acc;
  }, {} as Record<string, number>)
};

// Log statistics in development
if (import.meta.env.DEV) {
  console.log('📊 TCCD Quiz Statistics:');
  console.log('  Total Questions:', questionStats.total);
  console.log('  By Category:', questionStats.byCategory);
  console.log('  By Difficulty:', questionStats.byDifficulty);
}
