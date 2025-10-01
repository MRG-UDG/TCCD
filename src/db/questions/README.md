# TCCD Quiz Questions Structure

## Overview

Questions are organized by category in separate files for better maintainability and organization. All category files are combined in the central `questions.ts` file.

## Category Files

### ✅ Completed Categories (113 Questions Total)

1. **01-programming-basics.ts** (10 questions)
   - PHP Basics (Namespaces, Type Declarations, Data Types)
   - Coding Standards (TYPO3 CGL, PSR Standards)
   - Semantic Versioning
   - Software Quality

2. **02-version-control.ts** (14 questions)
   - Git Basics (init, log, pull, push, commit, merge)
   - Git Merge Conflicts
   - Composer Basics (require, install, update)
   - Composer Dependencies and Autoloading

3. **03-general-typo3-knowledge.ts** (12 questions)
   - Terminology (DBAL, TCA, CRUD, etc.)
   - Deprecation Policy
   - Extension Scanner
   - Application Context

4. **04-typo3-core-architecture.ts** (14 questions)
   - Extensions, Plugins, Modules
   - Extension Files (ext_emconf, ext_localconf, ext_tables, ext_tables.sql)
   - Registry API
   - Flash Messages
   - Annotations (@internal, @deprecated)
   - Middleware Configuration

5. **05-extension-architecture.ts** (14 questions)
   - Extension States and Lifecycle
   - TCA (Table Configuration Array)
   - File Structure and Conventions
   - Auto-loaded Configuration Files
   - Upgrade Wizards
   - Extension Icons
   - Caching Framework

6. **06-building-extensions.ts** (24 questions)
   - Extbase Framework (MVC, Controllers, Models, Repositories)
   - Domain-Driven Design
   - Object Persistence
   - Validation
   - DataHandler (TYPO3 Core Engine)
   - FlexForms (T3DataStructure, Configuration, Access)
   - Hooks and Events

7. **07-templating-outputs.ts** (15 questions)
   - Fluid Basics (Layouts, Templates, Partials)
   - ViewHelpers (Built-in: Comment, For, Count, If, Render, etc.)
   - Inline Notation
   - Custom ViewHelper Development
   - Namespace Imports
   - Output Escaping

8. **08-security.ts** (8 questions)
   - TYPO3 Security Team
   - Security Advisories and Bulletins
   - Common Vulnerabilities (SQL Injection, XSS, etc.)
   - Password Hashing
   - Input Validation and Sanitization
   - OWASP Guidelines

9. **09-typoscript.ts** (2 questions)
   - TypoScript Configuration
   - Content Objects (TEXT, COA, CONTENT, EXTBASEPLUGIN)
   - getText Data Type
   - FlexForm Integration

## File Structure

```
src/db/
├── database.ts              # Database setup and types
├── questions.ts             # Central file combining all categories
├── questions/               # Category-specific question files
│   ├── 01-programming-basics.ts        (10 questions)
│   ├── 02-version-control.ts          (14 questions)
│   ├── 03-general-typo3-knowledge.ts  (12 questions)
│   ├── 04-typo3-core-architecture.ts  (14 questions)
│   ├── 05-extension-architecture.ts   (14 questions)
│   ├── 06-building-extensions.ts      (24 questions)
│   ├── 07-templating-outputs.ts       (15 questions)
│   ├── 08-security.ts                 ( 8 questions)
│   ├── 09-typoscript.ts               ( 2 questions)
│   └── README.md                      (This file)
└── questions-extended.ts    # Legacy file (can be deleted)

```

## Statistics

**Total Questions: 113**

### By Category
- Programming Basics: 10 (9%)
- Version Control: 14 (12%)
- General TYPO3 Knowledge: 12 (11%)
- TYPO3 Core Architecture: 14 (12%)
- Extension Architecture: 14 (12%)
- Building Extensions: 24 (21%)
- Templating/Outputs: 15 (13%)
- Security: 8 (7%)
- TypoScript: 2 (2%)

### By Difficulty
- 🟢 Easy: ~36 questions (32%)
- 🟡 Medium: ~65 questions (58%)
- 🔴 Hard: ~12 questions (10%)

## Real TCCD Exam Comparison

**Study Guide Questions:** 113 (this app)
**Real Exam:** 75 questions in 90 minutes
**Coverage:** 150% of real exam question count

Our app provides **more practice questions** than the actual exam!

## Usage

### Import all questions
```typescript
import { questions } from './db/questions';
```

### Import specific category
```typescript
import { programmingBasicsQuestions } from './db/questions';
// or
import { programmingBasicsQuestions } from './db/questions/01-programming-basics';
```

### Get statistics
```typescript
import { questionStats } from './db/questions';
console.log(questionStats.total); // 113
console.log(questionStats.byCategory);
console.log(questionStats.byDifficulty);
```

## Question Format

Each question follows this structure:

```typescript
{
  category: 'Category Name',
  question: 'Question text (X)', // X = number of correct answers
  answers: [
    { text: 'Answer text', isCorrect: boolean },
    // ...
  ],
  correctAnswerIndices: [0, 2], // Indices of correct answers
  explanation: 'Detailed explanation',
  difficulty: 'easy' | 'medium' | 'hard'
}
```

## Quality Guidelines

- ✅ Each question clearly states the number of correct answers in brackets: (1), (2), (3), etc.
- ✅ Explanations are comprehensive and educational
- ✅ Code examples use proper TypeScript/PHP syntax
- ✅ Difficulty levels are appropriate and consistent
- ✅ All questions are based on the official TCCD PDF study guide (3rd Edition)
- ✅ Questions follow TYPO3 v12 LTS standards
- ✅ Questions prepared according to TCCD syllabus topics

## Adding New Questions

1. Create or edit the appropriate category file in `src/db/questions/`
2. Add your questions following the format above
3. Import the category in `src/db/questions.ts`
4. Add to the spread array: `...newCategoryQuestions`
5. Export the category at the bottom
6. Update this README with statistics

## Coverage by TCCD Syllabus Topics

Based on official TCCD Syllabus (https://typo3.com/services/certifications/developer-certification/tccd-syllabus):

- ✅ Programming Basics
- ✅ Version Control (Git)
- ✅ Package Management (Composer)
- ✅ General TYPO3 Knowledge
- ✅ TYPO3 Core Architecture
- ✅ Core APIs (Registry, Flash Messages, Environment)
- ✅ Extension Architecture (TCA, Files, Caching)
- ✅ Building Extensions (Extbase, DataHandler, FlexForms)
- ✅ Templating (Fluid, ViewHelpers)
- ✅ Security (OWASP, Vulnerabilities)
- 🔶 TypoScript (Basic coverage - 2 questions)
- 🔶 Advanced Topics (Limited coverage)

## Notes

- Questions are example questions from the study guide, **not** original TCCD exam questions (NDA)
- Focus is on understanding concepts, not memorizing answers
- Practice with real TYPO3 instance recommended
- Backend language: English (as in exam)
- Study guide version: 8 (March 2025)
- TYPO3 version: v12 LTS

## Maintenance

Last updated: January 2025
Source: TYPO3 CMS Certified Developer Study Guide (3rd Edition)
Author: Michael Schams
