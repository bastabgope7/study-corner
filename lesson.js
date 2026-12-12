/* ==========================================================
   Study Corner — js/lesson.js
   ONE page shows every lesson. The address says which one:
   lesson.html?course=linear-equations&lesson=2

   1. Find the course (course-data.js) and its content (lessons.js)
   2. Build the sidebar and the lesson
   3. Turn $...$ maths into proper equations with KaTeX
   4. Save progress when the lesson is opened and completed
   ========================================================== */

(function () {
  const root = document.getElementById('lesson-root');
  if (!root) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const course = getCourseById(params.get('course'));
  const lessonId = Number(params.get('lesson'));

  const lesson = course ? course.lessons.find((item) => item.id === lessonId) : null;
  const content = course && lesson && typeof LESSON_CONTENT !== 'undefined' && LESSON_CONTENT[course.id]
    ? LESSON_CONTENT[course.id][lessonId]
    : null;

  /* ---------- Lesson not found ---------- */
  function renderNotFound() {
    document.title = 'Lesson not found — Study Corner';
    root.innerHTML = `
      <section class="section">
        <div class="container">
          <div class="card empty-state">
            <div class="icon-box icon-box--blue"><i data-lucide="search-x"></i></div>
            <h1 class="card-title">Lesson not found</h1>
            <p class="card-text">This lesson link may be incorrect. Choose a lesson from the course page instead.</p>
            <div class="empty-state-actions">
              <a href="${course && course.available ? getCourseUrl(course.id) : 'courses.html'}" class="btn btn-primary">
                ${course && course.available ? 'Go to Course' : 'Browse Courses'}
              </a>
              <a href="index.html" class="btn btn-ghost">Back to Home</a>
            </div>
          </div>
        </div>
      </section>`;
    refreshIcons();
  }

  /* ---------- Sidebar ---------- */
  function buildSidebar() {
    const progress = getCourseProgress(course);
    const position = course.lessons.findIndex((item) => item.id === lesson.id) + 1;

    const links = course.lessons.map((item) => {
      const status = getLessonStatus(course.id, item.id);
      const isActive = item.id === lesson.id;
      const index = status === 'completed' ? '<i data-lucide="check"></i>' : String(item.id);
      return `
        <li>
          <a href="${getLessonUrl(course.id, item.id)}"
             class="lesson-nav-link is-${status}${isActive ? ' is-active' : ''}"
             ${isActive ? 'aria-current="page"' : ''}>
            <span class="lesson-nav-index" aria-hidden="true">${index}</span>
            <span class="lesson-nav-text">
              <span class="lesson-nav-title">${escapeHTML(item.title)}</span>
              <span class="lesson-nav-meta">${item.durationMinutes} min · ${LESSON_STATUS_LABELS[status]}</span>
            </span>
          </a>
        </li>`;
    }).join('');

    return `
      <button class="lesson-nav-toggle" type="button" aria-expanded="false" aria-controls="lesson-nav-panel">
        <span><i data-lucide="list"></i> Lesson ${position} of ${course.lessons.length}</span>
        <span class="lesson-nav-toggle-hint">All lessons <i data-lucide="chevron-down"></i></span>
      </button>
      <div class="lesson-nav-panel" id="lesson-nav-panel">
        <a href="${getCourseUrl(course.id)}" class="sidebar-course-link">
          <i data-lucide="arrow-left"></i> ${escapeHTML(course.title)}
        </a>
        <div class="sidebar-progress">
          <p class="sidebar-progress-label">
            <span>Course progress</span>
            <strong id="sidebar-progress-text">${formatPercent(progress.percent)}</strong>
          </p>
          <div class="progress-bar" role="progressbar" aria-label="Course completion"
               aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progress.percent}" id="sidebar-progress-bar">
            <span class="progress-bar-fill" id="sidebar-progress-fill"></span>
          </div>
        </div>
        <nav aria-label="Lessons in this course">
          <ol class="lesson-nav plain-list">${links}</ol>
        </nav>
        <a href="practice.html?course=${encodeURIComponent(course.id)}" class="btn btn-secondary btn-sm btn-block">
          <i data-lucide="clipboard-check"></i> Take Quiz
        </a>
      </div>`;
  }

  /* ---------- Lesson sections ---------- */
  function buildObjectives() {
    return `
      <section class="lesson-block lesson-objectives" aria-labelledby="objectives-heading">
        <h2 class="lesson-block-title" id="objectives-heading">
          <i data-lucide="target"></i> Learning objectives
        </h2>
        <p class="lesson-objectives-intro">By the end of this lesson, you will be able to:</p>
        <ul class="check-list plain-list">
          ${content.objectives.map((item) => `<li><i data-lucide="circle-check"></i><span>${item}</span></li>`).join('')}
        </ul>
      </section>`;
  }

  function buildConcepts() {
    return `
      <section class="lesson-block" aria-labelledby="concepts-heading">
        <h2 class="lesson-block-title" id="concepts-heading"><i data-lucide="lightbulb"></i> Concept explanation</h2>
        ${content.concepts.map((concept) => `
          <div class="concept">
            <h3 class="concept-title">${concept.heading}</h3>
            <div class="lesson-prose">${concept.html}</div>
          </div>`).join('')}
      </section>`;
  }

  function buildDefinitions() {
    return `
      <section class="lesson-block" aria-labelledby="definitions-heading">
        <h2 class="lesson-block-title" id="definitions-heading"><i data-lucide="book-marked"></i> Important definitions</h2>
        <dl class="definition-list">
          ${content.definitions.map((item) => `
            <div class="definition-item">
              <dt>${item.term}</dt>
              <dd>${item.meaning}</dd>
            </div>`).join('')}
        </dl>
      </section>`;
  }

  function buildExamples() {
    return `
      <section class="lesson-block" aria-labelledby="examples-heading">
        <h2 class="lesson-block-title" id="examples-heading"><i data-lucide="pencil-line"></i> Worked examples</h2>
        ${content.examples.map((example, exampleIndex) => `
          <article class="example-card">
            <p class="example-label">Example ${exampleIndex + 1}</p>
            <h3 class="example-title">${example.title}</h3>
            <div class="example-problem lesson-prose">${example.problem}</div>
            <ol class="solution-steps plain-list">
              ${example.steps.map((step, stepIndex) => `
                <li class="solution-step">
                  <span class="step-label">Step ${stepIndex + 1}</span>
                  <p class="step-text">${step.text}</p>
                  ${step.math ? `<div class="step-math">$$${escapeHTML(step.math)}$$</div>` : ''}
                </li>`).join('')}
            </ol>
            <p class="example-answer"><i data-lucide="circle-check"></i><span>${example.answer}</span></p>
          </article>`).join('')}
      </section>`;
  }

  function buildMistakes() {
    return `
      <section class="lesson-block" aria-labelledby="mistakes-heading">
        <h2 class="lesson-block-title" id="mistakes-heading"><i data-lucide="triangle-alert"></i> Common mistakes</h2>
        <div class="mistake-list">
          ${content.mistakes.map((mistake) => `
            <div class="mistake-card">
              <h3 class="mistake-title">${mistake.title}</h3>
              <p class="mistake-text">${mistake.explanation}</p>
              ${mistake.wrong ? `
                <div class="mistake-compare">
                  <div class="compare-box compare-box--wrong">
                    <span class="compare-label"><i data-lucide="x"></i> Wrong</span>
                    <div class="compare-math">$${escapeHTML(mistake.wrong)}$</div>
                  </div>
                  <div class="compare-box compare-box--right">
                    <span class="compare-label"><i data-lucide="check"></i> Correct</span>
                    <div class="compare-math">$${escapeHTML(mistake.right)}$</div>
                  </div>
                </div>` : ''}
            </div>`).join('')}
        </div>
      </section>`;
  }

  function buildRecap() {
    return `
      <section class="lesson-block lesson-recap" aria-labelledby="recap-heading">
        <h2 class="lesson-block-title" id="recap-heading"><i data-lucide="list-checks"></i> Quick recap</h2>
        <ul class="recap-list">
          ${content.recap.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </section>`;
  }

  function buildFooter() {
    const index = course.lessons.findIndex((item) => item.id === lesson.id);
    const previousLesson = course.lessons[index - 1];
    const nextLesson = course.lessons[index + 1];

    const previousLink = previousLesson
      ? `<a href="${getLessonUrl(course.id, previousLesson.id)}" class="btn btn-ghost lesson-nav-button">
           <i data-lucide="arrow-left"></i>
           <span><span class="nav-button-hint">Previous Lesson</span>${escapeHTML(previousLesson.title)}</span>
         </a>`
      : `<a href="${getCourseUrl(course.id)}" class="btn btn-ghost lesson-nav-button">
           <i data-lucide="arrow-left"></i>
           <span><span class="nav-button-hint">Back to</span>Course overview</span>
         </a>`;

    const nextLink = nextLesson
      ? `<a href="${getLessonUrl(course.id, nextLesson.id)}" class="btn btn-ghost lesson-nav-button lesson-nav-button--next">
           <span><span class="nav-button-hint">Next Lesson</span>${escapeHTML(nextLesson.title)}</span>
           <i data-lucide="arrow-right"></i>
         </a>`
      : `<a href="${getCourseUrl(course.id)}" class="btn btn-ghost lesson-nav-button lesson-nav-button--next">
           <span><span class="nav-button-hint">Finished all lessons?</span>Course overview</span>
           <i data-lucide="arrow-right"></i>
         </a>`;

    return `
      <footer class="lesson-footer">
        <div class="completion-panel">
          <div>
            <h2 class="completion-title">Finished this lesson?</h2>
            <p class="completion-text" id="completion-message" role="status" aria-live="polite">
              Mark it as completed to update your progress.
            </p>
          </div>
          <div class="completion-actions">
            <button type="button" class="btn btn-success" id="complete-button">
              <i data-lucide="circle-check"></i> <span>Mark as Completed</span>
            </button>
            <a href="practice.html?course=${encodeURIComponent(course.id)}" class="btn btn-secondary">
              <i data-lucide="clipboard-check"></i> Take Quiz
            </a>
          </div>
        </div>
        <nav class="lesson-pagination" aria-label="Previous and next lesson">
          ${previousLink}
          ${nextLink}
        </nav>
      </footer>`;
  }

  /* ---------- Whole page ---------- */
  function renderLesson() {
    const position = course.lessons.findIndex((item) => item.id === lesson.id) + 1;
    document.title = `${lesson.title} — Study Corner`;

    root.innerHTML = `
      <div class="container lesson-layout">
        <aside class="lesson-sidebar" id="lesson-sidebar">${buildSidebar()}</aside>

        <article class="card lesson-content">
          <header class="lesson-header">
            <p class="lesson-kicker">
              <span class="badge badge-primary">${escapeHTML(course.subject)}</span>
              <span>Lesson ${position} of ${course.lessons.length}</span>
              <span aria-hidden="true">·</span>
              <span><i data-lucide="clock"></i> ${lesson.durationMinutes} min read</span>
            </p>
            <h1 class="lesson-heading">${escapeHTML(lesson.title)}</h1>
            <p class="lesson-intro">${content.introduction}</p>
          </header>
          ${buildObjectives()}
          ${buildConcepts()}
          ${buildDefinitions()}
          ${buildExamples()}
          ${buildMistakes()}
          ${buildRecap()}
          ${buildFooter()}
        </article>
      </div>`;

    setupSidebarToggle();
    setupCompleteButton();
    updateProgressDisplay();
    renderMath(root);
    refreshIcons();
  }

  /* ---------- Interactions ---------- */
  function setupSidebarToggle() {
    const sidebar = document.getElementById('lesson-sidebar');
    const toggle = sidebar.querySelector('.lesson-nav-toggle');
    toggle.addEventListener('click', () => {
      const isOpen = sidebar.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  function showCompletedState(button) {
    button.classList.add('is-done');
    button.setAttribute('aria-disabled', 'true');
    button.querySelector('span').textContent = 'Completed';
  }

  function setupCompleteButton() {
    const button = document.getElementById('complete-button');
    const message = document.getElementById('completion-message');

    if (getLessonStatus(course.id, lesson.id) === 'completed') {
      showCompletedState(button);
      message.textContent = 'You have completed this lesson. You can review it any time.';
    }

    button.addEventListener('click', () => {
      if (button.classList.contains('is-done')) {
        return;
      }
      const saved = markLessonCompleted(course.id, lesson.id);
      if (!saved) {
        message.textContent = 'Sorry, your browser blocked saving progress (private mode or storage turned off).';
        message.classList.add('is-error');
        return;
      }
      showCompletedState(button);
      message.textContent = 'Lesson completed! Your progress has been saved.';
      updateProgressDisplay();
      updateSidebarStatus();
    });
  }

  function updateProgressDisplay() {
    const progress = getCourseProgress(course);
    document.getElementById('sidebar-progress-text').textContent = formatPercent(progress.percent);
    document.getElementById('sidebar-progress-bar').setAttribute('aria-valuenow', String(progress.percent));
    document.getElementById('sidebar-progress-fill').style.width = `${progress.percent}%`;
  }

  function updateSidebarStatus() {
    const activeLink = document.querySelector('.lesson-nav-link.is-active');
    if (!activeLink) {
      return;
    }
    activeLink.classList.remove('is-in-progress', 'is-not-started');
    activeLink.classList.add('is-completed');
    activeLink.querySelector('.lesson-nav-index').innerHTML = '<i data-lucide="check"></i>';
    activeLink.querySelector('.lesson-nav-meta').textContent =
      `${lesson.durationMinutes} min · ${LESSON_STATUS_LABELS.completed}`;
    refreshIcons();
  }

  /* ---------- Start ---------- */
  if (!course || !course.available || !lesson || !content) {
    renderNotFound();
    return;
  }

  markLessonStarted(course.id, lesson.id); // opening a lesson makes it "In Progress"
  renderLesson();
})();
