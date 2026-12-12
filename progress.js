/* ==========================================================
   Study Corner — js/progress.js
   The Progress dashboard. Every number here is calculated from
   the data saved in localStorage (see js/storage.js); nothing
   is hard-coded. Refreshing the page never erases progress.
   ========================================================== */

(function () {
  const root = document.getElementById('progress-root');
  if (!root) {
    return;
  }

  const STATUS_BADGE = {
    'completed': 'badge-success',
    'in-progress': 'badge-primary',
    'not-started': 'badge-muted'
  };

  // Only courses with real lessons count towards progress
  const availableCourses = COURSES.filter((course) => course.available);

  /* ---------- Calculations ---------- */
  function calculateStats() {
    let totalLessons = 0;
    let completedLessons = 0;
    availableCourses.forEach((course) => {
      const progress = getCourseProgress(course);
      totalLessons += progress.total;
      completedLessons += progress.completed;
    });

    const attempts = getQuizAttempts();
    const averageScore = attempts.length === 0
      ? null
      : Math.round((attempts.reduce((sum, attempt) => sum + attempt.percent, 0) / attempts.length) * 100) / 100;

    // e.g. 2 of 3 lessons → 2 / 3 × 100 = 66.67%
    const completionPercent = totalLessons === 0
      ? 0
      : Math.round((completedLessons / totalLessons) * 100 * 100) / 100;

    return {
      totalLessons: totalLessons,
      completedLessons: completedLessons,
      remainingLessons: totalLessons - completedLessons,
      completionPercent: completionPercent,
      attemptCount: attempts.length,
      averageScore: averageScore
    };
  }

  // The first unfinished lesson in any course, for "Continue Learning"
  function findContinueTarget() {
    for (const course of availableCourses) {
      const nextLesson = getNextLesson(course);
      if (nextLesson) {
        return { course: course, lesson: nextLesson };
      }
    }
    return null;
  }

  function formatDate(isoText) {
    const date = new Date(isoText);
    if (Number.isNaN(date.getTime())) {
      return 'Unknown date';
    }
    const day = date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    const time = date.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
    return `${day}, ${time}`;
  }

  /* ---------- Sections ---------- */
  function buildOverview(stats) {
    const target = findContinueTarget();
    const hasAnyActivity = stats.completedLessons > 0 || stats.attemptCount > 0 ||
      availableCourses.some((course) => course.lessons.some(
        (lesson) => getLessonStatus(course.id, lesson.id) !== 'not-started'));

    let heading;
    let text;
    let button;

    if (target) {
      const started = getLessonStatus(target.course.id, target.lesson.id) === 'in-progress';
      heading = hasAnyActivity ? 'Keep going, you\'re doing well!' : 'Welcome! Let\'s start learning.';
      text = `${started ? 'Pick up where you left off' : 'Up next'}: <strong>Lesson ${target.lesson.id} · ${escapeHTML(target.lesson.title)}</strong>`;
      button = `<a href="${getLessonUrl(target.course.id, target.lesson.id)}" class="btn btn-primary btn-lg" id="continue-learning">
                  Continue Learning <i data-lucide="arrow-right"></i>
                </a>`;
    } else {
      heading = 'All lessons completed!';
      text = 'You have finished every lesson. Test yourself with the quiz or review any lesson.';
      button = `<a href="practice.html?course=${encodeURIComponent(availableCourses[0].id)}" class="btn btn-primary btn-lg" id="continue-learning">
                  Take the Quiz <i data-lucide="arrow-right"></i>
                </a>`;
    }

    return `
      <div class="card overview-card">
        <div class="score-ring overview-ring" id="overall-ring" role="img"
             aria-label="Overall completion ${formatPercent(stats.completionPercent)}">
          <span class="score-ring-value">${formatPercent(stats.completionPercent)}</span>
        </div>
        <div class="overview-text">
          <p class="overview-label">Overall completion</p>
          <h2 class="overview-heading">${heading}</h2>
          <p class="card-text">${text}</p>
        </div>
        <div class="overview-action">${button}</div>
      </div>`;
  }

  function buildStats(stats) {
    const cards = [
      { label: 'Total lessons', value: stats.totalLessons, icon: 'layers', color: 'blue' },
      { label: 'Completed lessons', value: stats.completedLessons, icon: 'circle-check', color: 'green' },
      { label: 'Remaining lessons', value: stats.remainingLessons, icon: 'hourglass', color: 'navy' },
      { label: 'Quiz attempts', value: stats.attemptCount, icon: 'clipboard-check', color: 'blue' },
      {
        label: 'Average quiz score',
        value: stats.averageScore === null ? '–' : formatPercent(stats.averageScore),
        icon: 'chart-no-axes-column',
        color: 'green'
      }
    ];

    return `
      <h2 class="visually-hidden">Statistics</h2>
      <ul class="stats-grid plain-list">
        ${cards.map((card) => `
          <li class="card stat-card">
            <div class="icon-box icon-box--${card.color}"><i data-lucide="${card.icon}"></i></div>
            <p class="stat-card-value">${card.value}</p>
            <p class="stat-card-label">${card.label}</p>
          </li>`).join('')}
      </ul>`;
  }

  function buildCourseProgress() {
    return availableCourses.map((course) => {
      const progress = getCourseProgress(course);
      const rows = course.lessons.map((lesson) => {
        const status = getLessonStatus(course.id, lesson.id);
        return `
          <li class="progress-lesson">
            <span class="progress-lesson-index is-${status}" aria-hidden="true">
              ${status === 'completed' ? '<i data-lucide="check"></i>' : lesson.id}
            </span>
            <a href="${getLessonUrl(course.id, lesson.id)}" class="progress-lesson-title">${escapeHTML(lesson.title)}</a>
            <span class="badge ${STATUS_BADGE[status]}">${LESSON_STATUS_LABELS[status]}</span>
          </li>`;
      }).join('');

      return `
        <article class="card course-progress-card">
          <div class="course-progress-head">
            <div>
              <p class="course-meta-line">${escapeHTML(course.subject)} · Class ${escapeHTML(course.classLabel)}</p>
              <h3 class="course-progress-title">
                <a href="${getCourseUrl(course.id)}">${escapeHTML(course.title)}</a>
              </h3>
            </div>
            <p class="course-progress-percent">${formatPercent(progress.percent)}</p>
          </div>
          <div class="progress-bar" role="progressbar" aria-label="${escapeHTML(course.title)} completion"
               aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progress.percent}">
            <span class="progress-bar-fill" data-width="${progress.percent}"></span>
          </div>
          <p class="course-progress-summary">${progress.completed} of ${progress.total} lessons completed</p>
          <ol class="progress-lesson-list plain-list">${rows}</ol>
        </article>`;
    }).join('');
  }

  function buildQuizHistory() {
    const attempts = getQuizAttempts();

    if (attempts.length === 0) {
      return `
        <div class="card empty-state history-empty">
          <div class="icon-box icon-box--green"><i data-lucide="clipboard-list"></i></div>
          <h3 class="card-title">No quiz attempts yet</h3>
          <p class="card-text">Take a quiz and your scores will appear here.</p>
          <div class="empty-state-actions">
            <a href="practice.html?course=${encodeURIComponent(availableCourses[0].id)}" class="btn btn-primary">Take a Quiz</a>
          </div>
        </div>`;
    }

    // Highest score for each quiz
    const bestByCourse = {};
    attempts.forEach((attempt) => {
      bestByCourse[attempt.courseId] = Math.max(bestByCourse[attempt.courseId] || 0, attempt.percent);
    });

    const summaries = Object.keys(bestByCourse).map((courseId) => {
      const course = getCourseById(courseId);
      const count = attempts.filter((attempt) => attempt.courseId === courseId).length;
      return `
        <div class="best-score">
          <i data-lucide="trophy"></i>
          <span>
            <span class="best-score-label">Highest score · ${escapeHTML(course ? course.title : courseId)}</span>
            <strong>${formatPercent(bestByCourse[courseId])}</strong>
            <span class="best-score-count">from ${count} ${count === 1 ? 'attempt' : 'attempts'}</span>
          </span>
        </div>`;
    }).join('');

    // Newest first; mark the first attempt that reached the highest score
    const markedBest = {};
    const rows = attempts
      .map((attempt, index) => ({ attempt: attempt, index: index }))
      .sort((a, b) => new Date(b.attempt.date) - new Date(a.attempt.date) || b.index - a.index)
      .map(({ attempt }) => {
        const isBest = attempt.percent === bestByCourse[attempt.courseId] && !markedBest[attempt.courseId];
        if (isBest) {
          markedBest[attempt.courseId] = true;
        }
        return `
          <tr>
            <td data-label="Quiz">${escapeHTML(attempt.quizTitle || 'Quiz')}</td>
            <td data-label="Score">${attempt.score} / ${attempt.total}</td>
            <td data-label="Percentage">
              ${formatPercent(attempt.percent)}
              ${isBest ? '<span class="badge badge-success">Best</span>' : ''}
            </td>
            <td data-label="Date attempted">${formatDate(attempt.date)}</td>
          </tr>`;
      }).join('');

    return `
      ${summaries}
      <div class="card history-card">
        <table class="history-table">
          <caption class="visually-hidden">Quiz attempts, newest first</caption>
          <thead>
            <tr>
              <th scope="col">Quiz</th>
              <th scope="col">Score</th>
              <th scope="col">Percentage</th>
              <th scope="col">Date attempted</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>`;
  }

  function buildDataSection() {
    return `
      <section class="card data-card" aria-labelledby="data-heading">
        <div class="data-card-text">
          <h2 class="block-title" id="data-heading"><i data-lucide="hard-drive"></i> Where your progress is saved</h2>
          <p class="card-text">
            Your progress is stored in this browser on this device using <strong>localStorage</strong>.
            It is not sent anywhere and does not sync between devices or browsers.
            Clearing your browser data or using private browsing will remove it.
          </p>
        </div>
        <div class="reset-area" id="reset-area">
          <button type="button" class="btn btn-danger-outline" id="reset-button">
            <i data-lucide="rotate-ccw"></i> Reset all progress
          </button>
        </div>
      </section>`;
  }

  /* ---------- Reset with confirmation ---------- */
  function showResetConfirmation() {
    const area = document.getElementById('reset-area');
    area.innerHTML = `
      <div class="reset-confirm" role="alertdialog" aria-labelledby="reset-question" aria-describedby="reset-warning">
        <p class="reset-question" id="reset-question"><strong>Delete all saved progress?</strong></p>
        <p class="reset-warning" id="reset-warning">Completed lessons and quiz history will be removed. This cannot be undone.</p>
        <div class="reset-actions">
          <button type="button" class="btn btn-ghost" id="reset-cancel">Cancel</button>
          <button type="button" class="btn btn-danger" id="reset-confirm">Yes, reset</button>
        </div>
      </div>`;
    document.getElementById('reset-cancel').addEventListener('click', () => {
      render();
      document.getElementById('reset-button').focus();
    });
    document.getElementById('reset-confirm').addEventListener('click', () => {
      const ok = resetProgress();
      render(ok ? 'Your progress has been reset.' : 'Sorry, your browser blocked resetting progress.');
    });
    document.getElementById('reset-cancel').focus();
  }

  /* ---------- Whole page ---------- */
  function render(statusMessage) {
    const stats = calculateStats();

    root.innerHTML = `
      <p class="status-message" id="status-message" role="status" aria-live="polite">${statusMessage ? escapeHTML(statusMessage) : ''}</p>
      ${buildOverview(stats)}
      ${buildStats(stats)}
      <div class="dashboard-columns">
        <section aria-labelledby="course-progress-heading">
          <h2 class="block-title" id="course-progress-heading">Course progress</h2>
          ${buildCourseProgress()}
        </section>
        <section aria-labelledby="quiz-history-heading">
          <h2 class="block-title" id="quiz-history-heading">Quiz history</h2>
          ${buildQuizHistory()}
        </section>
      </div>
      ${buildDataSection()}`;

    // Widths come from saved data, so they are set here rather than in CSS
    document.getElementById('overall-ring').style.setProperty('--score', String(stats.completionPercent));
    root.querySelectorAll('.progress-bar-fill[data-width]').forEach((bar) => {
      bar.style.width = `${bar.dataset.width}%`;
    });
    document.getElementById('status-message').hidden = !statusMessage;
    document.getElementById('reset-button').addEventListener('click', showResetConfirmation);

    refreshIcons();
  }

  render();

  // Coming back with the Back button: show the latest saved data
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      render();
    }
  });
})();
