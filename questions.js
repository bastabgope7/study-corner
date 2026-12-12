/* ==========================================================
   Study Corner — data/questions.js
   Quiz questions for each course.

   Each question has:
   - lesson:       which lesson it tests (used to suggest what to revise)
   - text:         the question (maths written as $...$, like lessons.js)
   - options:      exactly four answers, shown as A, B, C, D
   - correctIndex: position of the right answer (0 = A, 1 = B, 2 = C, 3 = D)
   - explanation:  shown only AFTER the student submits an answer
   ========================================================== */

const QUIZZES = {
  'linear-equations': {
    title: 'Linear Equations Practice Quiz',
    description: 'Eight questions covering variables, solving equations and word problems.',
    questions: [
      {
        id: 1,
        lesson: 1,
        text: 'Which of the following is a linear equation in one variable?',
        options: ['$x^2 + 1 = 5$', '$x + y = 7$', '$3x - 4 = 11$', '$5x + 2$'],
        correctIndex: 2,
        explanation: '$3x - 4 = 11$ has one variable with power 1 and an equals sign. $x^2 + 1 = 5$ has a squared term, $x + y = 7$ has two variables, and $5x + 2$ is an expression, not an equation.'
      },
      {
        id: 2,
        lesson: 1,
        text: 'In the expression $7x - 3$, what is the coefficient of $x$?',
        options: ['$7$', '$-3$', '$x$', '$4$'],
        correctIndex: 0,
        explanation: 'The coefficient is the number multiplied by the variable. In $7x$, that number is $7$. The $-3$ is the constant.'
      },
      {
        id: 3,
        lesson: 2,
        text: 'Solve: $x + 4 = 10$',
        options: ['$4$', '$5$', '$6$', '$7$'],
        correctIndex: 2,
        explanation: 'Subtract 4 from both sides: $x = 10 - 4 = 6$. Check: $6 + 4 = 10$.'
      },
      {
        id: 4,
        lesson: 2,
        text: 'Solve: $3x - 5 = 16$',
        options: ['$7$', '$\\frac{11}{3}$', '$3$', '$21$'],
        correctIndex: 0,
        explanation: 'Add 5 to both sides to get $3x = 21$, then divide by 3: $x = 7$. Check: $3 \\times 7 - 5 = 16$.'
      },
      {
        id: 5,
        lesson: 2,
        text: 'Solve: $6x + 5 = 2x - 7$',
        options: ['$3$', '$-3$', '$\\frac{1}{2}$', '$-\\frac{1}{2}$'],
        correctIndex: 1,
        explanation: 'Subtract $2x$ from both sides: $4x + 5 = -7$. Subtract 5: $4x = -12$. Divide by 4: $x = -3$. Check: LHS $= 6(-3) + 5 = -13$ and RHS $= 2(-3) - 7 = -13$.'
      },
      {
        id: 6,
        lesson: 2,
        text: 'Solve: $2(x + 3) = 14$',
        options: ['$4$', '$5.5$', '$8.5$', '$10$'],
        correctIndex: 0,
        explanation: 'Expand the bracket: $2x + 6 = 14$. Subtract 6: $2x = 8$. Divide by 2: $x = 4$. (If you got $5.5$, you probably forgot to multiply the 3 by 2.)'
      },
      {
        id: 7,
        lesson: 3,
        text: 'Which equation matches: "8 less than twice a number is 22"?',
        options: ['$8 - 2x = 22$', '$2x - 8 = 22$', '$2(x - 8) = 22$', '$2x + 8 = 22$'],
        correctIndex: 1,
        explanation: '"Twice a number" is $2x$. "8 less than" that means take 8 away from it: $2x - 8$. "Is 22" gives $= 22$. So the equation is $2x - 8 = 22$.'
      },
      {
        id: 8,
        lesson: 3,
        text: 'The sum of two consecutive integers is 41. What is the smaller integer?',
        options: ['$19$', '$20$', '$21$', '$20.5$'],
        correctIndex: 1,
        explanation: 'Let the integers be $n$ and $n + 1$. Then $n + (n + 1) = 41$, so $2n + 1 = 41$, $2n = 40$ and $n = 20$. The integers are 20 and 21.'
      }
    ]
  }
};
