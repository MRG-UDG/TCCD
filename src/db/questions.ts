import { Question } from './database';

export const questions: Omit<Question, 'id'>[] = [
  // Programming Basics - Semantic Versioning
  {
    category: 'Programming Basics',
    question: 'Which of the following statements about semantic versioning are correct? (3)',
    answers: [
      { text: 'The first number is called the major version (e.g. "1" in version 1.5.2)', isCorrect: true },
      { text: 'The second number is called the minor version (e.g. "5" in version 1.5.2)', isCorrect: true },
      { text: 'The third number is called the minor version (e.g. "2" in version 1.5.2)', isCorrect: false },
      { text: 'The last number is only increased between releases if the new version is a security update', isCorrect: false },
      { text: 'The last number is called the bug fix or patch version (e.g. "2" in version 1.5.2)', isCorrect: true },
      { text: 'Security releases always show four numbers as the version string (e.g. 1.5.2.1)', isCorrect: false }
    ],
    correctAnswerIndices: [0, 1, 4],
    explanation: 'Semantic versions consist of three numbers: major.minor.patch. Major version indicates incompatible API changes. Minor version adds new functionality in a backwards-compatible manner. Patch/bug fix version is for backwards-compatible bug fixes or security updates.',
    difficulty: 'easy'
  },

  // Programming Basics - Coding Standards
  {
    category: 'Programming Basics',
    question: 'Which of the following PHP coding rules apply to TYPO3? (3)',
    answers: [
      { text: 'The maximum length of a PHP line must not exceed 80 characters', isCorrect: false },
      { text: 'PHP code must use four spaces for indenting', isCorrect: true },
      { text: 'PHP code must use tab characters for indenting', isCorrect: false },
      { text: 'A PHP file must start with the PHP tag <?php', isCorrect: true },
      { text: 'A PHP file must end with a closing PHP tag ?> in the last line', isCorrect: false },
      { text: 'Lines must not end in one or multiple spaces', isCorrect: true }
    ],
    correctAnswerIndices: [1, 3, 5],
    explanation: 'TYPO3 coding guidelines follow PSR-12: Use 4 spaces for indenting (not tabs), lines should be about 130 characters max, files must start with <?php tag, no closing ?> tags at end of files, and no trailing spaces on lines.',
    difficulty: 'medium'
  },

  // General TYPO3 Knowledge - Terminology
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
    explanation: 'TCA stands for Table Configuration Array. It is a layer on top of the database tables and an important component of the TYPO3 architecture that defines how database tables appear and behave in the TYPO3 backend.',
    difficulty: 'easy'
  },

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
    explanation: 'DBAL stands for Database Abstraction Layer. It is an application programming interface which unifies the communication between a computer application and databases. TYPO3 uses the Doctrine DBAL.',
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
    difficulty: 'easy'
  },

  // Version Control - Git Basics
  {
    category: 'Version Control',
    question: 'Which command do you use to initialize a new Git repository? (1)',
    answers: [
      { text: 'git repo', isCorrect: false },
      { text: 'git create-project', isCorrect: false },
      { text: 'git init', isCorrect: true },
      { text: 'git new', isCorrect: false }
    ],
    correctAnswerIndices: [2],
    explanation: 'The git init command creates an empty Git repository or re-initializes an existing one.',
    difficulty: 'easy'
  },

  // TYPO3 Core Architecture - Flash Messages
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
    explanation: 'If the severity level is not explicitly set, the default is "ok" state. HTML code cannot be used in Flash Message body or headline - the text is shown "as is" with HTML tags visible.',
    difficulty: 'medium'
  },

  // Building TYPO3 Extensions - Extbase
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
    explanation: 'If object validation fails, Extbase does not invoke the target action (createAction). Instead, it invokes initializeCreateAction() and errorAction() methods, allowing for custom error handling.',
    difficulty: 'medium'
  },

  {
    category: 'Building TYPO3 Extensions',
    question: 'Replace "???" in the controller-action method below to output the records from the repository in a Fluid template. (1)\n\npublic function listAction(): ResponseInterface\n{\n    $items = $this->itemRepository->findAll();\n    $this->view->assign(\'items\', $items);\n    ???\n}',
    answers: [
      { text: 'return $this->view->render();', isCorrect: false },
      { text: 'return $this->htmlResponse();', isCorrect: true },
      { text: 'return $items;', isCorrect: false },
      { text: 'return null;', isCorrect: false }
    ],
    correctAnswerIndices: [1],
    explanation: 'Since TYPO3 v12, controller actions must return an instance of ResponseInterface. The htmlResponse() method provides the proper response object.',
    difficulty: 'medium'
  },

  // Templating - Fluid Basics
  {
    category: 'Templating and Outputs',
    question: 'What is a key feature and typical characteristic of TYPO3 Fluid? (1)',
    answers: [
      { text: 'TYPO3 Fluid requires a web server such as Apache or Nginx to render HTML templates', isCorrect: false },
      { text: 'The three key features of Fluid are: security, extensibility, and XML/HTML conformity', isCorrect: true },
      { text: 'TYPO3 Fluid is shipped with the PHP framework "Symfony"', isCorrect: false },
      { text: 'As TYPO3 Fluid is independent from TYPO3 CMS, you can remove Fluid from the TYPO3 Core', isCorrect: false }
    ],
    correctAnswerIndices: [1],
    explanation: 'Fluid\'s three key features are: Security (automatic escaping to prevent XSS), Extensibility (custom ViewHelpers via PHP), and XML/HTML conformity (works as slim superset of HTML).',
    difficulty: 'easy'
  },

  {
    category: 'Templating and Outputs',
    question: 'What is the inline notation of the following code in a Fluid template? (1)\n\n<f:if condition="{foo}">\n    <f:then>yes</f:then>\n    <f:else>no</f:else>\n</f:if>',
    answers: [
      { text: '{f:if(condition: \'{foo}\', then: \'yes\', else: \'no\')}', isCorrect: true },
      { text: '{f:if(condition: \'{foo}\' ? \'yes\' : \'no\')}', isCorrect: false },
      { text: '{f:if(condition="{foo}", then="yes"\', else="no")}', isCorrect: false },
      { text: '{f:if(\'{foo}\') then {\'yes\'} else {\'no\')}}', isCorrect: false }
    ],
    correctAnswerIndices: [0],
    explanation: 'The correct inline notation for the If-ViewHelper uses the syntax: {f:if(condition: \'{variable}\', then: \'value1\', else: \'value2\')}',
    difficulty: 'medium'
  },

  {
    category: 'Templating and Outputs',
    question: 'What is the output of the following code in a Fluid template? (1)\n\n<f:variable name="number" value="5" />\n<f:if condition="{number} % 2">foobar</f:if>',
    answers: [
      { text: 'Nothing is shown', isCorrect: false },
      { text: 'An error is shown', isCorrect: false },
      { text: 'The text "foobar" is shown', isCorrect: true },
      { text: 'The value 2.5 is shown', isCorrect: false }
    ],
    correctAnswerIndices: [2],
    explanation: 'The % operator performs a modulo operation. "5 mod 2" equals 1, so the condition is met and "foobar" is shown. Modulo is useful for determining odd/even numbers.',
    difficulty: 'medium'
  },

  {
    category: 'Templating and Outputs',
    question: 'What is the output of the following Fluid template code? (1)\n\n<f:for each="{coffee: \'black\', milk: \'white\', cocoa: \'brown\'}" key="drink" as="colour">\n    {drink} is {colour}.\n</f:for>',
    answers: [
      { text: 'drink is colour.', isCorrect: false },
      { text: 'colour is drink.', isCorrect: false },
      { text: 'coffee milk cocoa is black white brown.', isCorrect: false },
      { text: 'black is coffee. white is milk. brown is cocoa.', isCorrect: false },
      { text: 'coffee is black. milk is white. cocoa is brown.', isCorrect: true }
    ],
    correctAnswerIndices: [4],
    explanation: 'The For-ViewHelper iterates over the array, assigning keys to "drink" and values to "colour". It outputs: "coffee is black. milk is white. cocoa is brown."',
    difficulty: 'easy'
  },

  // Templating - ViewHelper Development
  {
    category: 'Templating and Outputs',
    question: 'Which statements about custom developed ViewHelpers are correct? (3)',
    answers: [
      { text: 'TYPO3/Fluid automatically sanitizes attribute values to prevent cross-site scripting by default', isCorrect: false },
      { text: 'TYPO3/Fluid automatically escapes the ViewHelpers\' output to prevent cross-site scripting by default', isCorrect: true },
      { text: 'Every ViewHelper is a PHP class', isCorrect: true },
      { text: 'ViewHelpers should be stored in the fileadmin/vhs/ directory', isCorrect: false },
      { text: 'The method renderStatic() is the only method available to render content', isCorrect: false },
      { text: 'ViewHelpers that create HTML/XML tags can extend the base class \\TYPO3Fluid\\Fluid\\Core\\ViewHelper\\AbstractTagBasedViewHelper', isCorrect: true }
    ],
    correctAnswerIndices: [1, 2, 5],
    explanation: 'ViewHelpers are PHP classes. TYPO3 applies htmlspecialchars() to ViewHelper output by default (can be disabled via $escapeOutput). ViewHelpers belong in extension directories, not fileadmin. Tag-based ViewHelpers can extend AbstractTagBasedViewHelper.',
    difficulty: 'medium'
  }
];
