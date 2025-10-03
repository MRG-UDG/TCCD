import { Question } from '../database';

/**
 * CATEGORY: Building TYPO3 Extensions
 * 
 * This category covers:
 * - Extbase Framework (MVC, Controllers, Models, Repositories)
 * - Domain-Driven Design
 * - Object Persistence
 * - Validation
 * - DataHandler
 * - FlexForms
 * - Hooks and Events
 */
export const buildingExtensionsQuestions: Omit<Question, 'id'>[] = [
  // ============================================
  // EXTBASE - DIRECTORY STRUCTURE
  // ============================================

  {
    category: 'Building TYPO3 Extensions',
    question: 'Which of the following directories are valid according to TYPO3/Extbase\'s naming conventions? (2)',
    answers: [
      { text: 'Custom domain validators should be stored in Classes/Domain/Model/Validator/', isCorrect: false },
      { text: 'Custom domain validators should be stored in Classes/Domain/Validator/', isCorrect: true },
      { text: 'Domain models should be stored in Classes/Domain/Repository/', isCorrect: false },
      { text: 'The documentation should be stored in Docs/', isCorrect: false },
      { text: 'Controllers should be stored in Classes/Controller/', isCorrect: true }
    ],
    correctAnswerIndices: [1, 4],
    explanation: 'Extbase conventions: Controllers in Classes/Controller/, Domain validators in Classes/Domain/Validator/ (not in Model/Validator/), Domain models in Classes/Domain/Model/, Repositories in Classes/Domain/Repository/, Documentation in Documentation/ (not Docs/). Convention over configuration.',
    difficulty: 'medium',
    pdfPage: 182
  },

  {  
    category: 'Building TYPO3 Extensions',
    question: 'Replace "???" in the TypoScript code below to make the value of the FlexForm property settings.foobar available as lib.flexformContent. (1)\n\nlib.flexformContent = CONTENT\nlib.flexformContent {\n    table = tt_content\n    select.pidInList = this\n    renderObj = COA\n    renderObj {\n        10 = TEXT\n        ???\n    }\n}',
    answers: [
      { text: '10.data = flexform : foobar', isCorrect: false },
      { text: '10.data = flexform : pi_flexform:settings.foobar', isCorrect: true },
      { text: '10.data = pi_flexform.settings.foobar', isCorrect: false },
      { text: '10.stdWrap = flexform : settings.foobar', isCorrect: false },
      { text: '10.flexform = settings.foobar', isCorrect: false }
    ],
    correctAnswerIndices: [1],
    explanation: 'Access FlexForm in TypoScript via getText data type: 10.data = flexform : [field].[FlexForm property]. Syntax: 10.data = <key> : <code>. Field in tt_content is pi_flexform. Example: 10.data = flexform : pi_flexform:settings.foobar. CONTENT accesses tt_content, renderObj builds COA, TEXT object uses getText.',
    difficulty: 'hard',
    pdfPage: 255
  },

  {
    category: 'Building TYPO3 Extensions',
    question: 'In which directory of your TYPO3 extension should you store repository class files? (1)',
    answers: [
      { text: 'Classes/Services/Repository/', isCorrect: false },
      { text: 'Classes/Domain/Repository/', isCorrect: true },
      { text: 'Classes/Private/Repository/', isCorrect: false },
      { text: 'Resources/Private/Repository/', isCorrect: false },
      { text: 'Resources/Public/Repository/', isCorrect: false }
    ],
    correctAnswerIndices: [1],
    explanation: 'Repository classes: Classes/Domain/Repository/. Resources/ stores static files: Resources/Private/ (Fluid templates, layouts, partials - need processing), Resources/Public/ (CSS, JS, images, icons - direct access). PHP code belongs in Classes/, not Resources/.',
    difficulty: 'easy',
    pdfPage: 203
  },

  {
    category: 'Building TYPO3 Extensions',
    question: 'In which directory of your TYPO3 extension should you store model class files? (1)',
    answers: [
      { text: 'Classes/Model/', isCorrect: false },
      { text: 'Classes/Public/', isCorrect: false },
      { text: 'Classes/Services/', isCorrect: false },
      { text: 'Classes/Domain/Model/', isCorrect: true },
      { text: 'Classes/Private/Model/', isCorrect: false }
    ],
    correctAnswerIndices: [3],
    explanation: 'Domain model classes: Classes/Domain/Model/. Extbase follows convention over configuration. Path and file names make purpose clear. Example: Classes/Domain/Model/Blog.php for Blog model.',
    difficulty: 'easy',
    pdfPage: 204
  },

  // ============================================
  // EXTBASE - CONTROLLERS
  // ============================================

  {
    category: 'Building TYPO3 Extensions',
    question: 'Which statements about Extbase controllers are correct? (2)',
    answers: [
      { text: 'Extbase controllers are always interfaces', isCorrect: false },
      { text: 'Every controller class must directly extend the base controller TYPO3\\CMS\\Extbase\\Mvc\\Controller\\ActionController', isCorrect: false },
      { text: 'All method names in a controller class must end in ...Action()', isCorrect: false },
      { text: 'The logic implemented in controllers should be kept to a minimum', isCorrect: true },
      { text: 'Controller actions must return an instance of Psr\\Http\\Message\\ResponseInterface', isCorrect: true }
    ],
    correctAnswerIndices: [3, 4],
    explanation: 'Controllers: Not interfaces. Usually extend ActionController but not mandatory (can extend ControllerInterface). Only action methods need ...Action() suffix. Keep controller logic minimal - implement functionality in view (view logic) or model (business logic). Since TYPO3 v12, actions must return ResponseInterface.',
    difficulty: 'medium',
    pdfPage: 183
  },

  {
    category: 'Building TYPO3 Extensions',
    question: 'What do you have to consider if you pass data through arguments to a controller-action method? (2)',
    answers: [
      { text: 'Arguments of the method require proper type declarations or PHPDoc annotations', isCorrect: true },
      { text: 'All variable names of these arguments must end in ...Action', isCorrect: false },
      { text: 'Check and/or sanitize user submitted data for security reasons', isCorrect: true },
      { text: 'Following PSR standards, data types of arguments can only be text strings', isCorrect: false }
    ],
    correctAnswerIndices: [0, 2],
    explanation: 'Controller action arguments need: type declarations or PHPDoc annotations (@param). Always check/sanitize user-submitted data for security. Method names (not variables) end in ...Action(). PSR standards don\'t restrict data types to strings. Can use PSR-7 request object: $this->request->getServerParams()[\'QUERY_STRING\'].',
    difficulty: 'medium',
    pdfPage: 184
  },

  {
    category: 'Building TYPO3 Extensions',
    question: 'When does Extbase automatically invoke the method initializeAction() in your controller? (1)',
    answers: [
      { text: 'Always before actions are invoked, such as the method listAction() for example', isCorrect: true },
      { text: 'Only if the method initializeAction() is explicitly called in the constructor of the controller class', isCorrect: false },
      { text: 'Only if the validation of a domain object passed in the request fails', isCorrect: false },
      { text: 'Never, as the method name is a reserved name and must not be implemented', isCorrect: false }
    ],
    correctAnswerIndices: [0],
    explanation: 'Extbase invokes these methods before action (if they exist): 1) initializeAction(), 2) initialize[ActionName]Action() (e.g., initializeListAction()). Both invoked even if validation fails. Not reserved names. Found in ActionController with empty body. Use for tasks common to all/specific actions.',
    difficulty: 'medium',
    pdfPage: 188
  },

  {
    category: 'Building TYPO3 Extensions',
    question: 'Which methods does Extbase invoke in your controller if a request to the createAction() method is made and the object validation fails? (2)',
    answers: [
      { text: 'The initializeError() method is invoked', isCorrect: false },
      { text: 'The initializeCreateAction() method is invoked', isCorrect: true },
      { text: 'The createAction() method is invoked', isCorrect: false },
      { text: 'The errorAction() method is invoked', isCorrect: true },
      { text: 'The errorValidation() method is invoked', isCorrect: false }
    ],
    correctAnswerIndices: [1, 3],
    explanation: 'If object validation fails: Extbase does NOT invoke target action (createAction). Instead invokes: 1) initializeCreateAction(), 2) errorAction() (for custom error handling). Methods initializeError() and errorValidation() don\'t exist.',
    difficulty: 'medium',
    pdfPage: 190
  },

  {
    category: 'Building TYPO3 Extensions',
    question: 'Replace "???" in the controller-action method below to output the records from the repository in a Fluid template. (1)\n\nuse Psr\\Http\\Message\\ResponseInterface;\n...\npublic function listAction(): ResponseInterface\n{\n    $items = $this->itemRepository->findAll();\n    $this->view->assign(\'items\', $items);\n    ???\n}',
    answers: [
      { text: 'return $this->view->render();', isCorrect: false },
      { text: 'return $this->htmlResponse();', isCorrect: true },
      { text: 'return $items;', isCorrect: false },
      { text: 'return null;', isCorrect: false }
    ],
    correctAnswerIndices: [1],
    explanation: 'Since TYPO3 v12, controller actions must return ResponseInterface (mandatory). Use $this->htmlResponse(). This is shorthand for: $this->responseFactory->createResponse()->withAddedHeader(\'Content-Type\', \'text/html; charset=utf-8\')->withBody($this->streamFactory->createStream($this->view->render())). $this->view->render() returns string, not ResponseInterface.',
    difficulty: 'medium',
    pdfPage: 191
  },

  // ============================================
  // EXTBASE - MVC & DOMAIN MODEL
  // ============================================

  {
    category: 'Building TYPO3 Extensions',
    question: 'Which component of the MVC architecture stores domain objects? (1)',
    answers: [
      { text: 'The controller', isCorrect: false },
      { text: 'The model', isCorrect: false },
      { text: 'The repository', isCorrect: true },
      { text: 'The view', isCorrect: false }
    ],
    correctAnswerIndices: [2],
    explanation: 'MVC components: Controller (control and central processing), Model (implements/describes domain objects with properties), Repository (stores and retrieves persisted domain objects - methods: add(), remove(), update(), findAll(), countAll(), findByUid()), View (renders output). Base class: TYPO3\\CMS\\Extbase\\Persistence\\Repository.',
    difficulty: 'easy',
    pdfPage: 193
  },

  {
    category: 'Building TYPO3 Extensions',
    question: 'You have a domain object named Blog. How should the class name of the repository that deals with the model read? (1)',
    answers: [
      { text: 'BlogRepository', isCorrect: true },
      { text: 'BlogRepo', isCorrect: false },
      { text: 'BlogModel', isCorrect: false },
      { text: 'RepositoryBlog', isCorrect: false }
    ],
    correctAnswerIndices: [0],
    explanation: 'Repository naming convention: [ModelName]Repository. For Blog model: BlogRepository. Full path: Classes/Domain/Repository/BlogRepository.php. Extends TYPO3\\CMS\\Extbase\\Persistence\\Repository. Convention over configuration.',
    difficulty: 'easy',
    pdfPage: 194
  },

  {
    category: 'Building TYPO3 Extensions',
    question: 'What are the relationships between, and the characteristics of, the following classes in Extbase? (2)\n\n• TYPO3\\CMS\\Extbase\\DomainObject\\AbstractEntity\n• TYPO3\\CMS\\Extbase\\DomainObject\\AbstractValueObject\n• TYPO3\\CMS\\Extbase\\DomainObject\\AbstractDomainObject',
    answers: [
      { text: 'These classes are related to domain objects (models)', isCorrect: true },
      { text: 'Controller classes always extend the AbstractDomainObject class', isCorrect: false },
      { text: 'Custom developed model classes must always extend the class AbstractValueObject', isCorrect: false },
      { text: 'Model classes can extend the class AbstractEntity', isCorrect: true },
      { text: 'The AbstractDomainObject class extends the AbstractEntity class', isCorrect: false }
    ],
    correctAnswerIndices: [0, 3],
    explanation: 'Domain object hierarchy: AbstractDomainObject (base) ← AbstractEntity/AbstractValueObject. Custom models typically extend AbstractEntity (or AbstractDomainObject directly). AbstractValueObject marked @internal. Controllers don\'t extend domain objects. Relationship: AbstractEntity extends AbstractDomainObject (not vice versa).',
    difficulty: 'hard',
    pdfPage: 201
  },

  // ============================================
  // EXTBASE - PERSISTENCE
  // ============================================

  {
    category: 'Building TYPO3 Extensions',
    question: 'Which statements about object persistence in Extbase are correct? (2)',
    answers: [
      { text: 'You have to execute the PersistenceManager manually to store newly created objects permanently', isCorrect: false },
      { text: 'You can only persist one object at a time with the PersistenceManager', isCorrect: false },
      { text: 'Extbase persists objects at the end of an action if not explicitly forced earlier', isCorrect: true },
      { text: 'New objects receive a UID once they are persisted by the PersistenceManager', isCorrect: true },
      { text: 'Object persistence always uses a database to store or update objects', isCorrect: false }
    ],
    correctAnswerIndices: [2, 3],
    explanation: 'Persistence: Extbase automatically persists objects at end of action (no manual execution needed). Can force earlier with PersistenceManager->persistAll(). Can persist multiple objects at once. Objects get UID when persisted. Storage not limited to database - can use file system, remote systems, etc.',
    difficulty: 'medium',
    pdfPage: 186
  },

  {
    category: 'Building TYPO3 Extensions',
    question: 'What is the purpose of the file Configuration/Extbase/Persistence/Classes.php? (1)',
    answers: [
      { text: 'The file registers custom model classes', isCorrect: false },
      { text: 'The file defines the database tables that should be created when the extension is installed', isCorrect: false },
      { text: 'The file maps database tables as persistence tables for your models', isCorrect: true },
      { text: 'The file contains a list of database tables that should be used to store domain model objects', isCorrect: false }
    ],
    correctAnswerIndices: [2],
    explanation: 'Configuration/Extbase/Persistence/Classes.php overrides automatic Extbase model-to-table mapping. Use case: map model to existing table (e.g., ClubMembers model to fe_users table). Define: tableName, recordType, properties fieldName mapping. Extbase auto-maps by convention; this file overrides that.',
    difficulty: 'medium',
    pdfPage: 188
  },

  // ============================================
  // DATAHANDLER
  // ============================================

  {
    category: 'Building TYPO3 Extensions',
    question: 'You want to create new page records through an extension that runs in the backend context. What is the right approach to achieve this? (1)',
    answers: [
      { text: 'Add the page properties (title, description, etc.) to the global TCA and clear the TYPO3 caches to instruct TYPO3 to create the records in the database', isCorrect: false },
      { text: 'Store the required SQL commands in a file ext_tables.sql and trigger the database update wizard under Admin Tools → Maintenance', isCorrect: false },
      { text: 'Write and execute SQL commands to create the new page records in the database through TYPO3\'s Query Builder', isCorrect: false },
      { text: 'Use the TYPO3 DataHandler ("TYPO3 Core Engine") to create the page records', isCorrect: true },
      { text: 'Use the Registry API to register the pages in the TYPO3 Core', isCorrect: false }
    ],
    correctAnswerIndices: [3],
    explanation: 'Use DataHandler (formerly TCEmain) to create records in backend context. Manages database operations and evaluates user permissions. Requirements: properly configured TCA, backend context. TCA defines structure, ext_tables.sql defines schema - neither creates data. DataHandler has two categories: Data (write), Commands (copy/move/delete).',
    difficulty: 'medium',
    pdfPage: 264
  },

  {
    category: 'Building TYPO3 Extensions',
    question: 'You want to create a new page record through the TYPO3 DataHandler. Which statements about the following code snippet are correct? (1)\n\nuse TYPO3\\CMS\\Core\\DataHandling\\DataHandler;\nuse TYPO3\\CMS\\Core\\Utility\\GeneralUtility;\nuse TYPO3\\CMS\\Core\\Utility\\StringUtility;\n...\n$dataHandler = GeneralUtility::makeInstance(DataHandler::class);\n$uid = StringUtility::getUniqueId(\'NEW\');\n$data = [\n  \'pages\' => [\n    $uid => [\n      \'title\' => \'The Meaning of Life\',\n      \'pid\' => \'42\'\n    ]\n  ]\n];\n$cmd = [];\n$dataHandler->start($data, $cmd);\n$dataHandler->process_datamap();\n$dataHandler->process_cmdmap();',
    answers: [
      { text: 'The code is faulty as the array $cmd must not be empty', isCorrect: false },
      { text: 'The code is faulty as the variable $uid must be an integer', isCorrect: false },
      { text: 'The code is faulty as the mandatory key slug is required in the array $data[\'pages\'][$uid]', isCorrect: false },
      { text: 'The function call process_cmdmap() in the last line is unnecessary and can be removed', isCorrect: true }
    ],
    correctAnswerIndices: [3],
    explanation: 'Code is valid. $cmd can be empty when creating records. Use StringUtility::getUniqueId(\'NEW\') for auto-increment IDs (not integer). TYPO3 auto-generates slugs. Structure: $data[tablename][uid][fieldname] = value. process_cmdmap() unnecessary when $cmd empty. start() prepares, process_datamap() executes data operations, process_cmdmap() executes commands.',
    difficulty: 'hard',
    pdfPage: 265
  },

  {
    category: 'Building TYPO3 Extensions',
    question: 'Which function calls clear TYPO3\'s page cache through a DataHandler? (2)',
    answers: [
      { text: '$dataHandler->clearPageCache([\'uid\' => 23]);', isCorrect: false },
      { text: '$dataHandler->process_datamap([\'cache\' => \'pages\']);', isCorrect: false },
      { text: '$dataHandler->process_cmdmap([\'cache\' => \'pages\']);', isCorrect: false },
      { text: '$dataHandler->clear_cacheCmd(\'pages\');', isCorrect: true },
      { text: '$dataHandler->clear_cacheCmd(23);', isCorrect: true }
    ],
    correctAnswerIndices: [3, 4],
    explanation: 'Use $dataHandler->clear_cacheCmd($cacheCmd). Parameter options: integer (page ID - clears specific page), \'pages\' (clears all cache_pages), \'all\' (clears all cache tables: cache_pages, cache_pagesection, cache_hash). clearPageCache() doesn\'t exist. process_datamap/process_cmdmap not for cache clearing.',
    difficulty: 'medium',
    pdfPage: 267
  },

  {
    category: 'Building TYPO3 Extensions',
    question: 'Which statement about hooks provided by the TYPO3 DataHandler is correct? (2)',
    answers: [
      { text: 'You can leverage TYPO3 DataHandler hooks to manipulate data before TYPO3 stores them in the database', isCorrect: true },
      { text: 'You can leverage TYPO3 DataHandler hooks to invoke a custom function after the DataHandler cleared caches', isCorrect: true },
      { text: 'The speciality of the TYPO3 Datahandler is that hooks can only by used the TYPO3 Core', isCorrect: false },
      { text: 'The Datahandler does not provide any hooks, only PSR-14 Events', isCorrect: false }
    ],
    correctAnswerIndices: [0, 1],
    explanation: 'DataHandler hooks: checkFlexFormValue, checkModifyAccessList, clearCachePostProc, clearPageCacheEval, moveRecordClass, processCmdmapClass, processDatamapClass, processTranslateToClass. Available to all extensions (not just Core). Can manipulate data before storage (processCmdmapClass, processDatamapClass) and execute functions after cache clearing. Only one PSR-14 event: EnrichPasswordValidationContextDataEvent.',
    difficulty: 'medium',
    pdfPage: 268
  },

  // ============================================
  // FLEXFORMS
  // ============================================

  {
    category: 'Building TYPO3 Extensions',
    question: 'What should you consider when adding multiple instances of an extension plugin to a page in the TYPO3 backend? (1)',
    answers: [
      { text: 'A plugin can only be used once on a page', isCorrect: false },
      { text: 'Each plugin can be configured individually by using TypoScript', isCorrect: false },
      { text: 'Each plugin can be configured individually by using its own FlexForm', isCorrect: true },
      { text: 'Each plugin can be configured individually by storing the configuration in the Site Configuration (file: sites/<site>/config.yaml)', isCorrect: false },
      { text: 'A unique identifier must be configured in the content element\'s properties to distinguish between each plugin', isCorrect: false }
    ],
    correctAnswerIndices: [2],
    explanation: 'FlexForms allow individual configuration per content element. TypoScript applies page-wide (can\'t distinguish between plugin instances). Site configuration applies site-wide. No unique identifier needed. FlexForms stored in database (tt_content.pi_flexform). Key advantage: content-by-content configuration vs page-by-page.',
    difficulty: 'medium',
    pdfPage: 247
  },

  {
    category: 'Building TYPO3 Extensions',
    question: 'Which statements about FlexForms are correct? (3)',
    answers: [
      { text: 'FlexForms are XML files, typically stored in Configuration/FlexForms/ of your extension', isCorrect: true },
      { text: 'FlexForms let backend users build flexible forms that can be displayed in the frontend', isCorrect: false },
      { text: 'Administrator privileges are required to access FlexForm input fields in the backend', isCorrect: false },
      { text: 'Configurations made with FlexForms are stored in the database', isCorrect: true },
      { text: 'If multiple instances of an extension\'s plugin are used on the same page, FlexForms allow individual configurations per extension', isCorrect: true },
      { text: 'The system extension "Form" must be installed for FlexForms to work', isCorrect: false }
    ],
    correctAnswerIndices: [0, 3, 4],
    explanation: 'FlexForms: XML files in Configuration/FlexForms/, configure plugins (not build frontend forms), data stored in tt_content.pi_flexform, allow per-content-element configuration, accessible to all backend users with content element permissions (not just admins). Don\'t require Form extension. Key advantages: individual plugin configurations, accessible to non-admin users.',
    difficulty: 'medium',
    pdfPage: 248
  },

  {
    category: 'Building TYPO3 Extensions',
    question: 'Which statements about TYPO3\'s "T3DataStructure" are correct? (2)',
    answers: [
      { text: 'FlexForms use the T3DataStructure', isCorrect: true },
      { text: 'The T3DataStructure uses the XML format', isCorrect: true },
      { text: 'The T3DataStructure uses the Yaml format', isCorrect: false },
      { text: 'Files following TYPO3\'s T3DataStructure convention must be gzip compressed', isCorrect: false },
      { text: 'The Composer package "typo3/cms-datastructure" must be installed to support T3DataStructure', isCorrect: false }
    ],
    correctAnswerIndices: [0, 1],
    explanation: 'T3DataStructure: Hierarchical data structure in XML format. Used by FlexForms. Structure: <T3DataStructure><sheets><sDEF><ROOT><type>array</type><el>...</el></ROOT></sDEF></sheets>. Not Yaml, not gzip compressed, no special Composer package needed.',
    difficulty: 'medium',
    pdfPage: 251
  },

  {
    category: 'Building TYPO3 Extensions',
    question: 'Which statements about TYPO3\'s "T3DataStructure" are correct? (2)',
    answers: [
      { text: 'You can localize data structures by creating copies of the XML file, for example de.FlexForm.xml for German and fr.FlexForm.xml for French', isCorrect: false },
      { text: 'You can store "sheets" in separate files and reference them in the main data structure', isCorrect: true },
      { text: 'You can use variables such as {sheet.title} in the "T3DataStructure"', isCorrect: false },
      { text: 'The TYPO3 Core offers functions to work with "T3DataStructure" data structures out of the box', isCorrect: true }
    ],
    correctAnswerIndices: [1, 3],
    explanation: 'T3DataStructure: Can store sheets in separate files and reference them (<sDEF>EXT:my_extension/Configuration/FlexForms/sheets/default.xml</sDEF>). Core functions: GeneralUtility::xml2array(), GeneralUtility::array2xml(), FlexFormTools class. Localize via XLIFF language files (not XML copies). Variables not supported out of the box.',
    difficulty: 'hard',
    pdfPage: 253
  },

  {
    category: 'Building TYPO3 Extensions',
    question: 'Which method can you use to access FlexForm data in a controller of your Extbase extension? (1)',
    answers: [
      { text: '$this->flexform', isCorrect: false },
      { text: '$flexform', isCorrect: false },
      { text: '$this->flexsettings', isCorrect: false },
      { text: '$this->settings', isCorrect: true },
      { text: '$settings', isCorrect: false }
    ],
    correctAnswerIndices: [3],
    explanation: 'In Extbase controllers, access FlexForm data via $this->settings. Extbase automatically makes FlexForm configuration available. Example: FlexForm field settings.colour → access as $this->settings[\'colour\']. No manual parsing needed. TypoScript applies page-wide, FlexForms per content element.',
    difficulty: 'easy',
    pdfPage: 257
  },

  {
    category: 'Building TYPO3 Extensions',
    question: 'What does the CLI command cleanup:flexforms do? (1)',
    answers: [
      { text: 'The command cleans up FlexForm definition XML files by removing white-spaces and unused elements', isCorrect: false },
      { text: 'The command updates database records that have a FlexForm field and a mismatch between the XML data and the data structure', isCorrect: true },
      { text: 'The command validates all FlexForm XML files and reports syntax errors', isCorrect: false },
      { text: 'The command cleans up all form submissions made by the forms in the frontend by deleting orphaned/abandoned records', isCorrect: false }
    ],
    correctAnswerIndices: [1],
    explanation: 'cleanup:flexforms fixes mismatches between FlexForm XML data in database and current data structures (e.g., when switching plugins). Scenario: change plugin in content element → old FlexForm data doesn\'t match new plugin. Options: --dry-run (preview), --pid (limit pages), --depth (traversal depth). Doesn\'t validate XML or clean form submissions.',
    difficulty: 'medium',
    pdfPage: 262
  }
];
