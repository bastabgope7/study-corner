/* ==========================================================
   Study Corner — js/course-details.js
   Builds the Course Details page for the course named in the
   address, e.g. course-details.html?course=linear-equations
   ========================================================== */

(function () {
  const root = document.getElementById('course-root');
  if (!root) {
    return;
  }

  const STATUS_BADGE = {
    'completed': 'badge-success',
    'in-progress': 'badge-primary',
    'not-started': 'badge-muted'
  };

  const params = new URLSearchParams(window.location.search);
  const course = getCourseById(params.get('course'));

  /* ---------- Course missing or not ready yet ---------- */
  function renderUnavailable() {
    const isComingSoon = course && !course.available;
    const heading = isComingSoon ? `${escapeHTML(course.title)} is coming soon` : 'Course not found';
    const message = isComingSoon
      ? 'We are still preparing the lessons for this course. Try Linear Equations in One Variable in the meantime.'
      : 'This course link may be incorrect or the course may have moved. Browse all courses to find what you need.';

    document.title = `${isComingSoon ? course.title : 'Course not found'} — Study Corner`;
    root.innerHTML = `
      <section class="section">
        <div class="container">
          <div class="card empty-state">
            <div class="icon-box icon-box--blue"><i data-lucide="${isComingSoon ? 'clock' : 'search-x'}"></i></div>
            <h1 class="card-title">${heading}</h1>
            <p class="card-text">${message}</p>
            <div class="empty-state-actions">
              <a href="courses.html" class="btn btn-primary">Browse Courses</a>
              <a href="index.html" class="btn btn-ghost">Back to Home</a>
            </div>
          </div>
        </div>
      </section>`;
    refreshIcons();
  }

  /* ---------- Main button: Start / Continue / Review ---------- */
  function getMainAction(progress) {
    const firstLesson = course.lessons[0];
    const nextLesson = getNextLesson(course);
    const hasStarted = course.lessons.some(
      (lesson) => getLessonStatus(course.id, lesson.id) !== 'not-started'
    );

    if (!nextLesson) {
      return { label: 'Review Course', lesson: firstLesson, note: 'You have completed every lesson. Great work!' };
    }
    if (!hasStarted && progress.completed === 0) {
      return { label: 'Start Course', lesson: firstLesson, note: `Begins with Lesson 1 · ${firstLesson.title}` };
    }
    return {
      label: 'Continue Learning',
      lesson: nextLesson,
      note: `Next up: Lesson ${nextLesson.id} · ${nextLesson.title}`
    };
  }

  /* ---------- One lesson in the list ---------- */
  function createLessonItem(lesson) {
    const status = getLessonStatus(course.id, lesson.id);
    const title = escapeHTML(lesson.title);
    const indexContent = status === 'completed'
      ? '<i data-lucide="check"></i>'
      : String(lesson.id);
    const buttonLabel = status === 'completed' ? 'Review Lesson' : 'Open Lesson';

    return `
      <li class="card lesson-item is-${status}">
        <div class="lesson-index" aria-hidden="true">${indexContent}</div>
        <div class="lesson-info">
          <p class="lesson-meta">Lesson ${lesson.id} · ${lesson.durationMinutes} min</p>
          <h3 class="lesson-title">${title}</h3>
          <p class="card-text">${escapeHTML(lesson.description)}</p>
        </div>
        <div class="lesson-actions">
          <span class="badge ${STATUS_BADGE[status]}">${LESSON_STATUS_LABELS[status]}</span>
          <a href="${getLessonUrl(course.id, lesson.id)}" class="btn btn-secondary btn-sm">
            ${buttonLabel}<span class="visually-hidden">: ${title}</span>
          </a>
        </div>
      </li>`;
  }

  function createCheckList(items, iconName) {
    return items.map((item) => `
      <li><i data-lucide="${iconName}"></i><span>${escapeHTML(item)}</span></li>`).join('');
  }

  /* ---------- Whole page ---------- */
  function renderCourse() {
    const progress = getCourseProgress(course);
    const action = getMainAction(progress);
    const totalMinutes = course.lessons.reduce((sum, lesson) => sum + lesson.durationMinutes, 0);
    const lessonWord = progress.total === 1 ? 'lesson' : 'lessons';

    document.title = `${course.title} — Study Corner`;

    root.innerHTML = `
      <section class="page-header">
        <div class="container">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <ol>
              <li><a href="courses.html">Courses</a></li>
              <li><a href="courses.html?subject=${encodeURIComponent(course.subject)}">${escapeHTML(course.subject)}</a></li>
              <li aria-current="page">${escapeHTML(course.title)}</li>
            </ol>
          </nav>

          <div class="course-hero-grid">
            <div>
              <div class="badge-row">
                <span class="badge badge-primary">${escapeHTML(course.subject)}</span>
                <span class="badge badge-success">${escapeHTML(course.difficulty)}</span>
              </div>
              <h1 class="page-title">${escapeHTML(course.title)}</h1>
              <p class="page-subtitle">${escapeHTML(course.description)}</p>
              <ul class="course-facts">
                <li><i data-lucide="graduation-cap"></i> Class ${escapeHTML(course.classLabel)}</li>
                <li><i data-lucide="gauge"></i> ${escapeHTML(course.difficulty)}</li>
                <li><i data-lucide="layers"></i> ${progress.total} ${lessonWord}</li>
                <li><i data-lucide="clock"></i> About ${totalMinutes} minutes</li>
              </ul>
            </div>

            <aside class="card progress-card" aria-labelledby="progress-heading">
              <h2 class="progress-card-title" id="progress-heading">Your progress</h2>
              <p class="progress-summary">
                <span class="progress-percent">${formatPercent(progress.percent)}</span>
                <span>${progress.completed} of ${progress.total} ${lessonWord} completed</span>
              </p>
              <div class="progress-bar" role="progressbar" aria-label="Course completion"
                   aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progress.percent}">
                <span class="progress-bar-fill" id="course-progress-fill"></span>
              </div>
              <a href="${getLessonUrl(course.id, action.lesson.id)}" class="btn btn-primary btn-block">
                ${action.label} <i data-lucide="arrow-right"></i>
              </a>
              <p class="progress-note">${escapeHTML(action.note)}</p>
              <p class="progress-note progress-note--small">
                <i data-lucide="info"></i> Progress is saved in this browser only.
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section class="section section--tight">
        <div class="container course-layout">
          <div class="course-main">
            <h2 class="block-title">Course lessons</h2>
            <ol class="lesson-list plain-list">
              ${course.lessons.map(createLessonItem).join('')}
            </ol>

            <div class="card quiz-callout">
              <div class="icon-box icon-box--green"><i data-lucide="clipboard-check"></i></div>
              <div class="quiz-callout-text">
                <h3 class="card-title">Practice quiz</h3>
                <p class="card-text">Test yourself on all three lessons and get instant feedback on every answer.</p>
              </div>
              <a href="practice.html?course=${encodeURIComponent(course.id)}" class="btn btn-secondary">Take Quiz</a>
            </div>
          </div>

          <aside class="course-side">
            <div class="card">
              <h2 class="block-title">What you will learn</h2>
              <ul class="check-list plain-list">${createCheckList(course.objectives || [], 'circle-check')}</ul>
            </div>
            <div class="card">
              <h2 class="block-title">Before you start</h2>
              <p class="card-text side-intro">It helps if you are comfortable with:</p>
              <ul class="check-list check-list--muted plain-list">${createCheckList(course.prerequisites || [], 'dot')}</ul>
            </div>
          </aside>
        </div>
      </section>`;

    // The bar width depends on saved data, so it is set here instead of in the CSS file
    document.getElementById('course-progress-fill').style.width = `${progress.percent}%`;
    refreshIcons();
  }

  if (!course || !course.available) {
    renderUnavailable();
    return;
  }

  renderCourse();

  // If the student comes back with the browser's Back button, show the latest progress
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      renderCourse();
    }
  });
})();
