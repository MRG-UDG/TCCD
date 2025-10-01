import { Question } from '../database';

/**
 * CATEGORY: TypoScript & Configuration
 * 
 * This category covers:
 * - TypoScript Basics
 * - Content Objects (TEXT, COA, CONTENT, FLUIDTEMPLATE, EXTBASEPLUGIN)
 * - getText Data Type
 * - Plugin Configuration
 * - FlexForm Integration with TypoScript
 */
export const typoscriptQuestions: Omit<Question, 'id'>[] = [
  // ============================================
  // TYPOSCRIPT & FLEXFORMS
  // ============================================

  {
    category: 'TypoScript',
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

  // ============================================
  // PLUGIN CONFIGURATION
  // ============================================

  {
    category: 'TypoScript',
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
  }
];
