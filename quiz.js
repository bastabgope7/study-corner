/* ==========================================================
   Study Corner — js/quiz.js
   The practice quiz: practice.html?course=linear-equations

   The quiz has four screens, and only one is shown at a time:
   intro → question (one at a time) → results → review

   Everything the quiz needs to remember lives in "state".
   Each screen is drawn from state, so the page always matches it.
   ========================================================== */

(function () {
  const root = document.getElementById('quiz-root');
  if (!root || typeof QUIZZES === 'undefined') {
    return;
  }

  const LETTERS = ['A', 'B', 'C', 'D'];
  const params = new URLSearchParams(window.location.search);
  const courseId = params.get('course') || Object.keys(QUIZZES)[0];
  const course = getCourseById(courseId);
  const quiz = QUIZZES[courseId];

  const state = {
    currentIndex: 0,
    answers: [],     // answers[i] = { selectedIndex, isCorrect } once question i is submitted
    attemptSaved: false
  };

  /* ---------- Small helpers ---------- */
  function totalQuestions() {
    return quiz.questions.length;
  }

  function answeredCount() {
    return state.answers.filter(Boolean).length;
  }

  function correctCount() {
    return state.answers.filter((answer) => answer && answer.isCorrect).length;
  }

  function percentOf(score, total) {
    return total === 0 ? 0 : Math.round((score / total) * 100 * 100) / 100;
  }

  // Draw a screen, then format maths and icons, then move focus to its heading
  function showScreen(html) {
    root.innerHTML = html;
    renderMath(root);
    refreshIcons();
    const heading = root.querySelector('[data-focus]');
    if (heading) {
      heading.focus();
    }
  }

  function performanceMessage(percent) {
    if (percent === 100) return { title: 'Perfect score!', text: 'You have mastered this chapter. Brilliant work.' };
    if (percent >= 80) return { title: 'Excellent work!', text: 'You have a strong understanding. Review any question you missed.' };
    if (percent >= 60) return { title: 'Good effort!', text: 'You know the basics. Review the explanations for the questions you missed.' };
    if (percent >= 40) return { title: 'Keep practising', text: 'Revisit the suggested lesson, then try the quiz again.' };
    return { title: "Don't give up", text: 'Work through the lessons again step by step, then retake the quiz. You will improve.' };
  }

  // Suggest the lesson with the most wrong answers
  function lessonToRevise() {
    const wrongPerLesson = {};
    quiz.questions.forEach((question, index) => {
      const answer = state.answers[index];
      if (answer && !answer.isCorrect) {
        wrongPerLesson[question.lesson] = (wrongPerLesson[question.lesson] || 0) + 1;
      }
    });
    const lessonIds = Object.keys(wrongPerLesson).map(Number);
    if (lessonIds.length === 0) {
      return course.lessons[0];
    }
    const weakest = lessonIds.sort((a, b) => wrongPerLesson[b] - wrongPerLesson[a] || a - b)[0];
    return course.lessons.find((lesson) => lesson.id === weakest) || course.lessons[0];
  }

  /* ---------- Screen 0: quiz not found ---------- */
  function renderNotFound() {
    showScreen(`
      <div class="card empty-state">
        <div class="icon-box icon-box--blue"><i data-lucide="search-x"></i></div>
        <h2 class="card-title" tabindex="-1" data-focus>Quiz not found</h2>
        <p class="card-text">There is no quiz for this course yet. Try the Linear Equations quiz instead.</p>
        <div class="empty-state-actions">
          <a href="practice.html?course=linear-equations" class="btn btn-primary">Open Linear Equations Quiz</a>
          <a href="courses.html" class="btn btn-ghost">Browse Courses</a>
        </div>
      </div>`);
  }

  /* ---------- Screen 1: intro ---------- */
  function renderIntro() {
    const attempts = getQuizAttempts(courseId);
    const best = getBestQuizPercent(courseId);
    const history = best === null
      ? '<p class="quiz-history-note"><i data-lucide="sparkles"></i> This will be your first attempt.</p>'
      : `<p class="quiz-history-note"><i data-lucide="trophy"></i>
           Your best score: <strong>${formatPercent(best)}</strong> ·
           ${attempts.length} ${attempts.length === 1 ? 'attempt' : 'attempts'} so far</p>`;

    showScreen(`
      <div class="card quiz-intro">
        <div class="icon-box icon-box--green"><i data-lucide="clipboard-check"></i></div>
        <p class="quiz-eyebrow">${escapeHTML(course.subject)} · ${escapeHTML(course.title)}</p>
        <h2 class="quiz-intro-title" tabindex="-1" data-focus>${escapeHTML(quiz.title)}</h2>
        <p class="card-text">${escapeHTML(quiz.description)}</p>
        <ul class="quiz-facts plain-list">
          <li><i data-lucide="list-ordered"></i> ${totalQuestions()} questions</li>
          <li><i data-lucide="circle-dot"></i> Multiple choice</li>
          <li><i data-lucide="zap"></i> Instant feedback</li>
          <li><i data-lucide="clock"></i> About ${Math.max(5, totalQuestions())} minutes</li>
        </ul>
        <div class="quiz-rules">
          <h3 class="quiz-rules-title">How it works</h3>
          <ol>
            <li>Choose one answer for each question and press <strong>Submit Answer</strong>.</li>
            <li>You'll see straight away whether you were right, with an explanation.</li>
            <li>Answers can't be changed once submitted, so take your time.</li>
          </ol>
        </div>
        ${history}
        <div class="quiz-intro-actions">
          <button type="button" class="btn btn-primary btn-lg" id="start-quiz">
            Start Quiz <i data-lucide="arrow-right"></i>
          </button>
          <a href="${getCourseUrl(course.id)}" class="btn btn-ghost">Revise lessons first</a>
        </div>
      </div>`);

    document.getElementById('start-quiz').addEventListener('click', () => {
      state.currentIndex = 0;
      renderQuestion();
    });
  }

  /* ---------- Screen 2: one question ---------- */
  function buildQuestionDots() {
    return quiz.questions.map((question, index) => {
      const answer = state.answers[index];
      const isCurrent = index === state.currentIndex;
      // You can jump to questions already answered, or the next one to answer
      const canVisit = Boolean(answer) || index === answeredCount();
      let statusClass = '';
      let statusLabel = 'not answered';
      if (answer) {
        statusClass = answer.isCorrect ? ' is-correct' : ' is-incorrect';
        statusLabel = answer.isCorrect ? 'correct' : 'incorrect';
      }
      return `
        <li>
          <button type="button" class="question-dot${statusClass}${isCurrent ? ' is-current' : ''}"
                  data-question="${index}" ${canVisit ? '' : 'disabled'}
                  aria-label="Question ${index + 1}, ${statusLabel}" ${isCurrent ? 'aria-current="step"' : ''}>
            ${index + 1}
          </button>
        </li>`;
    }).join('');
  }

  function buildOption(question, optionIndex, answer) {
    const isSelected = answer && answer.selectedIndex === optionIndex;
    const isCorrectOption = optionIndex === question.correctIndex;
    let stateClass = '';
    let stateIcon = '';
    // Colours and icons are only added AFTER the answer is submitted
    if (answer && isCorrectOption) {
      stateClass = ' is-correct';
      stateIcon = '<span class="option-state"><i data-lucide="circle-check"></i><span class="visually-hidden">Correct answer</span></span>';
    } else if (answer && isSelected) {
      stateClass = ' is-incorrect';
      stateIcon = '<span class="option-state"><i data-lucide="circle-x"></i><span class="visually-hidden">Your answer</span></span>';
    }
    return `
      <label class="option${stateClass}">
        <input type="radio" name="answer" value="${optionIndex}" ${isSelected ? 'checked' : ''} ${answer ? 'disabled' : ''}>
        <span class="option-letter" aria-hidden="true">${LETTERS[optionIndex]}</span>
        <span class="option-text">${question.options[optionIndex]}</span>
        ${stateIcon}
      </label>`;
  }

  function buildFeedback(question, answer) {
    if (!answer) {
      return '';
    }
    const correctLetter = LETTERS[question.correctIndex];
    return answer.isCorrect
      ? `<div class="feedback feedback--correct">
           <p class="feedback-title"><i data-lucide="circle-check"></i> Correct! Well done.</p>
           <p class="feedback-text">${question.explanation}</p>
         </div>`
      : `<div class="feedback feedback--incorrect">
           <p class="feedback-title"><i data-lucide="circle-x"></i> Not quite. The correct answer is ${correctLetter}: <span>${question.options[question.correctIndex]}</span></p>
           <p class="feedback-text">${question.explanation}</p>
         </div>`;
  }

  function renderQuestion() {
    const index = state.currentIndex;
    const question = quiz.questions[index];
    const answer = state.answers[index];
    const isLast = index === totalQuestions() - 1;
    const answeredPercent = percentOf(answeredCount(), totalQuestions());
    const nextLabel = isLast ? 'See Results' : 'Next Question';

    showScreen(`
      <div class="quiz-shell">
        <div class="quiz-topbar">
          <p class="quiz-counter">Question <strong>${index + 1}</strong> of ${totalQuestions()}</p>
          <p class="quiz-answered">${answeredCount()} answered · ${correctCount()} correct</p>
        </div>
        <div class="progress-bar quiz-progress" role="progressbar" aria-label="Questions answered"
             aria-valuemin="0" aria-valuemax="100" aria-valuenow="${answeredPercent}">
          <span class="progress-bar-fill" id="quiz-progress-fill"></span>
        </div>
        <nav aria-label="Quiz questions">
          <ol class="question-dots plain-list">${buildQuestionDots()}</ol>
        </nav>

        <form class="card question-card" id="question-form" novalidate>
          <fieldset class="question-fieldset">
            <legend class="question-legend">
              <span class="question-number">Question ${index + 1}</span>
              <span class="question-text" tabindex="-1" data-focus>${question.text}</span>
            </legend>
            <div class="option-list">
              ${question.options.map((option, optionIndex) => buildOption(question, optionIndex, answer)).join('')}
            </div>
          </fieldset>

          <p class="form-error" id="answer-error" role="alert" hidden>
            <i data-lucide="circle-alert"></i> Please choose an answer before submitting.
          </p>
          <div id="feedback" aria-live="polite">${buildFeedback(question, answer)}</div>

          <div class="question-actions">
            <button type="button" class="btn btn-ghost" id="previous-question" ${index === 0 ? 'disabled' : ''}>
              <i data-lucide="arrow-left"></i> Previous
            </button>
            ${answer
              ? `<button type="button" class="btn btn-primary" id="next-question">${nextLabel} <i data-lucide="arrow-right"></i></button>`
              : '<button type="submit" class="btn btn-primary" id="submit-answer">Submit Answer</button>'}
          </div>
        </form>
      </div>`);

    document.getElementById('quiz-progress-fill').style.width = `${answeredPercent}%`;
    attachQuestionEvents();
  }

  function attachQuestionEvents() {
    const form = document.getElementById('question-form');
    const error = document.getElementById('answer-error');

    // Hide the "choose an answer" message as soon as an option is picked
    form.addEventListener('change', () => {
      error.hidden = true;
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      submitAnswer(form, error);
    });

    document.getElementById('previous-question').addEventListener('click', () => {
      if (state.currentIndex > 0) {
        state.currentIndex -= 1;
        renderQuestion();
      }
    });

    const nextButton = document.getElementById('next-question');
    if (nextButton) {
      nextButton.addEventListener('click', goToNext);
    }

    root.querySelectorAll('.question-dot').forEach((dot) => {
      dot.addEventListener('click', () => {
        state.currentIndex = Number(dot.dataset.question);
        renderQuestion();
      });
    });
  }

  function submitAnswer(form, error) {
    const index = state.currentIndex;

    // Prevent a second submission for the same question
    if (state.answers[index]) {
      return;
    }

    const selected = form.querySelector('input[name="answer"]:checked');
    if (!selected) {
      error.hidden = false;
      return;
    }

    const selectedIndex = Number(selected.value);
    state.answers[index] = {
      selectedIndex: selectedIndex,
      isCorrect: selectedIndex === quiz.questions[index].correctIndex
    };

    renderQuestion();
    // Keep keyboard users on the button they will need next
    document.getElementById('next-question').focus();
  }

  function goToNext() {
    if (state.currentIndex < totalQuestions() - 1) {
      state.currentIndex += 1;
      renderQuestion();
    } else if (answeredCount() === totalQuestions()) {
      renderResults();
    } else {
      // Last question answered but an earlier one isn't: go to the first unanswered
      state.currentIndex = state.answers.findIndex((answer, i) => !answer && i < totalQuestions());
      if (state.currentIndex === -1) {
        state.currentIndex = state.answers.length;
      }
      renderQuestion();
    }
  }

  /* ---------- Screen 3: results ---------- */
  function renderResults() {
    const total = totalQuestions();
    const score = correctCount();
    const incorrect = total - score;
    const percent = percentOf(score, total);
    const message = performanceMessage(percent);
    const revise = lessonToRevise();

    // Save the attempt only once, even if this screen is shown again
    let saveNote = '';
    if (!state.attemptSaved) {
      const saved = saveQuizAttempt({ courseId, quizTitle: quiz.title, score, total, percent });
      state.attemptSaved = true;
      state.saveFailed = !saved;
    }
    if (state.saveFailed) {
      saveNote = '<p class="form-error"><i data-lucide="circle-alert"></i> Your browser blocked saving this score, so it won\'t appear on the Progress page.</p>';
    }

    showScreen(`
      <div class="card quiz-results">
        <div class="score-ring" id="score-ring" aria-hidden="true">
          <span class="score-ring-value">${formatPercent(percent)}</span>
        </div>
        <h2 class="results-title" tabindex="-1" data-focus>${message.title}</h2>
        <p class="card-text results-text">${message.text}</p>

        <dl class="results-stats">
          <div class="stat"><dt>Final score</dt><dd>${score} / ${total}</dd></div>
          <div class="stat"><dt>Total questions</dt><dd>${total}</dd></div>
          <div class="stat stat--correct"><dt>Correct</dt><dd>${score}</dd></div>
          <div class="stat stat--incorrect"><dt>Incorrect</dt><dd>${incorrect}</dd></div>
          <div class="stat"><dt>Percentage</dt><dd>${formatPercent(percent)}</dd></div>
        </dl>
        ${saveNote}

        <div class="results-actions">
          <button type="button" class="btn btn-primary" id="review-answers">
            <i data-lucide="list-checks"></i> Review Answers
          </button>
          <button type="button" class="btn btn-secondary" id="retake-quiz">
            <i data-lucide="rotate-ccw"></i> Retake Quiz
          </button>
          <a href="${getLessonUrl(course.id, revise.id)}" class="btn btn-ghost">
            <i data-lucide="book-open-text"></i> Back to Lesson ${revise.id}
          </a>
        </div>
        <p class="results-footnote">
          ${incorrect > 0
            ? `Suggested revision: <strong>Lesson ${revise.id}: ${escapeHTML(revise.title)}</strong>.`
            : 'Your score has been saved. See all your attempts on the <a href="progress.html">Progress</a> page.'}
        </p>
      </div>`);

    document.getElementById('score-ring').style.setProperty('--score', String(percent));
    document.getElementById('review-answers').addEventListener('click', renderReview);
    document.getElementById('retake-quiz').addEventListener('click', retakeQuiz);
  }

  /* ---------- Screen 4: review ---------- */
  function renderReview() {
    const items = quiz.questions.map((question, index) => {
      const answer = state.answers[index];
      const isCorrect = answer && answer.isCorrect;
      const yourAnswer = answer
        ? `${LETTERS[answer.selectedIndex]}. ${question.options[answer.selectedIndex]}`
        : 'Not answered';
      return `
        <li class="card review-item ${isCorrect ? 'is-correct' : 'is-incorrect'}">
          <div class="review-head">
            <span class="review-number">Question ${index + 1}</span>
            <span class="badge ${isCorrect ? 'badge-success' : 'badge-danger'}">
              <i data-lucide="${isCorrect ? 'check' : 'x'}"></i> ${isCorrect ? 'Correct' : 'Incorrect'}
            </span>
          </div>
          <p class="review-question">${question.text}</p>
          <dl class="review-answers">
            <div><dt>Your answer</dt><dd>${yourAnswer}</dd></div>
            ${isCorrect ? '' : `<div><dt>Correct answer</dt><dd>${LETTERS[question.correctIndex]}. ${question.options[question.correctIndex]}</dd></div>`}
          </dl>
          <p class="review-explanation"><strong>Explanation:</strong> ${question.explanation}</p>
        </li>`;
    }).join('');

    showScreen(`
      <div class="review-header">
        <h2 class="block-title" tabindex="-1" data-focus>Review your answers</h2>
        <p class="card-text">You scored ${correctCount()} out of ${totalQuestions()}. Read each explanation, especially for the ones you missed.</p>
      </div>
      <ol class="review-list plain-list">${items}</ol>
      <div class="review-actions">
        <button type="button" class="btn btn-ghost" id="back-to-results"><i data-lucide="arrow-left"></i> Back to Results</button>
        <button type="button" class="btn btn-primary" id="retake-from-review"><i data-lucide="rotate-ccw"></i> Retake Quiz</button>
      </div>`);

    document.getElementById('back-to-results').addEventListener('click', renderResults);
    document.getElementById('retake-from-review').addEventListener('click', retakeQuiz);
  }

  function retakeQuiz() {
    state.currentIndex = 0;
    state.answers = [];
    state.attemptSaved = false;
    state.saveFailed = false;
    renderQuestion();
  }

  /* ---------- Start ---------- */
  if (!quiz || !course || !course.available) {
    renderNotFound();
    return;
  }
  document.title = `${quiz.title} — Study Corner`;
  renderIntro();
})();
