import { Question } from '../database';

/**
 * CATEGORY: Extension Software Architecture
 * 
 * This category covers:
 * - Extension States and Lifecycle
 * - TCA (Table Configuration Array)
 * - File Structure and Conventions
 * - Configuration Files and Directories
 * - Upgrade Wizards
 * - Extension Icons
 */
export const extensionArchitectureQuestions: Omit<Question, 'id'>[] = [
  // ============================================
  // EXTENSION STATES
  // ============================================

  {
    category: 'Extension Software Architecture',
    question: 'Which extension states are officially supported and can be defined in file ext_emconf.php? (2)',
    answers: [
      { text: 'alpha', isCorrect: true },
      { text: 'excludeFromUpdates', isCorrect: true },
      { text: 'warning', isCorrect: false },
      { text: 'patched', isCorrect: false },
      { text: 'hidden', isCorrect: false }
    ],
    correctAnswerIndices: [0, 1],
    explanation: 'Official extension states: alpha (initial development), beta (functional but incomplete), stable (production-ready), experimental (concept), test (demonstration), obsolete (deprecated), excludeFromUpdates (prevents Extension Manager updates). States like "warning", "patched", and "hidden" don\'t exist.',
    difficulty: 'medium',
    pdfPage: 132
  },

  // ============================================
  // TCA (TABLE CONFIGURATION ARRAY)
  // ============================================

  {
    category: 'Extension Software Architecture',
    question: 'Which requirement must be met to hide a field for backend users who don\'t have administrator privileges? (1)',
    answers: [
      { text: 'The field name must end in _exclude', isCorrect: false },
      { text: 'The property exclude in the domain model must be set to 1', isCorrect: false },
      { text: 'The property exclude of the field in the TCA must be set to true', isCorrect: true },
      { text: 'You have to add the field name to the file Configuration/ExcludedFields.yaml', isCorrect: false }
    ],
    correctAnswerIndices: [2],
    explanation: 'In TCA, set \'exclude\' => true in the field configuration. Backend users need explicit permission ("Allowed Excludefield") configured in their user group to access the field. Without this property, all backend users have access by default. Field naming and domain model properties are unrelated.',
    difficulty: 'medium',
    pdfPage: 133
  },

  {
    category: 'Extension Software Architecture',
    question: 'How can you extend the page properties by a custom field? (2)',
    answers: [
      { text: 'Define the custom field in a TCA file Configuration/TCA/Overrides/pages.php', isCorrect: true },
      { text: 'Register the custom field in the file ext_localconf.php', isCorrect: false },
      { text: 'Add the additional field to the file ext_tables.sql', isCorrect: true },
      { text: 'Add the additional field to the file Configuration/Services.yaml', isCorrect: false },
      { text: 'Specify the custom field in the file Configuration/TypoScript/setup.typoscript', isCorrect: false },
      { text: 'Update the template file Resources/Private/Partial/Page.html of the system extension "Fluid"', isCorrect: false }
    ],
    correctAnswerIndices: [0, 2],
    explanation: 'Two steps: 1) Add field to database schema in ext_tables.sql (CREATE TABLE pages (tx_myextension_fieldname ...)). 2) Extend TCA in Configuration/TCA/Overrides/pages.php. Field name convention: tx_extensionname_propertyname. Then run database analyzer or typo3 extension:setup.',
    difficulty: 'medium',
    pdfPage: 134
  },

  {
    category: 'Extension Software Architecture',
    question: 'What are valid options to override a field\'s TCA definition of another extension? (2)',
    answers: [
      { text: 'You edit the other extension\'s TCA file directly', isCorrect: false },
      { text: 'You move the other extension\'s TCA file into your own extension and adjust the field definition to meet your requirements', isCorrect: false },
      { text: 'You adjust the other extension\'s TCA definition with the Page TSconfig TCEFORM key', isCorrect: true },
      { text: 'You override the other extension\'s TCA definition with a TypoScript template', isCorrect: false },
      { text: 'You update the global TCA in System → Configuration → Table Configuration Array', isCorrect: false },
      { text: 'You override the other extension\'s TCA definition with a PHP file in the Configuration/TCA/Overrides/ directory in your own extension', isCorrect: true }
    ],
    correctAnswerIndices: [2, 5],
    explanation: 'Two valid methods: 1) Page TSconfig: TCEFORM.[tableName].[fieldName].[property] (e.g., TCEFORM.tx_news_domain_model_news.type.removeItems = 2). 2) TCA Override file: Configuration/TCA/Overrides/[tablename].php. Never edit other extensions\' files directly. TypoScript templates only apply to frontend context.',
    difficulty: 'hard',
    pdfPage: 142
  },

  // ============================================
  // FILE STRUCTURE & CONVENTIONS
  // ============================================

  {
    category: 'Extension Software Architecture',
    question: 'In which directory should TCA files that extend the global array $GLOBALS[\'TCA\'] be stored? (1)',
    answers: [
      { text: 'Classes/', isCorrect: false },
      { text: 'Configuration/TCA/', isCorrect: true },
      { text: 'Service/', isCorrect: false },
      { text: 'Domain/', isCorrect: false },
      { text: 'Templates/', isCorrect: false }
    ],
    correctAnswerIndices: [1],
    explanation: 'TCA files location: Configuration/TCA/[tablename].php (new tables), Configuration/TCA/Overrides/[tablename].php (extend existing tables). Classes/ stores PHP class files (Controllers, Models, Repositories). Resources/Private/Templates/ stores Fluid templates. Service/ and Domain/ are within Classes/.',
    difficulty: 'easy',
    pdfPage: 137
  },

  {
    category: 'Extension Software Architecture',
    question: 'Which files located in the Configuration/ directory (and subdirectories) are automatically loaded by the TYPO3 Core if they follow the directory and file name conventions? (3)',
    answers: [
      { text: 'Files within the directories Configuration/TCA/ and Configuration/TCA/Overrides/', isCorrect: true },
      { text: 'Files within the directory Configuration/RTE/', isCorrect: false },
      { text: 'Files within the directory Configuration/Yaml/', isCorrect: false },
      { text: 'The file Configuration/Backend/Routes.php', isCorrect: true },
      { text: 'The file Configuration/Services.yaml', isCorrect: true },
      { text: 'The file Configuration/Icons/ExtensionIcon.php', isCorrect: false }
    ],
    correctAnswerIndices: [0, 3, 4],
    explanation: 'TYPO3 auto-loads: Configuration/TCA/ and Configuration/TCA/Overrides/ (Table Configuration Array), all files in Configuration/Backend/ (backend routes), Configuration/Services.yaml (dependency injection, event listeners, commands). RTE presets need explicit registration. Configuration/Yaml/ files need registration. Extension icons go in Resources/Public/Icons/.',
    difficulty: 'hard',
    pdfPage: 139
  },

  {
    category: 'Extension Software Architecture',
    question: 'You plan to write dynamic tests for tools such as PHPUnit or Blackfire. In which directory should you store the test routines? (1)',
    answers: [
      { text: 'In the directory Blackfire/Profiler/', isCorrect: false },
      { text: 'In the directory Resources/Tests/', isCorrect: false },
      { text: 'In the directory Classes/Tests/', isCorrect: false },
      { text: 'In the directory Testing/', isCorrect: false },
      { text: 'In the directory Tests/', isCorrect: true },
      { text: 'In the directory Test/', isCorrect: false }
    ],
    correctAnswerIndices: [4],
    explanation: 'Store test routines in the Tests/ directory (plural) in the root level of your extension. This is the standard location for unit tests, functional tests, and acceptance tests for PHPUnit, Blackfire, and other testing tools. Not in Resources/, Classes/, Testing/, or Test/.',
    difficulty: 'easy',
    pdfPage: 141
  },

  // ============================================
  // EXTENSION ICONS
  // ============================================

  {
    category: 'Extension Software Architecture',
    question: 'Which statements about the extension icon are correct? (2)',
    answers: [
      { text: 'To display an extension icon in the Extension Manager, the extension needs to be uploaded to the TER', isCorrect: false },
      { text: 'An SVG image file stored as Resources/Public/Icons/Extension.svg is automatically shown in the Extension Manager', isCorrect: true },
      { text: 'Extension icons need to be registered using the Icon API', isCorrect: false },
      { text: 'Extension icons should be stored in Resources/Private/Assets/ per convention', isCorrect: false },
      { text: 'TYPO3 supports the image types GIF, PNG, and SVG for extension icons', isCorrect: true }
    ],
    correctAnswerIndices: [1, 4],
    explanation: 'Extension icons: Store in Resources/Public/Icons/ as Extension.svg (preferred), Extension.png, or Extension.gif. Automatically shown in Extension Manager (no registration needed). Don\'t need TER upload. Old location was ext_icon.gif/png in root directory. SVG is the preferred format.',
    difficulty: 'medium',
    pdfPage: 136
  },

  // ============================================
  // UPGRADE WIZARDS
  // ============================================

  {
    category: 'Extension Software Architecture',
    question: 'Which statements about TYPO3\'s Upgrade Wizards are correct? (2)',
    answers: [
      { text: 'An Upgrade Wizard updates the TYPO3 Core to a new major LTS-version', isCorrect: false },
      { text: 'An Upgrade Wizard should be used to migrate the database schema if required', isCorrect: true },
      { text: 'An Upgrade Wizard should be used to update files (e.g. configuration files) if required', isCorrect: true },
      { text: 'An Upgrade Wizard can only be executed once', isCorrect: false },
      { text: 'Each Upgrade Wizard of an extension must be registered in the file ext_localconf.php of the extension', isCorrect: false }
    ],
    correctAnswerIndices: [1, 2],
    explanation: 'Upgrade Wizards help migrate extensions to new TYPO3 versions by: migrating database schema, updating files/configuration. They don\'t update TYPO3 Core itself (use Composer for that). Can be executed multiple times. Registered in Configuration/Services.yaml (not ext_localconf.php). Found in Admin Tools → Upgrade.',
    difficulty: 'medium',
    pdfPage: 144
  },

  // ============================================
  // CACHING FRAMEWORK
  // ============================================

  {
    category: 'Extension Software Architecture',
    question: 'What information can you store alongside the data itself when writing data into a cache using the TYPO3 Caching Framework? (2)',
    answers: [
      { text: 'A unique identifier for the cache entry', isCorrect: true },
      { text: 'The UID of the backend user who initiated storing the data', isCorrect: false },
      { text: 'A specific date and time when the cache entry expires', isCorrect: false },
      { text: 'A lifetime in seconds after which the cache entry expires', isCorrect: true },
      { text: 'The storage engine (e.g., database, file system, Redis) to use', isCorrect: false }
    ],
    correctAnswerIndices: [0, 3],
    explanation: 'When using $cache->set(): Required: unique identifier, data. Optional: lifetime in seconds (0 for unlimited), tags array. Not stored: backend user ID, specific expiry datetime, storage engine. Function signature: set($identifier, $value, $tags = [], $lifetime = null).',
    difficulty: 'medium',
    pdfPage: 169
  },

  {
    category: 'Extension Software Architecture',
    question: 'How can you temporarily disable the frontend page cache (name: pages) during development? (1)',
    answers: [
      { text: 'You have to disable the entire Caching Framework by the following global configuration: $GLOBALS[\'TYPO3_CONF_VARS\'][\'SYS\'][\'useCachingFramework\'] = 0;', isCorrect: false },
      { text: 'You have to disable the entire Caching Framework by the following global configuration: $GLOBALS[\'TYPO3_CONF_VARS\'][\'SYS\'][\'disableCachingFramework\'] = true;', isCorrect: false },
      { text: 'By setting the cache backend of the cache "pages" to the NullBackend', isCorrect: true },
      { text: 'By setting the TypoScript option config.cache.pages = 0', isCorrect: false }
    ],
    correctAnswerIndices: [2],
    explanation: 'Set pages cache backend to NullBackend in config/system/additional.php during development. The useCachingFramework option existed only in very old TYPO3 (<v6), disableCachingFramework never existed, config.cache.pages is not valid TypoScript.',
    difficulty: 'medium',
    pdfPage: 171
  },

  {
    category: 'Extension Software Architecture',
    question: 'What is required before you can write data into, and retrieve data from, a new cache in your TYPO3 extension? (2)',
    answers: [
      { text: 'Add the configuration extras.cache.config to the file composer.json of your extension', isCorrect: false },
      { text: 'Create a new database table cache_* that can store the data you want to cache', isCorrect: false },
      { text: 'Inject the cache frontend through dependency injection in the file Configuration/Services.yaml of your extension', isCorrect: true },
      { text: 'Register the new cache in the file ext_localconf.php of your extension', isCorrect: true }
    ],
    correctAnswerIndices: [2, 3],
    explanation: 'Two steps: 1) Register in ext_localconf.php: $GLOBALS[\'TYPO3_CONF_VARS\'][\'SYS\'][\'caching\'][\'cacheConfigurations\'][\'myext_cache\'] ??= []. 2) Inject in Services.yaml: cache.myext_cache class FrontendInterface, factory CacheManager getCache. No manual database table creation needed.',
    difficulty: 'hard',
    pdfPage: 167
  },

  {
    category: 'Extension Software Architecture',
    question: 'Which statements about TYPO3\'s Caching Framework are correct? (2)',
    answers: [
      { text: 'The Caching Framework is optional and can be deactivated via TYPO3\'s Install Tool', isCorrect: false },
      { text: 'Running a Redis instance is a mandatory requirement', isCorrect: false },
      { text: 'You can group one or multiple caches and address them as a group to clear caches', isCorrect: true },
      { text: 'The Caching Framework requires special server hardware', isCorrect: false },
      { text: 'The Caching Framework mandates that you use a TYPO3 instance with memcached support', isCorrect: false },
      { text: 'A cache frontend provides functions to store, retrieve, and delete cache data. A cache backend implements the storage engine', isCorrect: true }
    ],
    correctAnswerIndices: [2, 5],
    explanation: 'Caching Framework is mandatory in TYPO3. Cache groups: pages (frontend caches), system (core, assets, l10n, fluid_template, extbase), lowlevel (imagesizes). Frontends provide API (set, get, remove), backends implement storage. Redis/memcached optional, no special hardware needed.',
    difficulty: 'medium',
    pdfPage: 166
  },

  {
    category: 'Extension Software Architecture',
    question: 'Which configuration clears the page cache when a domain object is inserted, changed, or deleted in an Extbase extension? (1)',
    answers: [
      { text: 'The configuration "Clear cache automatically" in the "Behaviour" tab of the page properties', isCorrect: false },
      { text: 'The global TYPO3 configuration $GLOBALS[\'TYPO3_CONF_VARS\'][\'SYS\'][\'caching\'][\'extbase\']', isCorrect: false },
      { text: 'The TypoScript setting config.tx_extbase.persistence.enableAutomaticCacheClearing which is enabled by default', isCorrect: true },
      { text: 'The Page or User TSconfig options.clearCacheCmd which must be explicitly configured', isCorrect: false }
    ],
    correctAnswerIndices: [2],
    explanation: 'Extbase automatic cache clearing: config.tx_extbase.persistence.enableAutomaticCacheClearing = 1 (enabled by default). When domain objects change, Extbase automatically clears page cache to ensure up-to-date data. Page properties and TSconfig options don\'t control this.',
    difficulty: 'medium',
    pdfPage: 174
  }
];
