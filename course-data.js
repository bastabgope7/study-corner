/* ==========================================================
   Study Corner — data/courses.js
   All subject and course information lives here, in ONE place.
   Pages read from these arrays instead of repeating the text
   in every HTML file. To add a course later, add an object here.

   available: true  → the course has real lessons and can be opened
   available: false → shown as "Coming soon" (no fake pages)
   ========================================================== */

const SUBJECTS = [
  {
    id: 'mathematics',
    name: 'Mathematics',
    icon: 'calculator',
    color: 'blue',
    description: 'Build strong problem-solving skills with clear, step-by-step explanations of equations and numbers.',
    available: true
  },
  {
    id: 'science',
    name: 'Science',
    icon: 'flask-conical',
    color: 'green',
    description: 'Explore how the world works through simple concepts and everyday examples.',
    available: false
  },
  {
    id: 'english',
    name: 'English',
    icon: 'book-open',
    color: 'navy',
    description: 'Improve grammar, reading and writing with short, focused, practical lessons.',
    available: false
  }
];

const DIFFICULTY_LEVELS = ['Beginner', 'Intermediate', 'Advanced'];
const CLASS_LEVELS = [8, 9, 10];

const COURSES = [
  {
    id: 'linear-equations',
    title: 'Linear Equations in One Variable',
    subject: 'Mathematics',
    classes: [8, 9, 10],
    classLabel: '8–10',
    difficulty: 'Beginner',
    available: true,
    featured: true,
    description: 'Learn what variables and equations are, solve linear equations step by step, and use them to answer real-life word problems.',
    objectives: [
      'Understand what variables, expressions and equations are',
      'Solve linear equations using the balancing method',
      'Handle brackets, fractions and variables on both sides',
      'Turn real-life word problems into equations and solve them',
      'Check every answer by substituting it back'
    ],
    prerequisites: [
      'Adding, subtracting, multiplying and dividing whole numbers',
      'Working with negative numbers',
      'Basic operations with simple fractions'
    ],
    lessons: [
      {
        id: 1,
        title: 'Introduction to Variables and Equations',
        description: 'What a variable is, how expressions differ from equations, and what it means to solve one.',
        durationMinutes: 15
      },
      {
        id: 2,
        title: 'Solving Linear Equations',
        description: 'Balance both sides to solve equations with variables, brackets and fractions.',
        durationMinutes: 15
      },
      {
        id: 3,
        title: 'Word Problems Involving Linear Equations',
        description: 'Turn everyday situations into equations and solve them with confidence.',
        durationMinutes: 20
      }
    ]
  },
  {
    id: 'polynomials',
    title: 'Polynomials',
    subject: 'Mathematics',
    classes: [9],
    classLabel: '9',
    difficulty: 'Intermediate',
    available: false,
    description: 'Understand polynomials, their degree and zeroes, and learn to add, subtract and multiply them.',
    lessons: []
  },
  {
    id: 'quadratic-equations',
    title: 'Quadratic Equations',
    subject: 'Mathematics',
    classes: [10],
    classLabel: '10',
    difficulty: 'Advanced',
    available: false,
    description: 'Solve quadratic equations by factorisation and the quadratic formula, and understand the nature of roots.',
    lessons: []
  },
  {
    id: 'force-and-pressure',
    title: 'Force and Pressure',
    subject: 'Science',
    classes: [8],
    classLabel: '8',
    difficulty: 'Beginner',
    available: false,
    description: 'Learn how pushes and pulls change motion and shape, and how pressure works in solids, liquids and air.',
    lessons: []
  },
  {
    id: 'tenses',
    title: 'Tenses and Their Uses',
    subject: 'English',
    classes: [8, 9],
    classLabel: '8–9',
    difficulty: 'Intermediate',
    available: false,
    description: 'Master past, present and future tenses with clear rules and everyday examples.',
    lessons: []
  }
];
