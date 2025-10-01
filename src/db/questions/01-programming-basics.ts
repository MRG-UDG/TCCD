import { Question } from '../database';

/**
 * CATEGORY: Programming Basics
 * 
 * This category covers:
 * - PHP Basics (Namespaces, Type Declarations, Data Types)
 * - Coding Standards (TYPO3 CGL, PSR Standards)
 * - Semantic Versioning
 * - Software Quality
 */
export const programmingBasicsQuestions: Omit<Question, 'id'>[] = [
  // ============================================
  // PHP BASICS
  // ============================================

  {
    category: 'Programming Basics',
    question: 'What is a valid PHP namespace for TYPO3 extensions? (1)',
    answers: [
      { text: '\\typo3\\MyExtension', isCorrect: false },
      { text: '\\TYPO3\\CMS\\MyExtension', isCorrect: false },
      { text: '\\VendorName\\MyExtension', isCorrect: true },
      { text: '\\vendor_name\\my_extension', isCorrect: false },
      { text: '\\AwesomeNerds\\my_extension', isCorrect: false }
    ],
    correctAnswerIndices: [2],
    explanation: 'TYPO3 namespace structure: \\VendorName\\PackageName\\Category\\ClassName. VendorName must be UpperCamelCase (e.g., JohnSmith, AwesomeNerds). PackageName is the extension key in UpperCamelCase (my_extension becomes MyExtension). The namespace \\TYPO3\\CMS is reserved for TYPO3 Core only.',
    difficulty: 'easy',
    pdfPage: 3
  },

  {
    category: 'Programming Basics',
    question: 'What are "return type declarations" in PHP? (1)',
    answers: [
      { text: 'They declare the type of an extension, e.g. "frontend plugin" or "backend module"', isCorrect: false },
      { text: 'They specify how many methods a PHP class may contain', isCorrect: false },
      { text: 'They specify the maximum time allowed to return an object', isCorrect: false },
      { text: 'They specify the type of the value that is returned from a function or method', isCorrect: true }
    ],
    correctAnswerIndices: [3],
    explanation: 'Return type declarations (introduced in PHP 7.0) specify the type of value returned from a function. Example: function sum(int $var1, int $var2): int { return $var1 + $var2; }. If a function returns a different type, an exception is thrown.',
    difficulty: 'easy',
    pdfPage: 4
  },

  {
    category: 'Programming Basics',
    question: 'What is the correct return type declaration of the following function to allow integer and null values? (1)\n\nfunction sum(bool $toggle, int $amount)\n{\n    if ($toggle === true) {\n        return null;\n    }\n    return $amount;\n}',
    answers: [
      { text: 'function sum(bool $toggle, int $amount): int', isCorrect: false },
      { text: 'function sum(bool $toggle, int $amount): null', isCorrect: false },
      { text: 'function sum(bool $toggle, int $amount): int,null', isCorrect: false },
      { text: 'function sum(bool $toggle, int $amount): !int', isCorrect: false },
      { text: 'function sum(bool $toggle, int $amount): ?int', isCorrect: true },
      { text: 'This is not possible as you can only return one data type, either integer or null', isCorrect: false }
    ],
    correctAnswerIndices: [4],
    explanation: 'Nullable type declarations (PHP 7.1+) use a question mark prefix: ?int allows both integer and null. Since PHP 8.0, you can also use union types: int|null is functionally equivalent to ?int.',
    difficulty: 'medium',
    pdfPage: 5
  },

  {
    category: 'Programming Basics',
    question: 'What is the purpose of the "strict mode" in PHP and how do you enable it? (2)',
    answers: [
      { text: 'The strict mode ensures that a variable passed to a function must exactly be of the declared type', isCorrect: true },
      { text: 'The strict mode allows developers to restrict access to class properties', isCorrect: false },
      { text: 'With the strict mode enabled, all class names must be written in lowerCamelCase', isCorrect: false },
      { text: 'The strict mode can be enabled and disabled in the TYPO3 Install Tool as required', isCorrect: false },
      { text: 'The strict mode can be enabled by adding the line declare(strict_types=1); at the top of the PHP file', isCorrect: true }
    ],
    correctAnswerIndices: [0, 4],
    explanation: 'Strict mode (PHP 7+) is set per-file with declare(strict_types=1); at the very top (even before namespaces). It ensures function calls strictly adhere to type specifications, otherwise a TypeError is thrown. Without strict mode (default), PHP casts types automatically. Example: sum(12.3, "4.5") fails with strict mode.',
    difficulty: 'medium',
    pdfPage: 6
  },

  {
    category: 'Programming Basics',
    question: 'Which of the following data types exist in PHP? (2)',
    answers: [
      { text: 'double', isCorrect: false },
      { text: 'bool', isCorrect: true },
      { text: 'void', isCorrect: false },
      { text: 'array', isCorrect: true },
      { text: 'numeric', isCorrect: false }
    ],
    correctAnswerIndices: [1, 3],
    explanation: 'Valid PHP data types include: bool (boolean - true/false), array (ordered map associating values to keys), int, float, string, object, resource, null. Data types "double", "numeric", and "void" do not exist in PHP. Note: void is commonly used as a return type for functions that don\'t return anything, but it\'s not a data type.',
    difficulty: 'easy',
    pdfPage: 8
  },

  {
    category: 'Programming Basics',
    question: 'Which data type should you use to store the numeric value 3.1415? (1)',
    answers: [
      { text: 'decimal', isCorrect: false },
      { text: 'int', isCorrect: false },
      { text: 'float', isCorrect: true },
      { text: 'string', isCorrect: false }
    ],
    correctAnswerIndices: [2],
    explanation: 'Use float (also known as "floats", "doubles", or "real numbers") for numbers with decimal points like 3.1415. int is for whole numbers only. "decimal" doesn\'t exist in PHP. While you can store it as string, this is not best practice. Warning: Never trust floating point results to the last digit due to precision limitations. Don\'t use float for currencies due to rounding errors.',
    difficulty: 'easy',
    pdfPage: 9
  },

  // ============================================
  // CODING STANDARDS
  // ============================================

  {
    category: 'Programming Basics',
    question: 'Which standards should you follow when you develop TYPO3 extensions or contribute to the TYPO3 Core? (2)',
    answers: [
      { text: 'PHP coding guidelines, as outlined in the TYPO3 documentation, are loosely based on the PSR-12 standard', isCorrect: true },
      { text: 'PHP coding guidelines, as outlined in the PEP-8 style guide', isCorrect: false },
      { text: 'Colour theme guidelines for your IDE', isCorrect: false },
      { text: 'The X-Mas Standard Policy when writing XLIFF language files', isCorrect: false },
      { text: 'The Airbnb JavaScript Style Guide should be used for JavaScript files', isCorrect: true },
      { text: 'As TYPO3 is open-source software, the YAML specification prohibits the usage of any guidelines for YAML files', isCorrect: false }
    ],
    correctAnswerIndices: [0, 4],
    explanation: 'TYPO3 has coding guidelines for: PHP (based on PSR-12), JavaScript (Airbnb Style Guide), TypeScript, TypoScript, TSconfig, XLIFF, YAML, and reStructuredText. These are mandatory for Core contributions and recommended for extensions. Automated tests enforce Core compliance. PEP-8 is for Python, not TYPO3.',
    difficulty: 'medium',
    pdfPage: 11
  },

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
    difficulty: 'medium',
    pdfPage: 12
  },

  // ============================================
  // SEMANTIC VERSIONING
  // ============================================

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
    difficulty: 'easy',
    pdfPage: 19
  },

  {
    category: 'Programming Basics',
    question: 'What do semantic version numbers indicate? (2)',
    answers: [
      { text: 'A version starting with "0." indicates that the code is still in development', isCorrect: true },
      { text: 'A version starting with "9." indicates the end of life for the code', isCorrect: false },
      { text: 'A bug fix release contains only one bug fix between two versions', isCorrect: false },
      { text: 'An increase of the major version indicates incompatible API changes', isCorrect: true },
      { text: 'The extension state (alpha, beta, stable) can be determined by the version number', isCorrect: false },
      { text: 'A bug fix release can contain more than one bug fix', isCorrect: false }
    ],
    correctAnswerIndices: [0, 3],
    explanation: 'Major version "0" (0.x.x) indicates initial development where anything may change. Major version increase signals incompatible API changes. Bug fix releases can contain multiple fixes. Version numbers don\'t indicate extension state (alpha/beta/stable) or end-of-life.',
    difficulty: 'medium',
    pdfPage: 21
  }
];
