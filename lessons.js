/* ==========================================================
   Study Corner — data/lessons.js
   The teaching content for every lesson.
   Lesson titles and durations live in data/courses.js;
   this file holds what students actually read.

   HOW MATHS IS WRITTEN HERE
   - Inline maths inside a sentence:   $x + 5$
   - Maths on its own line:            $$x + 5 = 12$$
   - "math" in a step is always shown on its own line.
   KaTeX turns these into proper equations in the browser.

   In JavaScript strings a backslash must be typed twice,
   so the KaTeX command \frac is written here as \\frac,
   \times as \\times, \neq as \\neq and so on.

   The text may contain simple HTML tags (<p>, <strong>, <ul>).
   This is our own trusted content, so it is inserted as HTML.
   ========================================================== */

const LESSON_CONTENT = {
  'linear-equations': {

    /* ======================================================
       LESSON 1: Introduction to Variables and Equations
       ====================================================== */
    1: {
      introduction: `In maths we often need to work with a number we do not know yet:
        the price of a pen, the age of a friend, or the missing side of a shape.
        Instead of leaving a blank, we use a letter to stand for that number.
        In this lesson you will learn what these letters mean, how an expression
        is different from an equation, and what it means to <strong>solve</strong> an equation.`,

      objectives: [
        'Explain what a variable and a constant are',
        'Tell the difference between an expression and an equation',
        'Recognise a linear equation in one variable',
        'Check whether a given number is a solution of an equation',
        'Write a simple sentence as an equation'
      ],

      concepts: [
        {
          heading: 'What is a variable?',
          html: `<p>A <strong>variable</strong> is a symbol, usually a letter, that represents an unknown number.
            Look at this expression:</p>
            $$x + 5$$
            <p>Here, $x$ stands for some number we do not know yet, and $5$ is a fixed number called a
            <strong>constant</strong>. The expression means "a number increased by 5".</p>
            <p>The value of $x + 5$ depends on $x$:</p>
            <ul>
              <li>If $x = 3$, then $x + 5 = 3 + 5 = 8$</li>
              <li>If $x = 10$, then $x + 5 = 10 + 5 = 15$</li>
            </ul>
            <p>Because $x$ can take different values, it is called a <em>variable</em>.
            Any letter works: $a$, $n$, $p$ and $y$ are all common choices.</p>`
        },
        {
          heading: 'Expressions and equations',
          html: `<p>An <strong>expression</strong> is a combination of numbers, variables and operations
            with <strong>no equals sign</strong>, such as $x + 5$, $3y - 2$ or $\\frac{n}{4}$.
            An expression cannot be solved. It only has a value once we know the variable.</p>
            <p>An <strong>equation</strong> says that two expressions are equal. It always contains
            an equals sign:</p>
            $$x + 5 = 12$$
            <p>Think of an equation as a <strong>balanced weighing scale</strong>. The left-hand side (LHS),
            $x + 5$, must weigh exactly the same as the right-hand side (RHS), $12$.
            Our job is to find the value of $x$ that keeps the scale balanced.</p>`
        },
        {
          heading: 'What makes an equation "linear in one variable"?',
          html: `<p>An equation is a <strong>linear equation in one variable</strong> when:</p>
            <ul>
              <li>it has only <strong>one</strong> variable, and</li>
              <li>the highest power of that variable is <strong>1</strong> (no $x^2$, $x^3$ and so on).</li>
            </ul>
            <div class="table-wrap">
              <table class="lesson-table">
                <thead><tr><th scope="col">Equation</th><th scope="col">Linear in one variable?</th><th scope="col">Reason</th></tr></thead>
                <tbody>
                  <tr><td>$2x + 3 = 11$</td><td>Yes</td><td>One variable, power 1</td></tr>
                  <tr><td>$\\frac{y}{4} = 5$</td><td>Yes</td><td>One variable, power 1</td></tr>
                  <tr><td>$x^2 = 9$</td><td>No</td><td>$x$ is squared (power 2)</td></tr>
                  <tr><td>$x + y = 10$</td><td>No</td><td>Two different variables</td></tr>
                </tbody>
              </table>
            </div>`
        },
        {
          heading: 'What does "solving" mean?',
          html: `<p><strong>Solving</strong> an equation means finding the value of the variable that makes
            both sides equal. That value is called the <strong>solution</strong> (or <strong>root</strong>).</p>
            <p>For $x + 5 = 12$, the solution is $x = 7$, because $7 + 5 = 12$.
            Any other value, such as $x = 6$, gives $6 + 5 = 11$, which is not equal to $12$.</p>
            <p>A linear equation in one variable has exactly one solution. In the next lesson you
            will learn a reliable method for finding it.</p>`
        }
      ],

      definitions: [
        { term: 'Variable', meaning: 'A letter or symbol that stands for an unknown number, such as $x$ or $y$.' },
        { term: 'Constant', meaning: 'A number with a fixed value, such as $5$ or $-3$.' },
        { term: 'Coefficient', meaning: 'The number multiplied by a variable. In $7x$, the coefficient is $7$.' },
        { term: 'Expression', meaning: 'Numbers, variables and operations combined without an equals sign, such as $3y - 2$.' },
        { term: 'Equation', meaning: 'A statement that two expressions are equal, such as $3y - 2 = 13$.' },
        { term: 'Solution (root)', meaning: 'The value of the variable that makes both sides of an equation equal.' }
      ],

      examples: [
        {
          title: 'Identify the parts of an expression',
          problem: '<p>Name the variable, the coefficient and the constant in:</p>$$4x - 7$$',
          steps: [
            { text: 'Find the letter. It stands for the unknown number, so it is the variable.', math: '\\text{Variable} = x' },
            { text: 'Find the number multiplied by the variable. That is the coefficient.', math: '4x = 4 \\times x \\;\\Rightarrow\\; \\text{Coefficient} = 4' },
            { text: 'Find the number with no variable attached. Keep its sign.', math: '\\text{Constant} = -7' }
          ],
          answer: 'The variable is $x$, the coefficient is $4$ and the constant is $-7$.'
        },
        {
          title: 'Check a solution that works',
          problem: '<p>Is $x = 7$ a solution of the equation below?</p>$$x + 5 = 12$$',
          steps: [
            { text: 'Substitute $x = 7$ into the left-hand side.', math: '\\text{LHS} = 7 + 5' },
            { text: 'Simplify.', math: '\\text{LHS} = 12' },
            { text: 'Compare with the right-hand side.', math: '\\text{RHS} = 12 \\;\\Rightarrow\\; \\text{LHS} = \\text{RHS}' }
          ],
          answer: 'Both sides are equal, so <strong>yes</strong>, $x = 7$ is the solution.'
        },
        {
          title: 'Check a solution that does not work',
          problem: '<p>Is $y = 4$ a solution of the equation below?</p>$$3y - 2 = 13$$',
          steps: [
            { text: 'Substitute $y = 4$ into the left-hand side. Remember that $3y$ means $3 \\times y$.', math: '\\text{LHS} = 3 \\times 4 - 2' },
            { text: 'Multiply first, then subtract.', math: '\\text{LHS} = 12 - 2 = 10' },
            { text: 'Compare with the right-hand side.', math: '10 \\neq 13' }
          ],
          answer: 'The sides are not equal, so <strong>no</strong>, $y = 4$ is not a solution. (Try $y = 5$: $3 \\times 5 - 2 = 13$, so $y = 5$ is the solution.)'
        },
        {
          title: 'Turn a sentence into an equation',
          problem: '<p>Write an equation for: "A number increased by 9 gives 20."</p>',
          steps: [
            { text: 'Choose a letter for the unknown number. Let the number be $n$.', math: '\\text{Number} = n' },
            { text: '"Increased by 9" means add 9.', math: 'n + 9' },
            { text: '"Gives 20" means the result equals 20.', math: 'n + 9 = 20' }
          ],
          answer: 'The equation is $n + 9 = 20$. (Its solution is $n = 11$, since $11 + 9 = 20$.)'
        }
      ],

      mistakes: [
        {
          title: 'Trying to "solve" an expression',
          explanation: 'An expression has no equals sign, so there is nothing to balance and nothing to solve. You can only find its value once you know the variable.',
          wrong: '\\text{Solve } 3x + 2',
          right: '\\text{Solve } 3x + 2 = 14'
        },
        {
          title: 'Forgetting that a coefficient means multiply',
          explanation: '$5x$ means $5 \\times x$. It does not mean "5 and x" placed side by side. If $x = 2$, then $5x = 10$, not $52$.',
          wrong: '5x = 52 \\text{ when } x = 2',
          right: '5x = 5 \\times 2 = 10'
        },
        {
          title: 'Checking only one side of the equation',
          explanation: 'When you test a value, work out the left-hand side and compare it with the right-hand side. A value is a solution only if both sides are exactly equal.'
        },
        {
          title: 'Thinking the variable must always be x',
          explanation: 'Any letter can be a variable. The equations $x + 4 = 9$, $a + 4 = 9$ and $n + 4 = 9$ all have the same solution: $5$.'
        }
      ],

      recap: [
        'A <strong>variable</strong> is a letter that stands for an unknown number.',
        'An <strong>expression</strong> has no equals sign; an <strong>equation</strong> does.',
        'A <strong>linear equation in one variable</strong> has one variable with power 1.',
        'The <strong>solution</strong> is the value that makes both sides equal.',
        'To check a solution, substitute it and compare LHS with RHS.'
      ]
    },

    /* ======================================================
       LESSON 2: Solving Linear Equations
       ====================================================== */
    2: {
      introduction: `Now that you know what an equation is, it is time to solve one.
        Every method in this lesson follows one golden rule:
        <strong>whatever you do to one side of an equation, you must do to the other side.</strong>
        Keep the scale balanced, and the answer will follow.`,

      objectives: [
        'Use inverse operations to isolate the variable',
        'Solve one-step and two-step equations',
        'Solve equations with the variable on both sides',
        'Solve equations containing brackets and fractions',
        'Verify every answer by substitution'
      ],

      concepts: [
        {
          heading: 'The golden rule: keep the balance',
          html: `<p>An equation is like a balanced scale. If you add, subtract, multiply or divide
            <strong>both sides by the same number</strong>, the scale stays balanced and the equation stays true.</p>
            <p>To get the variable on its own (we say <strong>isolate</strong> it), we undo whatever is
            being done to it using the <strong>inverse operation</strong>:</p>
            <div class="table-wrap">
              <table class="lesson-table">
                <thead><tr><th scope="col">If the equation has…</th><th scope="col">Undo it by…</th><th scope="col">Example</th></tr></thead>
                <tbody>
                  <tr><td>Adding a number</td><td>Subtracting it from both sides</td><td>$x + 5 = 12 \\Rightarrow x = 12 - 5$</td></tr>
                  <tr><td>Subtracting a number</td><td>Adding it to both sides</td><td>$x - 4 = 6 \\Rightarrow x = 6 + 4$</td></tr>
                  <tr><td>Multiplying by a number</td><td>Dividing both sides by it</td><td>$3x = 18 \\Rightarrow x = \\frac{18}{3}$</td></tr>
                  <tr><td>Dividing by a number</td><td>Multiplying both sides by it</td><td>$\\frac{x}{2} = 7 \\Rightarrow x = 7 \\times 2$</td></tr>
                </tbody>
              </table>
            </div>`
        },
        {
          heading: 'A step-by-step method',
          html: `<p>Use these steps for any linear equation:</p>
            <ol>
              <li><strong>Simplify each side:</strong> expand brackets and combine like terms.</li>
              <li><strong>Collect the variable terms</strong> on one side.</li>
              <li><strong>Collect the numbers</strong> on the other side.</li>
              <li><strong>Divide</strong> by the coefficient of the variable.</li>
              <li><strong>Verify</strong> by substituting your answer into the original equation.</li>
            </ol>`
        },
        {
          heading: 'Transposing: a useful shortcut',
          html: `<p>Moving a term to the other side of the equals sign and changing its sign is called
            <strong>transposing</strong>. It is a shortcut for doing the same operation on both sides.</p>
            $$x + 5 = 12 \\quad\\Rightarrow\\quad x = 12 - 5$$
            <p>Here $+5$ moved across and became $-5$. Use the shortcut only once you understand
            <em>why</em> it works: we really subtracted 5 from both sides.</p>`
        }
      ],

      definitions: [
        { term: 'Inverse operation', meaning: 'The operation that undoes another: addition and subtraction undo each other; multiplication and division undo each other.' },
        { term: 'Isolate', meaning: 'To get the variable alone on one side of the equation, such as $x = 7$.' },
        { term: 'Like terms', meaning: 'Terms with the same variable part, such as $5x$ and $2x$. They can be added or subtracted: $5x - 2x = 3x$.' },
        { term: 'LHS and RHS', meaning: 'The left-hand side and right-hand side of the equals sign.' },
        { term: 'Transposing', meaning: 'Moving a term to the other side of an equation and changing its sign.' },
        { term: 'Verify', meaning: 'To check an answer by substituting it into the original equation.' }
      ],

      examples: [
        {
          title: 'A one-step equation',
          problem: '<p>Solve:</p>$$x + 5 = 12$$',
          steps: [
            { text: 'Subtract 5 from both sides to undo the "+ 5".', math: 'x + 5 - 5 = 12 - 5' },
            { text: 'Simplify.', math: 'x = 7' },
            { text: 'Verify by substituting $x = 7$ into the original equation.', math: '7 + 5 = 12 \\;\\checkmark' }
          ],
          answer: 'Therefore, $x = 7$.'
        },
        {
          title: 'A two-step equation',
          problem: '<p>Solve:</p>$$2x + 3 = 11$$',
          steps: [
            { text: 'Subtract 3 from both sides.', math: '2x + 3 - 3 = 11 - 3' },
            { text: 'Simplify.', math: '2x = 8' },
            { text: 'Divide both sides by 2, the coefficient of $x$.', math: '\\frac{2x}{2} = \\frac{8}{2} \\;\\Rightarrow\\; x = 4' },
            { text: 'Verify.', math: '2(4) + 3 = 8 + 3 = 11 \\;\\checkmark' }
          ],
          answer: 'Therefore, $x = 4$.'
        },
        {
          title: 'An equation with a negative answer',
          problem: '<p>Solve:</p>$$4x + 9 = 1$$',
          steps: [
            { text: 'Subtract 9 from both sides.', math: '4x = 1 - 9' },
            { text: 'Simplify carefully: $1 - 9$ is negative.', math: '4x = -8' },
            { text: 'Divide both sides by 4. A negative divided by a positive is negative.', math: 'x = \\frac{-8}{4} = -2' },
            { text: 'Verify.', math: '4(-2) + 9 = -8 + 9 = 1 \\;\\checkmark' }
          ],
          answer: 'Therefore, $x = -2$. Solutions can be negative numbers.'
        },
        {
          title: 'The variable on both sides',
          problem: '<p>Solve:</p>$$5x - 4 = 2x + 11$$',
          steps: [
            { text: 'Subtract $2x$ from both sides to collect the $x$ terms on the left.', math: '5x - 2x - 4 = 11' },
            { text: 'Combine like terms.', math: '3x - 4 = 11' },
            { text: 'Add 4 to both sides.', math: '3x = 15' },
            { text: 'Divide both sides by 3.', math: 'x = 5' },
            { text: 'Verify: work out each side separately.', math: '\\text{LHS} = 5(5) - 4 = 21, \\quad \\text{RHS} = 2(5) + 11 = 21 \\;\\checkmark' }
          ],
          answer: 'Therefore, $x = 5$.'
        },
        {
          title: 'An equation with brackets',
          problem: '<p>Solve:</p>$$3(x - 2) = 2(x + 1)$$',
          steps: [
            { text: 'Expand both brackets. Multiply <strong>every</strong> term inside by the number outside.', math: '3x - 6 = 2x + 2' },
            { text: 'Subtract $2x$ from both sides.', math: 'x - 6 = 2' },
            { text: 'Add 6 to both sides.', math: 'x = 8' },
            { text: 'Verify.', math: '\\text{LHS} = 3(8 - 2) = 18, \\quad \\text{RHS} = 2(8 + 1) = 18 \\;\\checkmark' }
          ],
          answer: 'Therefore, $x = 8$.'
        },
        {
          title: 'An equation with a fraction',
          problem: '<p>Solve:</p>$$\\frac{x}{3} + 2 = 5$$',
          steps: [
            { text: 'Subtract 2 from both sides.', math: '\\frac{x}{3} = 3' },
            { text: 'Multiply both sides by 3 to undo the division.', math: '\\frac{x}{3} \\times 3 = 3 \\times 3' },
            { text: 'Simplify.', math: 'x = 9' },
            { text: 'Verify.', math: '\\frac{9}{3} + 2 = 3 + 2 = 5 \\;\\checkmark' }
          ],
          answer: 'Therefore, $x = 9$.'
        }
      ],

      mistakes: [
        {
          title: 'Changing only one side of the equation',
          explanation: 'Removing the 5 from the left without subtracting 5 from the right breaks the balance.',
          wrong: 'x + 5 = 12 \\;\\Rightarrow\\; x = 12',
          right: 'x + 5 - 5 = 12 - 5 \\;\\Rightarrow\\; x = 7'
        },
        {
          title: 'Forgetting to change the sign when transposing',
          explanation: 'When a term crosses the equals sign, its sign flips: $+3$ becomes $-3$.',
          wrong: '2x + 3 = 11 \\;\\Rightarrow\\; 2x = 11 + 3',
          right: '2x + 3 = 11 \\;\\Rightarrow\\; 2x = 11 - 3'
        },
        {
          title: 'Expanding only part of a bracket',
          explanation: 'The number outside a bracket multiplies every term inside it.',
          wrong: '3(x - 2) = 3x - 2',
          right: '3(x - 2) = 3x - 6'
        },
        {
          title: 'Dividing only one term',
          explanation: 'If you divide, divide every term on both sides. It is usually easier to remove the constant first.',
          wrong: '2x + 6 = 10 \\;\\Rightarrow\\; x + 6 = 5',
          right: '2x + 6 = 10 \\;\\Rightarrow\\; 2x = 4 \\;\\Rightarrow\\; x = 2'
        },
        {
          title: 'Incorrect arithmetic with negative numbers',
          explanation: 'Take extra care with signs. A negative divided by a positive gives a negative answer.',
          wrong: '4x = -8 \\;\\Rightarrow\\; x = 2',
          right: '4x = -8 \\;\\Rightarrow\\; x = -2'
        },
        {
          title: 'Forgetting to verify the answer',
          explanation: 'Substituting your answer back into the original equation takes a few seconds and catches almost every arithmetic or sign mistake.'
        }
      ],

      recap: [
        '<strong>Golden rule:</strong> do the same thing to both sides.',
        'Use <strong>inverse operations</strong> to isolate the variable.',
        'Simplify → collect variables → collect numbers → divide → verify.',
        'Expand brackets fully and watch the signs of negative numbers.',
        'Always <strong>verify</strong> by substituting into the original equation.'
      ]
    },

    /* ======================================================
       LESSON 3: Word Problems Involving Linear Equations
       ====================================================== */
    3: {
      introduction: `Equations are most useful when they solve real problems: sharing money,
        working out ages, or finding the size of a field. The hardest part is usually not the
        algebra; it is turning the words into an equation. In this lesson you will learn a
        five-step method that makes word problems clear and organised.`,

      objectives: [
        'Translate key phrases into mathematical symbols',
        'Follow a five-step method for any word problem',
        'Solve number, consecutive-integer, age, perimeter and money problems',
        'Check that an answer makes sense in the real situation'
      ],

      concepts: [
        {
          heading: 'The five-step method',
          html: `<ol>
              <li><strong>Read</strong> the problem carefully. What do you know? What are you asked to find?</li>
              <li><strong>Choose a variable.</strong> Write it down clearly, for example "Let the number be $x$".</li>
              <li><strong>Form an equation</strong> using the information in the problem.</li>
              <li><strong>Solve</strong> the equation using the methods from Lesson 2.</li>
              <li><strong>Check and answer.</strong> Test your answer in the original words, then write a full sentence with units.</li>
            </ol>`
        },
        {
          heading: 'Turning words into maths',
          html: `<p>Certain words appear again and again. Learn to spot them:</p>
            <div class="table-wrap">
              <table class="lesson-table">
                <thead><tr><th scope="col">Words</th><th scope="col">Symbol</th><th scope="col">Example</th><th scope="col">In maths</th></tr></thead>
                <tbody>
                  <tr><td>sum, more than, increased by, added to</td><td>$+$</td><td>8 more than a number</td><td>$x + 8$</td></tr>
                  <tr><td>difference, less than, decreased by</td><td>$-$</td><td>5 less than a number</td><td>$x - 5$</td></tr>
                  <tr><td>times, product, twice, thrice</td><td>$\\times$</td><td>twice a number</td><td>$2x$</td></tr>
                  <tr><td>divided by, half of, quotient</td><td>$\\div$</td><td>half of a number</td><td>$\\frac{x}{2}$</td></tr>
                  <tr><td>is, gives, equals, results in</td><td>$=$</td><td>…is 20</td><td>$= 20$</td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>Watch the order:</strong> "5 less than a number" means start with the number and
            take 5 away, so it is $x - 5$, not $5 - x$.</p>`
        },
        {
          heading: 'Does the answer make sense?',
          html: `<p>After solving, ask yourself whether the answer fits the real situation.
            An age cannot be negative, a number of notes must be a whole number, and a length must be positive.
            If your answer does not make sense, re-read the problem and check your equation.</p>`
        }
      ],

      definitions: [
        { term: 'Unknown', meaning: 'The quantity the problem asks you to find. We represent it with a variable.' },
        { term: 'Forming an equation', meaning: 'Writing the information in a word problem as a mathematical equation.' },
        { term: 'Consecutive integers', meaning: 'Whole numbers that follow one another, such as $16, 17, 18$. If the first is $n$, the next two are $n + 1$ and $n + 2$.' },
        { term: 'Perimeter', meaning: 'The total distance around a shape. For a rectangle: $2 \\times (\\text{length} + \\text{breadth})$.' }
      ],

      examples: [
        {
          title: 'A number problem',
          problem: '<p>When 7 is added to three times a number, the result is 34. Find the number.</p>',
          steps: [
            { text: '<strong>Choose a variable.</strong> Let the number be $n$.', math: '\\text{Three times the number} = 3n' },
            { text: '<strong>Form the equation.</strong> "7 is added" and "the result is 34".', math: '3n + 7 = 34' },
            { text: '<strong>Solve.</strong> Subtract 7 from both sides, then divide by 3.', math: '3n = 27 \\;\\Rightarrow\\; n = 9' },
            { text: '<strong>Check</strong> in the original words.', math: '3 \\times 9 + 7 = 27 + 7 = 34 \\;\\checkmark' }
          ],
          answer: 'The number is <strong>9</strong>.'
        },
        {
          title: 'Consecutive integers',
          problem: '<p>The sum of three consecutive integers is 51. Find the integers.</p>',
          steps: [
            { text: '<strong>Choose a variable.</strong> Let the smallest integer be $n$. The next two are $n + 1$ and $n + 2$.', math: 'n, \\; n + 1, \\; n + 2' },
            { text: '<strong>Form the equation.</strong> Their sum is 51.', math: 'n + (n + 1) + (n + 2) = 51' },
            { text: '<strong>Simplify</strong> by combining like terms.', math: '3n + 3 = 51' },
            { text: '<strong>Solve.</strong>', math: '3n = 48 \\;\\Rightarrow\\; n = 16' },
            { text: '<strong>Check.</strong>', math: '16 + 17 + 18 = 51 \\;\\checkmark' }
          ],
          answer: 'The integers are <strong>16, 17 and 18</strong>.'
        },
        {
          title: 'An age problem',
          problem: '<p>Riya\'s mother is three times as old as Riya. In 12 years, her mother will be twice as old as Riya. Find their present ages.</p>',
          steps: [
            { text: '<strong>Choose a variable.</strong> Let Riya\'s present age be $x$ years. Then her mother is $3x$ years old.', math: '\\text{Riya} = x, \\quad \\text{Mother} = 3x' },
            { text: 'In 12 years, add 12 to <strong>both</strong> ages.', math: '\\text{Riya} = x + 12, \\quad \\text{Mother} = 3x + 12' },
            { text: '<strong>Form the equation.</strong> Mother\'s age will be twice Riya\'s age.', math: '3x + 12 = 2(x + 12)' },
            { text: '<strong>Solve.</strong> Expand the bracket, then collect terms.', math: '3x + 12 = 2x + 24 \\;\\Rightarrow\\; x = 12' },
            { text: '<strong>Check.</strong> In 12 years Riya will be 24 and her mother 48.', math: '48 = 2 \\times 24 \\;\\checkmark' }
          ],
          answer: 'Riya is <strong>12 years</strong> old and her mother is <strong>36 years</strong> old.'
        },
        {
          title: 'A perimeter problem',
          problem: '<p>The length of a rectangle is 5 cm more than its breadth. Its perimeter is 38 cm. Find the length and breadth.</p>',
          steps: [
            { text: '<strong>Choose a variable.</strong> Let the breadth be $b$ cm. Then the length is $b + 5$ cm.', math: '\\text{Breadth} = b, \\quad \\text{Length} = b + 5' },
            { text: '<strong>Form the equation</strong> using perimeter $= 2 \\times (\\text{length} + \\text{breadth})$.', math: '2\\big((b + 5) + b\\big) = 38' },
            { text: '<strong>Simplify.</strong>', math: '2(2b + 5) = 38 \\;\\Rightarrow\\; 4b + 10 = 38' },
            { text: '<strong>Solve.</strong>', math: '4b = 28 \\;\\Rightarrow\\; b = 7' },
            { text: 'Find the length, then <strong>check</strong>.', math: '\\text{Length} = 7 + 5 = 12, \\quad 2(12 + 7) = 38 \\;\\checkmark' }
          ],
          answer: 'The breadth is <strong>7 cm</strong> and the length is <strong>12 cm</strong>.'
        },
        {
          title: 'A money problem',
          problem: '<p>Aman has ₹290 in ₹10 and ₹20 notes. He has 20 notes in total. How many notes of each kind does he have?</p>',
          steps: [
            { text: '<strong>Choose a variable.</strong> Let the number of ₹20 notes be $x$. The rest are ₹10 notes, so there are $20 - x$ of them.', math: '\\text{Notes of 20} = x, \\quad \\text{Notes of 10} = 20 - x' },
            { text: '<strong>Form the equation.</strong> Value of ₹20 notes + value of ₹10 notes = 290.', math: '20x + 10(20 - x) = 290' },
            { text: '<strong>Expand and simplify.</strong>', math: '20x + 200 - 10x = 290 \\;\\Rightarrow\\; 10x + 200 = 290' },
            { text: '<strong>Solve.</strong>', math: '10x = 90 \\;\\Rightarrow\\; x = 9' },
            { text: '<strong>Check</strong> both facts: the total value and the number of notes.', math: '9 \\times 20 + 11 \\times 10 = 180 + 110 = 290, \\quad 9 + 11 = 20 \\;\\checkmark' }
          ],
          answer: 'Aman has <strong>9 notes of ₹20</strong> and <strong>11 notes of ₹10</strong>.'
        }
      ],

      mistakes: [
        {
          title: 'Not stating what the variable means',
          explanation: 'Always write a clear "Let…" sentence, such as "Let Riya\'s present age be $x$ years". Without it, it is easy to forget what $x$ stands for and give the wrong final answer.'
        },
        {
          title: 'Reversing the order in "less than"',
          explanation: '"5 less than a number" starts with the number and takes 5 away.',
          wrong: '5 - x',
          right: 'x - 5'
        },
        {
          title: 'Answering only part of the question',
          explanation: 'Solving for $x$ is not always the end. If the question asks for both ages, or the length and the breadth, find every quantity that was asked for.'
        },
        {
          title: 'Adding years to only one person',
          explanation: 'In age problems, time passes for everyone. If it is "in 12 years", add 12 to every person\'s age.',
          wrong: '3x = 2(x + 12)',
          right: '3x + 12 = 2(x + 12)'
        },
        {
          title: 'Forgetting units or not checking if the answer makes sense',
          explanation: 'Write units such as cm, years or ₹ in your final answer. If you get a negative age or half a note, something has gone wrong, so re-check your equation.'
        }
      ],

      recap: [
        'Use the five steps: <strong>read → choose a variable → form an equation → solve → check and answer</strong>.',
        'Learn the key phrases: "more than" means $+$, "less than" means $-$, "times" means $\\times$, "is" means $=$.',
        'Write a clear "Let…" statement for your variable.',
        'Answer every part of the question, with units.',
        'Check that your answer makes sense in the real situation.'
      ]
    }
  }
};
