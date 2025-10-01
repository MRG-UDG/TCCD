import { Question } from '../database';

/**
 * CATEGORY: General TYPO3 Knowledge
 * 
 * This category covers:
 * - Terminology (Acronyms: DBAL, TCA, CRUD, etc.)
 * - Extension Scanner
 * - Deprecation Policy
 * - Application Context
 */
export const generalTypo3KnowledgeQuestions: Omit<Question, 'id'>[] = [
  // ============================================
  // TERMINOLOGY
  // ============================================

  {
    category: 'General TYPO3 Knowledge',
    question: 'What does the acronym "DBAL" typically stand for in software development? (1)',
    answers: [
      { text: 'Double Booleans Authentication Language', isCorrect: false },
      { text: 'Database Abstraction Layer', isCorrect: true },
      { text: 'Designated Bank Access Location', isCorrect: false },
      { text: 'Data Binary Annotation Language', isCorrect: false }
    ],
    correctAnswerIndices: [1],
    explanation: 'DBAL stands for Database Abstraction Layer. It is an API that unifies communication between an application and databases, hiding database-specific details. This makes applications database-agnostic. TYPO3 uses the Doctrine DBAL, which is the de facto standard in the PHP world.',
    difficulty: 'easy',
    pdfPage: 50
  },

  {
    category: 'General TYPO3 Knowledge',
    question: 'What does the acronym "TCA" stand for in the TYPO3 universe? (1)',
    answers: [
      { text: 'Terminal Controller Abstraction', isCorrect: false },
      { text: 'TYPO3 Core Association', isCorrect: false },
      { text: 'Transport Content Authentication', isCorrect: false },
      { text: 'Table Configuration Array', isCorrect: true },
      { text: 'Table Code Assets', isCorrect: false }
    ],
    correctAnswerIndices: [3],
    explanation: 'TCA stands for Table Configuration Array. It\'s a layer on top of database tables stored in $GLOBALS[\'TCA\']. TCA defines: relations between tables, which fields appear in backend and how, validation rules for backend user input. TCA files are in Configuration/TCA/ or Configuration/TCA/Overrides/.',
    difficulty: 'easy'
  },

  {
    category: 'General TYPO3 Knowledge',
    question: 'What does the acronym "CRUD" typically stand for in software development? (1)',
    answers: [
      { text: 'Create, Read, Update, Delete', isCorrect: true },
      { text: 'Consistent Read Universal Design', isCorrect: false },
      { text: 'Complex Reaction Unicode Domain', isCorrect: false },
      { text: 'Content Revision Update Disorder', isCorrect: false }
    ],
    correctAnswerIndices: [0],
    explanation: 'CRUD stands for Create, Read, Update, Delete - the four basic operations typically applied to data objects in computer programming and database management.',
    difficulty: 'easy',
    pdfPage: 52
  },

  // ============================================
  // DEPRECATION POLICY
  // ============================================

  {
    category: 'General TYPO3 Knowledge',
    question: 'Which statements about TYPO3\'s deprecation policy are correct? (3)',
    answers: [
      { text: 'The policy only applies to long-term support (LTS) releases', isCorrect: false },
      { text: 'The policy does not affect TYPO3\'s platform requirements', isCorrect: false },
      { text: 'The policy dictates that breaking changes are marked in the source code of the TYPO3 Core', isCorrect: true },
      { text: 'The execution of deprecated functions are logged in TYPO3\'s deprecation log if enabled', isCorrect: true },
      { text: 'Extension developers can trigger deprecation notifications in their own TYPO3 extensions', isCorrect: true },
      { text: 'TYPO3\'s deprecation policy complies with the European General Data Protection Regulation (GDPR)', isCorrect: false }
    ],
    correctAnswerIndices: [2, 3, 4],
    explanation: 'The deprecation policy applies to every TYPO3 release (not just LTS). Platform requirements (PHP, database, web server) are covered by the policy and won\'t change in a release series (e.g., TYPO3 v12 requires PHP 8.1+). Breaking changes must be marked, logged when executed, and extension developers can use the same mechanism in their code. GDPR is unrelated.',
    difficulty: 'medium',
    pdfPage: 58
  },

  {
    category: 'General TYPO3 Knowledge',
    question: 'How is TYPO3\'s deprecation policy applied in the TYPO3 Core from a technical perspective? (3)',
    answers: [
      { text: 'Methods marked as deprecated can be changed or removed in the next major TYPO3 release', isCorrect: true },
      { text: 'In LTS-releases, deprecated methods can be changed or removed in the next bugfix version', isCorrect: false },
      { text: 'A deprecated function of the TYPO3 Core can\'t be used in an extension anymore', isCorrect: false },
      { text: 'Deprecated classes, methods, and properties are marked by the annotation @deprecated', isCorrect: true },
      { text: 'The deprecation policy does not apply to classes and methods of the TYPO3 Core that are marked as @internal', isCorrect: true },
      { text: 'Deprecations are exclusively managed by the TYPO3 Security Team', isCorrect: false }
    ],
    correctAnswerIndices: [0, 3, 4],
    explanation: 'Deprecated methods remain functional but are marked with @deprecated annotation. They can be removed in the next major release (grace period). LTS bugfix versions never remove deprecated methods. Classes marked @internal are excluded from deprecation policy. Deprecated functions continue to work until removed.',
    difficulty: 'hard',
    pdfPage: 60
  },

  {
    category: 'General TYPO3 Knowledge',
    question: 'What does it mean if a method is marked as deprecated? (1)',
    answers: [
      { text: 'The method will likely cause a PHP exception if executed', isCorrect: false },
      { text: 'The method will likely be changed or removed in a future version', isCorrect: true },
      { text: 'The method relies on features that are not available in the current context', isCorrect: false },
      { text: 'The method is loaded through the PSR-4 auto-loading mechanism', isCorrect: false },
      { text: 'The method requires additional funding to be maintained in future TYPO3 versions', isCorrect: false }
    ],
    correctAnswerIndices: [1],
    explanation: 'A deprecated method continues to work now but will likely be changed or removed in a future TYPO3 version. It\'s marked to give developers time to update their code. Deprecated methods don\'t throw exceptions, are loaded normally via PSR-4, and don\'t require funding.',
    difficulty: 'easy',
    pdfPage: 95
  },

  // ============================================
  // EXTENSION SCANNER
  // ============================================

  {
    category: 'General TYPO3 Knowledge',
    question: 'What issues does the Extension Scanner scan for? (2)',
    answers: [
      { text: 'PHP syntax errors in the installed TYPO3 extensions', isCorrect: false },
      { text: 'Outdated and insecure third-party Composer packages', isCorrect: false },
      { text: 'Usage of deprecated TYPO3 core functionality', isCorrect: true },
      { text: 'Usage of removed TYPO3 core functionality', isCorrect: true },
      { text: 'Code in TYPO3 extensions that violate the TYPO3 coding guidelines', isCorrect: false },
      { text: 'Outdated code in the TYPO3 Core (system extensions)', isCorrect: false }
    ],
    correctAnswerIndices: [2, 3],
    explanation: 'The Extension Scanner uses static code analysis to detect usage of deprecated or removed TYPO3 Core functionality and API calls. It outputs extension key, file, line number, severity tag, and related ReST documentation. It doesn\'t check PHP syntax, Composer packages, coding guidelines, or Core code.',
    difficulty: 'medium',
    pdfPage: 64
  },

  {
    category: 'General TYPO3 Knowledge',
    question: 'Which statement about the Extension Scanner is correct? (1)',
    answers: [
      { text: 'The Extension Scanner can be executed as a Scheduler task to scan for security vulnerabilities', isCorrect: false },
      { text: 'The Extension Scanner uses static code analysis to detect the usage of deprecated core functions', isCorrect: true },
      { text: 'The Extension Scanner only scans extensions that have unit tests implemented', isCorrect: false },
      { text: 'The TYPO3 instance must run in the "development" context to execute the Extension Scanner', isCorrect: false },
      { text: 'The Extension Scanner writes the results to the deprecation log', isCorrect: false },
      { text: 'The Extension Scanner searches for classes and methods that are marked as @deprecated', isCorrect: false }
    ],
    correctAnswerIndices: [1],
    explanation: 'The Extension Scanner (added in TYPO3 v9) uses static code analysis to detect deprecated/removed Core functionality. It\'s in Admin Tools, displays results on screen (not in logs), works in any context (not just development), scans all extensions (not just those with tests), and doesn\'t specifically search for @deprecated annotations.',
    difficulty: 'medium'
  },

  {
    category: 'General TYPO3 Knowledge',
    question: 'You plan to update your custom developed TYPO3 extension to be compatible with a new major TYPO3 LTS version that was recently released. Which statements about deprecated classes and methods are correct? (2)',
    answers: [
      { text: 'TYPO3\'s deprecation policy guarantees that extensions continue to work in every LTS-release of TYPO3', isCorrect: false },
      { text: 'Execute the module Admin Tools → Upgrade → Rector to automatically make your extension ready for the next TYPO3 LTS version', isCorrect: false },
      { text: 'You can use TYPO3\'s Extension Scanner to scan for the usage of deprecated or removed TYPO3 Core functionality and API calls', isCorrect: true },
      { text: 'TYPO3\'s changelog likely provides instructions on how to migrate your code if you use classes or methods that are marked as deprecated', isCorrect: true }
    ],
    correctAnswerIndices: [2, 3],
    explanation: 'The deprecation policy defines what can change and when, but doesn\'t guarantee extensions work in every LTS. Use Extension Scanner (Admin Tools) to detect deprecated/removed Core usage. TYPO3 changelog documents all changes with migration instructions. TYPO3-Rector is a separate CLI tool (not in Core) for automated code upgrades.',
    difficulty: 'medium',
    pdfPage: 65
  },

  // ============================================
  // APPLICATION CONTEXT
  // ============================================

  {
    category: 'General TYPO3 Knowledge',
    question: 'Where can you set the application context on a global level? (1)',
    answers: [
      { text: 'In the global configuration through Admin Tools → Settings → Configuration Presets', isCorrect: false },
      { text: 'In the file ext_tables.php of your TYPO3 extension', isCorrect: false },
      { text: 'In the file ext_localconf.php of your TYPO3 extension', isCorrect: false },
      { text: 'By setting the environment variable TYPO3_CONTEXT in the web server configuration', isCorrect: true },
      { text: 'In a TypoScript template by setting config.sys.applicationContext', isCorrect: false }
    ],
    correctAnswerIndices: [3],
    explanation: 'Set application context via environment variable TYPO3_CONTEXT (e.g., in .htaccess for Apache: SetEnv TYPO3_CONTEXT Development). Valid values: Production, Development, Testing, or custom contexts like Production/Staging. It applies globally. Extensions can\'t set context (only read it).',
    difficulty: 'medium',
    pdfPage: 70
  },

  {
    category: 'General TYPO3 Knowledge',
    question: 'How do you get the currently configured application context in your TYPO3 extension code? (1)',
    answers: [
      { text: 'You read and parse the web server configuration file to get the value of the TYPO3_CONTEXT variable', isCorrect: false },
      { text: 'You access the application context through the Environment API: TYPO3\\CMS\\Core\\Core\\Environment::getContext()', isCorrect: true },
      { text: 'You access the application context through the Context API: TYPO3\\CMS\\Core\\Context\\Context::getContext()', isCorrect: false },
      { text: 'You access the application context through the global variable: $GLOBALS[\'TYPO3_CONF_VARS\'][\'SYS\'][\'applicationContext\']', isCorrect: false },
      { text: 'The application context can\'t be accessed in TYPO3 extensions for security reasons', isCorrect: false }
    ],
    correctAnswerIndices: [1],
    explanation: 'Use TYPO3\\CMS\\Core\\Core\\Environment::getContext() to access the application context. This allows code to behave differently in Production vs Development environments. Don\'t parse web server configs directly.',
    difficulty: 'medium',
    pdfPage: 72
  },

  {
    category: 'General TYPO3 Knowledge',
    question: 'Which statements about TYPO3\'s application context are correct? (2)',
    answers: [
      { text: 'The application context only applies to the TYPO3 backend', isCorrect: false },
      { text: 'TYPO3 offers three pre-defined contexts: "development", "staging", and "production"', isCorrect: false },
      { text: 'The application context can be set by using an environment variable', isCorrect: true },
      { text: 'You can define a custom application context by using a slash, for example "Production/Europe"', isCorrect: true },
      { text: 'The CLI (command line interface) context requires TYPO3_CONTEXT=cli', isCorrect: false }
    ],
    correctAnswerIndices: [2, 3],
    explanation: 'Application context applies to both frontend and backend. Three pre-defined contexts: Production, Development, Testing (not "staging"). Set via environment variable. Custom contexts use slash hierarchy (e.g., Production/Staging, Production/Europe). CLI respects TYPO3_CONTEXT environment variable.',
    difficulty: 'medium',
    pdfPage: 71
  }
];
