import { Question } from '../database';

/**
 * CATEGORY: Security
 * 
 * This category covers:
 * - TYPO3 Security Team
 * - Security Advisories and Bulletins
 * - Common Vulnerabilities (SQL Injection, XSS, etc.)
 * - Password Hashing
 * - Input Validation and Sanitization
 * - OWASP Guidelines
 */
export const securityQuestions: Omit<Question, 'id'>[] = [
  // ============================================
  // TYPO3 SECURITY TEAM
  // ============================================

  {
    category: 'Security',
    question: 'You discover a security vulnerability in a publicly available TYPO3 extension. What is the recommended approach to report this issue? (1)',
    answers: [
      { text: 'Contact the TYPO3 Security Team by email at security@typo3.org', isCorrect: true },
      { text: 'Contact the extension author directly and ask them to fix the issue immediately', isCorrect: false },
      { text: 'Publish the vulnerability details on social media to warn other TYPO3 users', isCorrect: false },
      { text: 'Report the issue in the TYPO3 Slack workspace in a public channel', isCorrect: false }
    ],
    correctAnswerIndices: [0],
    explanation: 'Always report security vulnerabilities to security@typo3.org (even for your own extension!). Security Team investigates, confirms, coordinates with extension author, and publishes security advisory. Don\'t contact author directly, publish details publicly, or discuss in public channels. This applies to Core and all publicly available extensions.',
    difficulty: 'medium',
    pdfPage: 301
  },

  {
    category: 'Security',
    question: 'What are the main responsibilities of the TYPO3 Security Team? (3)',
    answers: [
      { text: 'Writing and publishing official security advisories', isCorrect: true },
      { text: 'Analyzing and repairing compromised TYPO3 websites of TYPO3 Association members with "silver" or "gold" status', isCorrect: false },
      { text: 'Fixing vulnerabilities in TYPO3 extensions and publishing new versions to the TYPO3 Extension Repository (TER)', isCorrect: false },
      { text: 'Managing the incident handling process when vulnerabilities in the TYPO3 Core are reported', isCorrect: true },
      { text: 'Supporting extension developers if vulnerabilities in their extensions were reported and confirmed', isCorrect: true },
      { text: 'Storing backups of TYPO3 sites of TYPO3 Association members with "platinum" status for at least 5 days in case their sites get compromised', isCorrect: false }
    ],
    correctAnswerIndices: [0, 3, 4],
    explanation: 'Security Team (founded 2004) responsibilities: Handle reported security issues (Core and extensions), coordinate security fixes, publish security bulletins, assist extension developers, provide security guidelines, help secure typo3.org infrastructure. Don\'t repair compromised websites, publish extension versions to TER, or store backups.',
    difficulty: 'medium',
    pdfPage: 303
  },

  {
    category: 'Security',
    question: 'Where can you get information on security vulnerabilities in the TYPO3 Core and extensions? (3)',
    answers: [
      { text: 'Contact the TYPO3 Security Team (email security@typo3.org) and ask for the current general security status', isCorrect: false },
      { text: 'Subscribe to the monthly TYPO3 newsletter published by the TYPO3 Association (requires a membership)', isCorrect: false },
      { text: 'Review the security bulletins at typo3.org', isCorrect: true },
      { text: 'Check (and optionally subscribe to) the TYPO3 Server Status at status.typo3.org', isCorrect: false },
      { text: 'You have to buy an ELTS-plan from the TYPO3 GmbH to receive any security advisories', isCorrect: false },
      { text: 'Subscribe to the "Security Advisories Mailing List" ("TYPO3-announce")', isCorrect: true },
      { text: 'Subscribe to the Security RSS feed at typo3.org', isCorrect: true }
    ],
    correctAnswerIndices: [2, 5, 6],
    explanation: 'Official security advisory channels: 1) https://typo3.org security bulletins, 2) TYPO3-announce mailing list, 3) Security RSS feed at typo3.org. All free, no membership or ELTS required. Don\'t email Security Team for status. Newsletter doesn\'t contain security advisories. status.typo3.org is for infrastructure status.',
    difficulty: 'medium',
    pdfPage: 304
  },

  // ============================================
  // SECURITY VULNERABILITIES
  // ============================================

  {
    category: 'Security',
    question: 'Which statements about security misconfigurations are correct according to the OWASP Top 10? (2)',
    answers: [
      { text: 'Security misconfigurations are ranked #1 in the OWASP Top 10 list', isCorrect: false },
      { text: 'Unnecessary features enabled or installed (e.g., ports, services, pages, accounts, privileges)', isCorrect: true },
      { text: 'Default accounts and passwords still enabled and unchanged', isCorrect: true },
      { text: 'Using the latest TYPO3 LTS version prevents all security misconfigurations', isCorrect: false },
      { text: 'Security misconfigurations only affect the TYPO3 backend', isCorrect: false }
    ],
    correctAnswerIndices: [1, 2],
    explanation: 'Security misconfigurations (OWASP): Unnecessary features enabled, default accounts/passwords unchanged, error messages reveal stack traces, latest security features disabled, insecure server/framework/library settings, missing/insecure security headers, outdated/vulnerable software. Not ranked #1. Affects frontend and backend. Latest TYPO3 doesn\'t prevent all misconfigurations.',
    difficulty: 'medium',
    pdfPage: 307
  },

  {
    category: 'Security',
    question: 'If your TYPO3 extension does not properly validate, filter, encode/escape, or sanitize user-supplied data, which security vulnerabilities do you possibly introduce? (3)',
    answers: [
      { text: 'A type of data injection such as SQL injection, OS command injection, etc.', isCorrect: true },
      { text: 'An unauthorized file access vulnerability, e.g. through path traversal', isCorrect: true },
      { text: 'The removal of write-protected TYPO3 Core files', isCorrect: false },
      { text: 'A cross-site scripting (XSS) vulnerability', isCorrect: true }
    ],
    correctAnswerIndices: [0, 1, 3],
    explanation: 'Unvalidated user data risks: SQL injection (malicious queries), OS command injection, path traversal (unauthorized file access), XSS (cross-site scripting), and more. Write-protected Core files can\'t be removed even with malicious data. OWASP examples: data not validated/filtered/sanitized, dynamic queries without context-aware escaping, hostile data in ORM parameters, hostile data concatenated in SQL/commands.',
    difficulty: 'medium',
    pdfPage: 309
  },

  // ============================================
  // PASSWORD HASHING & ENCRYPTION
  // ============================================

  {
    category: 'Security',
    question: 'Which option does the TYPO3 Core offer by default to securely hash passwords? (1)',
    answers: [
      { text: 'TYPO3 relies on the Doctrine DBAL to automatically hash passwords before storing them in the database', isCorrect: false },
      { text: 'The PHP function str_rot13() to perform the ROT13 encoding', isCorrect: false },
      { text: 'The function TYPO3\\CMS\\Core\\Utility\\GeneralUtility::shortMD5()', isCorrect: false },
      { text: 'The class TYPO3\\CMS\\Core\\Crypto\\PasswordHashing\\PasswordHashFactory', isCorrect: true }
    ],
    correctAnswerIndices: [3],
    explanation: 'Use TYPO3\\CMS\\Core\\Crypto\\PasswordHashing\\PasswordHashFactory for secure password hashing. Don\'t use: plain text (worst), Doctrine DBAL (no auto-hash function), ROT13 (simple alphabet rotation - insecure), MD5 (severely compromised, brute-force vulnerable). TYPO3 provides secure, modern hashing algorithms via PasswordHashFactory.',
    difficulty: 'medium',
    pdfPage: 311
  },

  // ============================================
  // INPUT VALIDATION & SQL INJECTION
  // ============================================

  {
    category: 'Security',
    question: 'The following code poses a security risk. Which measure addresses this risk best? (1)\n\n$customerNumber = \'\';\nif ($this->request->hasArgument(\'customerNumber\')) {\n    $customerNumber = $this->request->getArgument(\'customerNumber\');\n}\n$customers = $this->customerRepository->findByCustomerNumber($customerNumber);',
    answers: [
      { text: 'Use TYPO3\'s QueryBuilder to retrieve the customer data from the database', isCorrect: false },
      { text: 'Store the customer number in TYPO3\'s system registry to protect the data', isCorrect: false },
      { text: 'Encrypt the customer number before storing it in the variable $customerNumber', isCorrect: false },
      { text: 'Validate and sanitize the data retrieved from the request', isCorrect: true }
    ],
    correctAnswerIndices: [3],
    explanation: 'Always validate and sanitize user-supplied data. Risk: malicious data from request could cause SQL injection, path traversal, XSS, etc. QueryBuilder alone doesn\'t prevent injection - must use createNamedParameter() and quoteIdentifier(). Registry and encryption don\'t address input validation. Guideline: validate/sanitize ALL data you don\'t control.',
    difficulty: 'hard',
    pdfPage: 313
  },

  // ============================================
  // ADDITIONAL SECURITY QUESTIONS
  // ============================================

  {
    category: 'Security',
    question: 'Which statements about security in TYPO3 extension development are correct? (2)',
    answers: [
      { text: 'All data from external sources should be considered untrusted and validated', isCorrect: true },
      { text: 'TYPO3\'s QueryBuilder automatically prevents all SQL injection attacks', isCorrect: false },
      { text: 'User input should be validated on the client-side only to improve performance', isCorrect: false },
      { text: 'Output escaping should be applied when rendering user-generated content', isCorrect: true },
      { text: 'Security measures are only necessary for backend functionality', isCorrect: false }
    ],
    correctAnswerIndices: [0, 3],
    explanation: 'Security best practices: Validate all external data (requests, files, APIs). Apply output escaping (htmlspecialchars) for user-generated content to prevent XSS. QueryBuilder helps but requires proper usage (createNamedParameter, quoteIdentifier). Validate server-side (client-side validation easily bypassed). Security needed for frontend and backend.',
    difficulty: 'medium',
    pdfPage: 314
  }
];
