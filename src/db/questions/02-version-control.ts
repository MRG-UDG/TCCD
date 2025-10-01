import { Question } from '../database';

/**
 * CATEGORY: Version Control & Package Management
 * 
 * This category covers:
 * - Git Basics (init, clone, pull, push, commit, log, branches, merge conflicts)
 * - Composer Basics (require, install, update, dependencies, autoloading)
 */
export const versionControlQuestions: Omit<Question, 'id'>[] = [
  // ============================================
  // GIT BASICS
  // ============================================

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
    explanation: 'The git init command creates an empty Git repository or re-initializes an existing one. This is an elementary Git action that every developer should know.',
    difficulty: 'easy',
    pdfPage: 25
  },

  {
    category: 'Version Control',
    question: 'Which command do you use to list the history of a Git repository that you cloned to your local machine? (1)',
    answers: [
      { text: 'git history', isCorrect: false },
      { text: 'git log', isCorrect: true },
      { text: 'git list', isCorrect: false },
      { text: 'git help', isCorrect: false }
    ],
    correctAnswerIndices: [1],
    explanation: 'The git log command lists the history of a Git repository. Use git log -1 to show only the last commit, or git log --pretty=oneline to show commit summaries. You can also show specific commits by ID: git log 106b0b0e17 -1.',
    difficulty: 'easy',
    pdfPage: 26
  },

  {
    category: 'Version Control',
    question: 'Which commands are valid Git commands? (3)',
    answers: [
      { text: 'git pull', isCorrect: true },
      { text: 'git destroy', isCorrect: false },
      { text: 'git install', isCorrect: false },
      { text: 'git commit', isCorrect: true },
      { text: 'git push', isCorrect: true },
      { text: 'git remove', isCorrect: false }
    ],
    correctAnswerIndices: [0, 3, 4],
    explanation: 'Common Git commands include: add, branch, checkout, clone, commit, diff, fetch, init, log, merge, mv, pull, push, reset, rm, status, switch, tag. Commands like destroy, install, and remove don\'t exist in Git. Use git help to list common commands or git help --all for all available commands.',
    difficulty: 'easy',
    pdfPage: 27
  },

  {
    category: 'Version Control',
    question: 'When you pull the latest code changes from a remote repository, Git outputs the following error. What does this error mean? (1)\n\nAuto-merging README.md\nCONFLICT (content): Merge conflict in README.md\nAutomatic merge failed; fix conflicts and then commit the result.',
    answers: [
      { text: 'This is a well-known bug in Git which requires an update to the latest version', isCorrect: false },
      { text: 'You don\'t have access to the remote Git repository server', isCorrect: false },
      { text: 'You haven\'t configured a valid email address which results in a conflict', isCorrect: false },
      { text: 'You haven\'t purchased a Git licence or the licence has expired', isCorrect: false },
      { text: 'Git is unable to automatically resolve code differences and manual intervention is required', isCorrect: true }
    ],
    correctAnswerIndices: [4],
    explanation: 'This is a merge conflict. Git can\'t automatically resolve code differences when: two developers changed the same lines in a file, or one developer deleted a file while another modified it. Git is free and open-source (GPL v2.0), requires no license, and this is not a bug. Merge conflicts require manual resolution.',
    difficulty: 'medium',
    pdfPage: 28
  },

  {
    category: 'Version Control',
    question: 'How do you resolve a merge conflict in Git? (1)',
    answers: [
      { text: 'The Git command "git --force merge" resolves merge conflicts automatically', isCorrect: false },
      { text: 'Edit the files that cause the conflict and commit the changes', isCorrect: true },
      { text: 'Ask the developer who caused the conflict to undo their changes', isCorrect: false },
      { text: 'Delete the local repository and clone it again from the remote server', isCorrect: false }
    ],
    correctAnswerIndices: [1],
    explanation: 'Merge conflicts must be resolved manually by editing the files. Look for conflict dividers: content between <<<<<<< and ======= is from current branch, content between ======= and >>>>>>> is from the branch being merged. Edit the file to resolve conflicts, then commit. Only a human can decide how to properly merge the changes.',
    difficulty: 'medium',
    pdfPage: 29
  },

  // ============================================
  // COMPOSER BASICS
  // ============================================

  {
    category: 'Version Control',
    question: 'The Extension Manager in the TYPO3 backend shows a note that the system is set to composer mode. What does this mean? (1)',
    answers: [
      { text: 'You\'re running a development version of TYPO3 that should not be used in production', isCorrect: false },
      { text: 'The TYPO3 instance automatically downloads and installs security updates if available', isCorrect: false },
      { text: 'You can manually upload extensions through the Extension Manager in the TYPO3 backend', isCorrect: false },
      { text: 'You can not download or delete TYPO3 extensions using the Extension Manager', isCorrect: true }
    ],
    correctAnswerIndices: [3],
    explanation: 'When using Composer, the Extension Manager can\'t be used to upload, download, or delete TYPO3 extensions. Composer manages extensions via command line. Composer setup is the recommended method for TYPO3 today and can be used in production.',
    difficulty: 'easy',
    pdfPage: 31
  },

  {
    category: 'Version Control',
    question: 'How can you make sure that a Composer package with a specific version does not get updated when you run the composer update command? (1)',
    answers: [
      { text: 'By adding a file DO_NOT_UPDATE to the extension directory', isCorrect: false },
      { text: 'By adding the Composer namespace of the extension to the update-lock property in the composer.json file', isCorrect: false },
      { text: 'By setting the exact version number with the composer require command', isCorrect: true },
      { text: 'This is not possible, because composer update always forces updates', isCorrect: false }
    ],
    correctAnswerIndices: [2],
    explanation: 'Pin a specific version by setting it exactly: composer require vendorname/my-extension:1.2.3. Even if new versions are released (e.g., 1.2.4), composer update won\'t install them. Warning: This also excludes security updates. The update-lock property doesn\'t exist in composer.json.',
    difficulty: 'medium',
    pdfPage: 38
  },

  {
    category: 'Version Control',
    question: 'How do you install version 10.0.1 of the "News" extension (Composer namespace "georgringer/news") as a new extension in an existing TYPO3 instance using Composer, assuming that you have not added this package as a requirement yet? (1)',
    answers: [
      { text: 'composer install georgringer/news:10.0.1', isCorrect: false },
      { text: 'composer install georgringer/news --version 10.0.1', isCorrect: false },
      { text: 'composer require georgringer/news/10.0.1', isCorrect: false },
      { text: 'composer require georgringer/news:10.0.1', isCorrect: true },
      { text: 'composer require --version=10.0.1 --vendor=georgringer news', isCorrect: false }
    ],
    correctAnswerIndices: [3],
    explanation: 'The composer require command adds required packages to composer.json and installs them. The install command only installs packages already listed in composer.json. Use colon (:) to specify version, not slash (/). If no version is specified, Composer chooses a suitable version.',
    difficulty: 'easy',
    pdfPage: 39
  },

  {
    category: 'Version Control',
    question: 'In which file do you define instructions to auto-load PHP classes of your TYPO3 extension? (1)',
    answers: [
      { text: 'In the file ext_localconf.php', isCorrect: false },
      { text: 'In the file composer.json', isCorrect: true },
      { text: 'In the file vendor/autoload.php', isCorrect: false },
      { text: 'In the file Configuration/Services.yaml', isCorrect: false }
    ],
    correctAnswerIndices: [1],
    explanation: 'Class auto-loading is defined in composer.json. The TYPO3 documentation explicitly states that class loading in ext_localconf.php doesn\'t work (file is included after object creation). vendor/autoload.php is generated by Composer. Services.yaml is for service registration (event listeners, command controllers, widgets, etc.).',
    difficulty: 'medium',
    pdfPage: 40
  },

  {
    category: 'Version Control',
    question: 'What is the purpose of the property require in the composer.json file of your TYPO3 extension? (2)',
    answers: [
      { text: 'You define packages that your TYPO3 extension depends on in this section', isCorrect: true },
      { text: 'You define packages that depend on your TYPO3 extension in this section', isCorrect: false },
      { text: 'You can use this section to define the required PHP version(s)', isCorrect: true },
      { text: 'You can define extra configuration for your extension in this section', isCorrect: false }
    ],
    correctAnswerIndices: [0, 2],
    explanation: 'The require property defines dependencies your extension needs (e.g., "typo3/cms-dashboard": "^12.4") and PHP version requirements (e.g., "php": ">=8.0", "ext-exif"). Composer ensures all requirements are met before installation. Your extension\'s dependencies, not packages that depend on your extension.',
    difficulty: 'medium',
    pdfPage: 42
  },

  {
    category: 'Version Control',
    question: 'What is the purpose of the property require-dev in a composer.json file? (1)',
    answers: [
      { text: 'If enabled, you can also install packages with known security vulnerabilities (also known as devil packages)', isCorrect: false },
      { text: 'If you require a package version that is still in development, you can define the package name in this property', isCorrect: false },
      { text: 'TYPO3 excludes packages (e.g. TYPO3 extensions) listed in this property from being installed', isCorrect: false },
      { text: 'You can define packages that are required during development in this property', isCorrect: true }
    ],
    correctAnswerIndices: [3],
    explanation: 'The require-dev property contains packages needed only for development (e.g., phpunit/phpunit, friendsofphp/php-cs-fixer, typo3/cms-styleguide). These should be excluded in production using the --no-dev option. Only root packages use require-dev effectively.',
    difficulty: 'easy',
    pdfPage: 43
  },

  {
    category: 'Version Control',
    question: 'A composer.json file lists some packages in the require-dev property. Which Composer commands do not install/update these packages? (2)',
    answers: [
      { text: 'composer install --exclude-dev', isCorrect: false },
      { text: 'composer install --only-stable', isCorrect: false },
      { text: 'composer install --no-dev', isCorrect: true },
      { text: 'composer update --exclude-dev', isCorrect: false },
      { text: 'composer update --only-stable', isCorrect: false },
      { text: 'composer update --no-dev', isCorrect: true }
    ],
    correctAnswerIndices: [2, 5],
    explanation: 'Both composer install and composer update support the --no-dev option to prevent development dependencies from being installed. This is useful for production environments. Options --exclude-dev and --only-stable don\'t exist.',
    difficulty: 'medium',
    pdfPage: 44
  },

  {
    category: 'Version Control',
    question: 'You discover the package "phar-io/manifest" in your Composer-based project but you haven\'t explicitly defined this package. Which command shows which packages cause "phar-io/manifest" to be installed? (1)',
    answers: [
      { text: 'composer why phar-io/manifest', isCorrect: true },
      { text: 'composer show phar-io/manifest', isCorrect: false },
      { text: 'composer info --dependencies phar-io/manifest', isCorrect: false },
      { text: 'composer package-info --vendor phar-io --name manifest', isCorrect: false },
      { text: 'composer debug --package phar-io/manifest', isCorrect: false }
    ],
    correctAnswerIndices: [0],
    explanation: 'The composer why command (alias of depends) shows which packages require a specific package. Example output: "phpunit/phpunit 10.4.1 requires phar-io/manifest (^2.0.3)". The show command provides package details but not dependency information. Use --tree option with show to see dependency tree.',
    difficulty: 'medium',
    pdfPage: 45
  }
];
