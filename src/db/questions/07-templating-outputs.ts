import { Question } from '../database';

/**
 * CATEGORY: Templating and Outputs
 * 
 * This category covers:
 * - Fluid Basics (Layouts, Templates, Partials)
 * - ViewHelpers (Built-in and Custom)
 * - Inline Notation
 * - Fluid Syntax and Features
 */
export const templatingOutputsQuestions: Omit<Question, 'id'>[] = [
  // ============================================
  // FLUID BASICS
  // ============================================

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
    explanation: 'Fluid\'s three key features: Security (automatic escaping prevents XSS), Extensibility (custom ViewHelpers via PHP), XML/HTML conformity (slim superset of HTML). Fluid is not shipped with Symfony. TYPO3 requires Fluid for backend - can\'t be removed. Fluid is independent from TYPO3 CMS but not vice versa.',
    difficulty: 'easy',
    pdfPage: 272
  },

  {
    category: 'Templating and Outputs',
    question: 'How can you access the page property "layout" (frontend layout) in a Fluid template when the cObject FLUIDTEMPLATE is used? (1)',
    answers: [
      { text: 'By installing the third-party extension EXT:fluid_page_properties', isCorrect: false },
      { text: 'By using the ViewHelper tag <f:page property="layout" /> in the template', isCorrect: false },
      { text: 'By using the variable {property.layout} in the template', isCorrect: false },
      { text: 'By using the variable {data.layout} in the template', isCorrect: true },
      { text: 'By using the PHP code <?php echo $page[\'layout\']; ?> in the template', isCorrect: false }
    ],
    correctAnswerIndices: [3],
    explanation: 'TYPO3 passes page properties directly to Fluid templates via {data} variable. Example: {data.layout} for frontend layout. No extension needed. No PHP code in Fluid (violates separation of logic/presentation). Use in conditions: <f:if condition="{data.layout} == 1">.',
    difficulty: 'medium',
    pdfPage: 273
  },

  {
    category: 'Templating and Outputs',
    question: 'How can you prevent an error from occurring if the partial "Example", that you try to include in a Fluid template files, does not exist? (1)',
    answers: [
      { text: 'Define the partial as optional in the Render-ViewHelper: <f:render partial="Example" optional="true" />', isCorrect: true },
      { text: 'Disable the requirement that the partial must exist in the Render-ViewHelper: <f:render partial="Example" required="false" />', isCorrect: false },
      { text: 'Use a condition to check if the partial exists: <f:if condition="Example"><f:render partial="Example" /></f:if>', isCorrect: false },
      { text: 'Disable strict errors with the following line at the top of the template file: <html data-strict-errors="false">', isCorrect: false }
    ],
    correctAnswerIndices: [0],
    explanation: 'Use optional="true" attribute: <f:render partial="Example" optional="true" />. If partial (Example.html in Resources/Private/Partials/) doesn\'t exist, no error occurs. Conditions don\'t prevent error. data-strict-errors attribute doesn\'t exist.',
    difficulty: 'medium',
    pdfPage: 274
  },

  {
    category: 'Templating and Outputs',
    question: 'An extension with the PHP namespace "Vendor/Example" provides a ViewHelper named "Test". How can you make the ViewHelper available in your Fluid template under the XML namespace "foo"? (2)\n\n<foo:test value="{data}" />',
    answers: [
      { text: 'By using the Import-ViewHelper in the template file: <f:import extension="Vendor/Example" namespace="foo" />', isCorrect: false },
      { text: 'By using the Namespace-ViewHelper in the template file: <f:namespace extension="Vendor/Example/ViewHelpers" as="foo" />', isCorrect: false },
      { text: 'By defining the namespace with the following line at the top of the template file: {html xmlns:foo="http://typo3.org/ns/Vendor/Example/ViewHelpers"}', isCorrect: false },
      { text: 'By defining the namespace with the following line at the top of the template file: {namespace foo = Vendor\\Example\\ViewHelpers}', isCorrect: true },
      { text: 'By defining the namespace with the following line at the top of the template file: <html path="Vendor\\Example\\ViewHelpers" data-namespace="foo">', isCorrect: false },
      { text: 'By defining the namespace with the following line at the top of the template file: <html xmlns:foo="http://typo3.org/ns/Vendor/Example/ViewHelpers">', isCorrect: true }
    ],
    correctAnswerIndices: [3, 5],
    explanation: 'Two methods to import ViewHelper namespace: 1) Inline notation: {namespace foo = Vendor\\Example\\ViewHelpers}. 2) HTML-tag method (preferred by Core and IDEs): <html xmlns:foo="http://typo3.org/ns/Vendor/Example/ViewHelpers">. Import-ViewHelper and Namespace-ViewHelper don\'t exist. Curly brackets and path attribute are wrong.',
    difficulty: 'hard',
    pdfPage: 275
  },

  // ============================================
  // INLINE NOTATION
  // ============================================

  {
    category: 'Templating and Outputs',
    question: 'Which statements about the following Fluid inline notation are correct? (2)\n\n{string -> f:format.raw()}',
    answers: [
      { text: 'It generates the same output as: <f:format.raw>{string}</f:format.raw>', isCorrect: true },
      { text: 'It generates the same output as: <f:content format="raw">{string}</f:string>', isCorrect: false },
      { text: 'It generates the same output as: {f:format.raw(value: \'{string}\')}', isCorrect: true },
      { text: 'It generates the same output as: {format.raw() -> string}', isCorrect: false },
      { text: 'It generates the same output as: {f:format.raw(string)}', isCorrect: false }
    ],
    correctAnswerIndices: [0, 2],
    explanation: 'Three valid ways to write ViewHelpers: 1) Tag-based: <f:format.raw>{string}</f:format.raw>, 2) Inline with arrow: {string -> f:format.raw()}, 3) Inline with value: {f:format.raw(value: \'{string}\')}. Also valid: <f:format.raw value="{string}" />. ViewHelper <f:content> doesn\'t exist. Arrow order matters: variable first.',
    difficulty: 'hard',
    pdfPage: 277
  },

  {
    category: 'Templating and Outputs',
    question: 'What is the correct inline notation of the Fluid code below? (1)\n\n<f:link.page pageUid="123" additionalParams="{foo: \'bar\'}" />',
    answers: [
      { text: '{f:link(page.uid = \'123\', page.additionalParams = \'foo:bar\')}', isCorrect: false },
      { text: '{f:link.page({uid: \'123\', additionalParams: {foo: \'bar\'})}', isCorrect: false },
      { text: '{f:link.page(pageUid = \'123\', foo = \'bar\')}', isCorrect: false },
      { text: '{f:link.page(pageUid: \'123\', additionalParams: {foo: \'bar\'})}', isCorrect: true }
    ],
    correctAnswerIndices: [3],
    explanation: 'Inline notation must contain: namespace (f:), ViewHelper name (link.page), all arguments with correct names (pageUid, not uid), correct data types (object for additionalParams). Use colon after argument names in inline notation. Answer 1: wrong ViewHelper name. Answer 2: syntax error with brackets. Answer 3: missing additionalParams argument.',
    difficulty: 'medium',
    pdfPage: 278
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
    explanation: 'Correct If-ViewHelper inline notation: {f:if(condition: \'{variable}\', then: \'value1\', else: \'value2\')}. Ternary operator (? :) doesn\'t exist in Fluid. Equal signs (=) are for HTML attributes. Curly brackets around then/else are wrong syntax.',
    difficulty: 'medium',
    pdfPage: 279
  },

  {
    category: 'Templating and Outputs',
    question: 'How do you pass a variable named "foobar" to the partial "SimpleBox"? (1)',
    answers: [
      { text: '<f:render partial="SimpleBox" arguments="foobar: ${foobar}" />', isCorrect: false },
      { text: '<f:render partial="SimpleBox" arguments="{foobar: foobar}" />', isCorrect: true },
      { text: '<f:render partial="SimpleBox" arguments="{foo: bar}" />', isCorrect: false },
      { text: '<f:render partial="SimpleBox" variables="${foobar}" />', isCorrect: false },
      { text: '<f:render partial="SimpleBox" arguments="foobar" />', isCorrect: false },
      { text: '<f:render partial="SimpleBox" foobar="{foobar}" />', isCorrect: false }
    ],
    correctAnswerIndices: [1],
    explanation: 'Pass variables to partials via arguments attribute with array syntax: arguments="{variableName: variableValue}". Example: {foobar: foobar} passes variable foobar. Also valid: {_all} passes all current variables. Not: direct attribute assignment, ${} syntax, or "variables" attribute.',
    difficulty: 'medium',
    pdfPage: 280
  },

  // ============================================
  // BUILT-IN VIEWHELPERS
  // ============================================

  {
    category: 'Templating and Outputs',
    question: 'Which statements about ViewHelpers are correct? (2)',
    answers: [
      { text: 'ViewHelpers must be enabled in the Install Tool', isCorrect: false },
      { text: 'ViewHelpers can be written using inline notation', isCorrect: true },
      { text: 'You can implement up to eight ViewHelpers in a Fluid partial', isCorrect: false },
      { text: 'Extensions can provide custom ViewHelpers', isCorrect: true },
      { text: 'ViewHelpers add accessibility features for screen readers to the TYPO3 backend', isCorrect: false }
    ],
    correctAnswerIndices: [1, 3],
    explanation: 'ViewHelpers: PHP classes supporting view logic (conditions, loops, formatting, links, translations). TYPO3 v11 LTS: ~80 built-in ViewHelpers. Don\'t need enabling. Unlimited number per partial. Extensions can provide custom ViewHelpers. Two notations: tag-based (<f:viewHelper />) and inline ({f:viewHelper()}). Not primarily for accessibility.',
    difficulty: 'easy',
    pdfPage: 282
  },

  {
    category: 'Templating and Outputs',
    question: 'Which ViewHelper can you use to prevent the rendering of a specific HTML snippet in your Fluid template? (1)',
    answers: [
      { text: 'The Debug-ViewHelper: <f:debug>', isCorrect: false },
      { text: 'The Hide-ViewHelper: <f:hide>', isCorrect: false },
      { text: 'The Comment-ViewHelper: <f:comment>', isCorrect: true },
      { text: 'The Partial-ViewHelper: <f:partial>', isCorrect: false }
    ],
    correctAnswerIndices: [2],
    explanation: 'Use <f:comment>...</f:comment> to prevent rendering. Fluid ignores wrapped content. Debug-ViewHelper outputs variable dumps. Hide-ViewHelper and Partial-ViewHelper don\'t exist. Example: <f:comment><p>This won\'t be rendered</p></f:comment>.',
    difficulty: 'easy',
    pdfPage: 283
  },

  {
    category: 'Templating and Outputs',
    question: 'Which ViewHelper and syntax do you use to iterate an array or object? (1)',
    answers: [
      { text: 'The Loop-ViewHelper with the following implementation: <f:loop object="{array}" value="item">', isCorrect: false },
      { text: 'The While-ViewHelper with the following implementation: <f:while for="{array}" value="item">', isCorrect: false },
      { text: 'The For-ViewHelper with the following implementation: <f:for object="{array}" as="item">', isCorrect: false },
      { text: 'The For-ViewHelper with the following implementation: <f:for each="{array}" key="index" as="item">', isCorrect: true },
      { text: 'The For-ViewHelper with the following implementation: <f:for iterate="{item}" action="cycle">', isCorrect: false }
    ],
    correctAnswerIndices: [3],
    explanation: 'Use For-ViewHelper: <f:for each="{array}" key="index" as="item">. Parameters: each (array/object to iterate), key (optional - current index/key), as (variable for current item). Loop-ViewHelper and While-ViewHelper don\'t exist. Example: iterating ["cat", "dog", "hamster"] assigns 0-2 to key, elements to item.',
    difficulty: 'easy',
    pdfPage: 284
  },

  {
    category: 'Templating and Outputs',
    question: 'Which options can you use instead of "???" in the Fluid template code to output "Number of elements: 3"? (2)\n\n<f:alias map="{x: {0: \'muffy\', 1: \'buffy\', 2: \'fluffy\'}}">\n    Number of elements: ???\n</f:alias>',
    answers: [
      { text: '{f:count(x)}', isCorrect: false },
      { text: '{subject -> f:count(x)}', isCorrect: false },
      { text: '{x -> f:count()}', isCorrect: true },
      { text: '<f:count subject="{x}" />', isCorrect: true },
      { text: '<f:count value="{x}" />', isCorrect: false },
      { text: '<f:count map="{x}" />', isCorrect: false }
    ],
    correctAnswerIndices: [2, 3],
    explanation: 'Count-ViewHelper: Tag notation: <f:count subject="{x}" /> or Inline notation: {x -> f:count()}. Argument is "subject", not "value" or "map". Counts array elements and outputs result.',
    difficulty: 'medium',
    pdfPage: 286
  },

  {
    category: 'Templating and Outputs',
    question: 'Which statements about the following code in a Fluid template file are correct? (2)\n\n<f:variable name="cups" value="3" />\n<f:if condition="{coffee} <= {cups}">\n    <f:then><p>I am still tired</p></f:then>\n    <f:else><p>I am full of energy</p></f:else>\n</f:if>',
    answers: [
      { text: 'The HTML tags <f:then> and <f:else> are ViewHelpers', isCorrect: false },
      { text: 'The ViewHelper <f:if> iterates the variable {coffee} three times', isCorrect: false },
      { text: 'If the value of the variable {coffee} is greater than 3, no output is shown', isCorrect: false },
      { text: 'If the value of the variable {coffee} is less than 0, boths texts are shown', isCorrect: false },
      { text: 'If the value of the variable {coffee} is 3, the text "I am still tired" is shown', isCorrect: true },
      { text: 'The value 3 is assigned to the variable {coffee}', isCorrect: false }
    ],
    correctAnswerIndices: [4],
    explanation: 'Variable-ViewHelper assigns 3 to {cups} (not {coffee}). If-ViewHelper checks condition (no iteration). Condition: {coffee} <= 3. If coffee=3: condition TRUE → "I am still tired". If coffee>3: "I am full of energy". If coffee<0: "I am still tired". <f:then> and <f:else> are not ViewHelpers but blocks within If-ViewHelper.',
    difficulty: 'medium',
    pdfPage: 287
  },

  // ============================================
  // FLUID SYNTAX & FEATURES
  // ============================================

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
    explanation: 'The % operator performs modulo operation. "5 mod 2" equals 1 (remainder). 1 is truthy → condition met → "foobar" shown. Modulo useful for odd/even: {number} % 2 returns 1 for odd, 0 for even. If number=4: 4%2=0 (falsy) → nothing shown.',
    difficulty: 'medium',
    pdfPage: 289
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
    explanation: 'For-ViewHelper iterates associative array. Keys (coffee, milk, cocoa) assigned to "drink", values (black, white, brown) assigned to "colour". Output: "coffee is black. milk is white. cocoa is brown." (with periods and line breaks).',
    difficulty: 'easy',
    pdfPage: 290
  },

  // ============================================
  // CUSTOM VIEWHELPERS
  // ============================================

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
    explanation: 'ViewHelpers: Every ViewHelper is a PHP class. TYPO3 applies htmlspecialchars() to output by default (disable via $escapeOutput = false). Store in Classes/ViewHelpers/ (not fileadmin). Rendering methods: renderStatic() or render(). Tag-based ViewHelpers can extend AbstractTagBasedViewHelper. Attribute values not automatically sanitized.',
    difficulty: 'medium',
    pdfPage: 294
  },

  {
    category: 'Templating and Outputs',
    question: 'Which property controls whether a custom ViewHelper\'s output is escaped by default? (1)',
    answers: [
      { text: 'protected $autoEscape = false;', isCorrect: false },
      { text: 'protected $escapeOutput = false;', isCorrect: true },
      { text: 'protected $htmlSpecialChars = false;', isCorrect: false },
      { text: 'protected $sanitizeOutput = false;', isCorrect: false }
    ],
    correctAnswerIndices: [1],
    explanation: 'Set protected $escapeOutput = false; in ViewHelper class to disable automatic escaping (htmlspecialchars). Default is true for security. Only disable when ViewHelper generates trusted HTML. Example use case: ViewHelper that creates HTML tags.',
    difficulty: 'medium',
    pdfPage: 295
  }
];
