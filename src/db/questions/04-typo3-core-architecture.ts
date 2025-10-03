import { Question } from '../database';

/**
 * CATEGORY: TYPO3 Core Architecture & APIs
 * 
 * This category covers:
 * - General Concepts (Extensions, Plugins, Modules)
 * - Extension Files (ext_emconf.php, ext_localconf.php, ext_tables.php, ext_tables.sql)
 * - TYPO3 Core APIs (Registry, Flash Messages, Deprecation)
 * - Annotations and Code Markers
 */
export const typo3CoreArchitectureQuestions: Omit<Question, 'id'>[] = [
  // ============================================
  // GENERAL CONCEPTS
  // ============================================

  {
    category: 'TYPO3 Core Architecture',
    question: 'Which statements about extensions, plugins, and modules in TYPO3 are correct? (2)',
    answers: [
      { text: 'Modules are used in the TYPO3 backend', isCorrect: true },
      { text: 'Plugins are used in the TYPO3 backend as well as at the frontend', isCorrect: false },
      { text: 'Extensions can provide functions for the TYPO3 backend and the frontend', isCorrect: true },
      { text: 'An extension can contain either a plugin or a module but not both', isCorrect: false },
      { text: 'A plugin can contain multiple extensions', isCorrect: false },
      { text: 'An extension can only contain one plugin', isCorrect: false }
    ],
    correctAnswerIndices: [0, 2],
    explanation: 'An extension extends TYPO3 features (system extensions: core, extbase, dashboard, seo). Modules are backend-only functionality. Plugins are frontend-only (content elements). Extensions can provide both backend and frontend functions. An extension can contain multiple plugins and modules.',
    difficulty: 'medium',
    pdfPage: 77
  },

  {  
    category: 'TYPO3 Core Architecture',
    question: 'What should backend users with administrator privileges consider to add an Extbase plugin through TypoScript? (3)',
    answers: [
      { text: 'Plugins must be explicitly registered in the ext_localconf.php file before they can be used', isCorrect: true },
      { text: 'Plugins must be registered in the Configuration/Services.yaml file', isCorrect: false },
      { text: 'Backend users with administrator privileges can use TypoScript to add plugins', isCorrect: true },
      { text: 'Plugins can be enabled through Admin Tools → Feature Toggles', isCorrect: false },
      { text: 'The file ext_conf_template.txt must be present for backend users to configure the plugin', isCorrect: true },
      { text: 'The extension key must be registered at the TYPO3 Extension Repository (TER) for licensing purposes', isCorrect: false }
    ],
    correctAnswerIndices: [0, 2, 4],
    explanation: 'To add Extbase plugin via TypoScript: 1) Register in ext_localconf.php (ExtensionUtility::configurePlugin()). 2) Admins can add via TypoScript (need admin rights for Web → Templates): lib.foobar = EXTBASEPLUGIN with extensionName, pluginName. Old syntax: USER_INT with Bootstrap->run. 3) ext_conf_template.txt for extension config (non-admins can\'t access). Not in Services.yaml or Feature Toggles. No TER registration needed.',
    difficulty: 'hard',
    pdfPage: 79
  },

  // ============================================
  // EXTENSION FILES
  // ============================================

  {
    category: 'TYPO3 Core Architecture',
    question: 'What is the correct location of the file ext_localconf.php in a TYPO3 extension? (1)',
    answers: [
      { text: 'In the directory Classes/Configuration/', isCorrect: false },
      { text: 'In the directory Configuration/', isCorrect: false },
      { text: 'In the directory Service/', isCorrect: false },
      { text: 'In the root directory of the extension', isCorrect: true }
    ],
    correctAnswerIndices: [3],
    explanation: 'The ext_localconf.php file must be in the root directory of the extension. TYPO3 automatically loads these root files: composer.json, ext_conf_template.txt, ext_emconf.php, ext_localconf.php, ext_tables.php, ext_tables.sql, ext_tables_static+adt.sql, ext_typoscript_setup.typoscript. Typical subdirectories: Classes/, Configuration/, Documentation/, Resources/, Tests/.',
    difficulty: 'easy',
    pdfPage: 82
  },

  {
    category: 'TYPO3 Core Architecture',
    question: 'Which statements about the ext_localconf.php file are correct? (3)',
    answers: [
      { text: 'This file is mandatory in every TYPO3 extension', isCorrect: false },
      { text: 'You can\'t use the use-statement in this file', isCorrect: false },
      { text: 'The PHP code in this file should be optimized for speed', isCorrect: true },
      { text: 'This file contains configuration mostly related to the backend', isCorrect: false },
      { text: 'This file contains configuration mostly related to the frontend', isCorrect: true },
      { text: 'This file is loaded after the global configuration file config/system/settings.php', isCorrect: true }
    ],
    correctAnswerIndices: [2, 4, 5],
    explanation: 'ext_localconf.php is not mandatory but provides frontend context configuration (hooks, Scheduler tasks, default TypoScript, plugins). TYPO3 caches and merges all ext_localconf.php files. Code should be optimized since it\'s loaded frequently. It\'s loaded after settings.php and additional.php. Since TYPO3 v11.4, use-statements are handled properly.',
    difficulty: 'hard',
    pdfPage: 83
  },

  {
    category: 'TYPO3 Core Architecture',
    question: 'Three main files that are located in the root level of TYPO3 extensions configure/control the extension and/or the system on a basic level. What are these files? (3)',
    answers: [
      { text: 'ext_emconf.php (contains the meta data of an extension)', isCorrect: true },
      { text: 'database.sql (provides definition of database tables)', isCorrect: false },
      { text: 'setup.typoscript (provides TypoScript for the frontend)', isCorrect: false },
      { text: 'ext_localconf.php (can contain plugin configuration)', isCorrect: true },
      { text: 'Routes.php (maps URI paths to controller-actions)', isCorrect: false },
      { text: 'ext_tables.php (used for backend and CLI requests)', isCorrect: true }
    ],
    correctAnswerIndices: [0, 3, 5],
    explanation: 'The three main files are: ext_emconf.php (extension meta data), ext_localconf.php (frontend config, plugin configuration), ext_tables.php (backend/CLI context). Database schema goes in ext_tables.sql (not database.sql), TypoScript in Configuration/TypoScript/, Routes in Configuration/Backend/Routes.php. These files are not mandatory.',
    difficulty: 'medium',
    pdfPage: 85
  },

  {
    category: 'TYPO3 Core Architecture',
    question: 'What is the purpose of the file ext_emconf.php and is this file required? (2)',
    answers: [
      { text: 'The file contains crucial details about the extension and is required in all installations', isCorrect: false },
      { text: 'The file is required in legacy installations that have been set up without Composer', isCorrect: true },
      { text: 'The file extends the details in the composer.json file and is therefore only required in Composer-based installations', isCorrect: false },
      { text: 'The file contains crucial information and is required if the extension should be uploaded to the TYPO3 Extension Repository (TER)', isCorrect: true },
      { text: 'The file contains SQL statements and is only required if the extension provides additional database tables', isCorrect: false }
    ],
    correctAnswerIndices: [1, 3],
    explanation: 'ext_emconf.php contains extension meta data. Since TYPO3 v11, it\'s not mandatory in Composer-based installations (but recommended for compatibility). Required for: legacy/non-Composer installations and TER uploads. The only place to define extension state (alpha, beta, stable). Extension Manager falls back to default state if missing in Composer mode.',
    difficulty: 'medium',
    pdfPage: 86
  },

  {
    category: 'TYPO3 Core Architecture',
    question: 'How do you add a table "tx_myextension_foobar" to the database of a TYPO3 instance? (1)',
    answers: [
      { text: 'By adding the SQL "CREATE"-statement to the file ext_tables.sql', isCorrect: true },
      { text: 'By adding the SQL "CREATE"-statement to the file ext_tables_static+adt.sql', isCorrect: false },
      { text: 'By adding the SQL "CREATE"-statement to the file Configuration/Database/tx_myextension_foobar.sql', isCorrect: false },
      { text: 'By adding the table field names to the file Configuration/Database.yaml', isCorrect: false },
      { text: 'By adding the table field names to the file Resources/Database/Foobar.sql', isCorrect: false }
    ],
    correctAnswerIndices: [0],
    explanation: 'Create file ext_tables.sql in extension root with CREATE TABLE statement. Then execute: Admin Tools → Maintenance → Analyze Database Structure (or CLI: typo3 extension:setup). TYPO3 compares existing database against SQL files in all active extensions. The SqlReader class handles raw SQL input. ext_tables_static+adt.sql serves a different purpose.',
    difficulty: 'easy',
    pdfPage: 87
  },

  {
    category: 'TYPO3 Core Architecture',
    question: 'What can you do with the file ext_tables.sql? (2)',
    answers: [
      { text: 'Define new database tables for your TYPO3 extension', isCorrect: true },
      { text: 'Change the table definition of database tables provided by the TYPO3 Core', isCorrect: false },
      { text: 'Delete obsolete database tables from the system', isCorrect: false },
      { text: 'Extend existing database tables by adding new fields', isCorrect: true },
      { text: 'Adjust the data type of existing database fields', isCorrect: false }
    ],
    correctAnswerIndices: [0, 3],
    explanation: 'ext_tables.sql can: create new tables, add fields to existing tables (including Core tables like pages). Cannot: change Core table definitions, delete tables, or modify existing field data types. Use CREATE TABLE for new tables, ALTER TABLE or CREATE TABLE for adding fields. Changes take effect via Analyze Database Structure or typo3 extension:setup.',
    difficulty: 'medium',
    pdfPage: 90
  },

  {
    category: 'TYPO3 Core Architecture',
    question: 'You want to allow backend users to configure your extension by certain aspects. Which options does TYPO3 offer by default to achieve this? (2)',
    answers: [
      { text: 'You can extend the Admin Panel and provide your own modules', isCorrect: false },
      { text: 'You can extend the Site Configuration if a site-dependent configuration is required', isCorrect: true },
      { text: 'You can add global configuration options in the file ext_emconf.php', isCorrect: false },
      { text: 'You can add global configuration options in the file ext_conf_template.txt', isCorrect: true }
    ],
    correctAnswerIndices: [1, 3],
    explanation: 'Extension configuration options: 1) ext_conf_template.txt (global config via Admin Tools → Settings → Extension Configuration). Format: # cat=basic/enable; type=string; label=Label followed by variableName = default. 2) Site Configuration for site-dependent settings. 3) FlexForms for plugin configuration. 4) TypoScript. Admin Panel extension is unrelated to extension configuration.',
    difficulty: 'medium',
    pdfPage: 93
  },

  // ============================================
  // ANNOTATIONS & CODE MARKERS
  // ============================================

  {
    category: 'TYPO3 Core Architecture',
    question: 'How do you mark a class or method of your own TYPO3 extension as deprecated? (1)',
    answers: [
      { text: 'As deprecations are reserved exclusively for the TYPO3 Core, extension developers should not mark classes or methods of their code as deprecated', isCorrect: false },
      { text: 'To deprecate a method, throw a TYPO3\\CMS\\Exceptions\\Deprecation exception at the start of the function', isCorrect: false },
      { text: 'To deprecate a class, add a @deprecated annotation to the doc comment and (if possible) add a trigger_error() call to the constructor', isCorrect: true },
      { text: 'To deprecate a Fluid-specific template, add the <f:debug type="deprecation" /> ViewHelper call to the template', isCorrect: false },
      { text: 'To deprecate a method or class, add a die("deprecated") call to the extension\'s ext_localconf.php file', isCorrect: false }
    ],
    correctAnswerIndices: [2],
    explanation: 'Extension developers can and should mark elements as deprecated. Add @deprecated annotation to doc comment and trigger_error() in constructor/method. Example: trigger_error(\'Method deprecated\', E_USER_DEPRECATED). Follow TYPO3 deprecation policy. Don\'t use die() (breaks system), exceptions, or ViewHelpers for deprecation.',
    difficulty: 'medium',
    pdfPage: 97
  },

  {
    category: 'TYPO3 Core Architecture',
    question: 'What does the annotation @internal mean when used in PHP classes or methods of the TYPO3 Core? (2)',
    answers: [
      { text: 'The class or method is only available in the TYPO3 backend', isCorrect: false },
      { text: 'The class or method may change or be removed at any time without further notice', isCorrect: true },
      { text: 'The class or method can only be executed by TYPO3 administrators', isCorrect: false },
      { text: 'TYPO3\'s deprecation policy does not apply to classes or methods marked as @internal', isCorrect: true },
      { text: 'The class or method is not accessible through the TYPO3 API', isCorrect: false }
    ],
    correctAnswerIndices: [1, 3],
    explanation: '@internal means the class/method is for internal Core use only. It can change or be removed without notice and without following the deprecation policy. Extension developers should not use @internal Core classes/methods. Has nothing to do with backend/frontend context or user permissions.',
    difficulty: 'medium',
    pdfPage: 94
  },

  // ============================================
  // CORE APIS - REGISTRY
  // ============================================

  {
    category: 'TYPO3 Core Architecture',
    question: 'Which statements about TYPO3\'s system registry and the Registry API are correct? (2)',
    answers: [
      { text: 'The Registry API allows extensions to store persistent data', isCorrect: true },
      { text: 'The Registry API can only be used by the TYPO3 Core', isCorrect: false },
      { text: 'Every entry in the registry consists of three elements: namespace, key, and value', isCorrect: true },
      { text: 'Entries in the registry are stored in the PHP session', isCorrect: false },
      { text: 'The Registry API requires a database backend such as MySQL or PostgreSQL', isCorrect: false }
    ],
    correctAnswerIndices: [0, 2],
    explanation: 'The Registry API stores persistent key/value pairs in database (table: sys_registry). Structure: namespace (extension key prefixed with tx_), key, value. Available to all extensions, not just Core. Not stored in PHP session. Works with any TYPO3-supported database. Use removeAllByNamespace() to delete all entries for a namespace.',
    difficulty: 'medium',
    pdfPage: 105
  },

  {
    category: 'TYPO3 Core Architecture',
    question: 'What is the purpose of the namespace when storing entries in TYPO3\'s system registry? (1)',
    answers: [
      { text: 'It restricts access to the entry based on backend user permissions', isCorrect: false },
      { text: 'It categorizes the entry for the TYPO3 caching framework', isCorrect: false },
      { text: 'It encrypts the value for security purposes', isCorrect: false },
      { text: 'It prevents key collisions between different extensions', isCorrect: true },
      { text: 'It defines the data type of the stored value', isCorrect: false }
    ],
    correctAnswerIndices: [3],
    explanation: 'Namespaces prevent key collisions. Multiple extensions can use the same key name without conflicts. Convention: extension key prefixed with tx_ (e.g., tx_myextension). Side benefit: removeAllByNamespace() deletes all entries for a namespace at once. Unrelated to permissions, caching, encryption, or data types.',
    difficulty: 'medium',
    pdfPage: 107
  },

  // ============================================
  // CORE APIS - FLASH MESSAGES
  // ============================================

  {
    category: 'TYPO3 Core Architecture',
    question: 'What is the output of the following code if it is executed in the backend context and an appropriate rendering mechanism exists? (2)\n\nuse \\TYPO3\\CMS\\Core\\Utility\\GeneralUtility;\nuse \\TYPO3\\CMS\\Core\\Messaging\\FlashMessage;\n...\n$message = GeneralUtility::makeInstance(\n    FlashMessage::class,\n    \'<h1>Error!</h1><p>The operation failed.</p>\'\n);',
    answers: [
      { text: 'A Flash Message with the "error" severity level is shown (red colour by default)', isCorrect: false },
      { text: 'A Flash Message with the "ok" severity level is shown (green colour by default)', isCorrect: true },
      { text: 'The headline of the Flash Message reads "Error!" and the body reads "The operation failed."', isCorrect: false },
      { text: 'As HTML code in the body text of Flash Messages are not rendered by default, the output shows the code "as is", including the HTML-tags', isCorrect: true },
      { text: 'Triggered by JavaScript, a Flash Message box is shown and disappears automatically after 5 seconds', isCorrect: false }
    ],
    correctAnswerIndices: [1, 3],
    explanation: 'If severity level is not explicitly set, default is "ok" (green). HTML code cannot be used in Flash Message body/headline - text is shown "as is" with HTML tags visible. To show HTML, it must be explicitly rendered. Flash Messages don\'t auto-disappear. Severity levels: notice, info, ok, warning, error.',
    difficulty: 'medium',
    pdfPage: 116
  },

  // ============================================
  // MIDDLEWARE
  // ============================================

  {
    category: 'TYPO3 Core Architecture',
    question: 'In which file do you register and configure a PSR-15 request middleware for a TYPO3 extension? (1)',
    answers: [
      { text: 'In the file composer.json of your extension', isCorrect: false },
      { text: 'In the file ext_localconf.php of your extension if the middleware applies to the frontend', isCorrect: false },
      { text: 'In the file ext_tables.php of your extension if the middleware applies to the backend', isCorrect: false },
      { text: 'In the file config/system/additional.php of the TYPO3 system', isCorrect: false },
      { text: 'In the file Configuration/RequestMiddlewares.php of your extension', isCorrect: true }
    ],
    correctAnswerIndices: [4],
    explanation: 'Middlewares are configured in Configuration/RequestMiddlewares.php. Structure: frontend/backend → unique key → target (class), after (array), before (array). Example: \'vendor/extensionkey\' => [\'target\' => MyMiddleware::class, \'after\' => [...], \'before\' => [...]]. Not configured in ext_localconf.php, ext_tables.php, or composer.json.',
    difficulty: 'medium',
    pdfPage: 223
  }
];
