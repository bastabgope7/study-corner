/* ==========================================================
   Study Corner — js/home.js
   Homepage only: builds the subject cards and the featured
   course card from the data in data/courses.js.
   ========================================================== */

(function () {
  function renderSubjects() {
    const grid = document.getElementById('subject-grid');
    if (!grid) {
      return;
    }

    grid.innerHTML = SUBJECTS.map((subject) => {
      const name = escapeHTML(subject.name);

      const action = subject.available
        ? `<a href="courses.html?subject=${encodeURIComponent(subject.name)}" class="btn btn-secondary btn-sm">
             Explore <span class="visually-hidden">${name}</span>
             <i data-lucide="arrow-right"></i>
           </a>`
        : `<span class="badge badge-muted">Coming soon</span>
           <span class="coming-soon-text">New lessons on the way</span>`;

      return `
        <article class="card subject-card${subject.available ? '' : ' is-disabled'}">
          <div class="icon-box icon-box--${subject.color}">
            <i data-lucide="${subject.icon}"></i>
          </div>
          <h3 class="card-title">${name}</h3>
          <p class="card-text">${escapeHTML(subject.description)}</p>
          <div class="card-footer">${action}</div>
        </article>`;
    }).join('');
  }

  function renderFeaturedCourse() {
    const container = document.getElementById('featured-course');
    const course = COURSES.find((item) => item.featured);
    if (!container || !course) {
      return;
    }

    const firstLesson = course.lessons[0];

    container.innerHTML = `
      <article class="card featured-card">
        <div class="featured-visual graph-paper">
          <span class="featured-visual-label">What you'll learn</span>
          <ol class="outline-list">
            ${course.lessons.map((lesson, index) => `
              <li>
                <span class="outline-num" aria-hidden="true">${index + 1}</span>
                <span>
                  <a class="outline-title" href="${getLessonUrl(course.id, lesson.id)}">${escapeHTML(lesson.title)}</a>
                  <span class="outline-time">${lesson.durationMinutes} min read</span>
                </span>
              </li>`).join('')}
          </ol>
        </div>
        <div class="featured-body">
          <div class="badge-row">
            <span class="badge badge-primary">${escapeHTML(course.subject)}</span>
            <span class="badge badge-success">${escapeHTML(course.difficulty)}</span>
          </div>
          <h3 class="featured-title">${escapeHTML(course.title)}</h3>
          <p class="card-text">${escapeHTML(course.description)}</p>
          <ul class="meta-list">
            <li><i data-lucide="graduation-cap"></i><span><span class="meta-label">Class:</span> ${escapeHTML(course.classLabel)}</span></li>
            <li><i data-lucide="gauge"></i><span><span class="meta-label">Difficulty:</span> ${escapeHTML(course.difficulty)}</span></li>
            <li><i data-lucide="clock"></i><span><span class="meta-label">Duration:</span> ${firstLesson.durationMinutes} minutes</span></li>
            <li><i data-lucide="layers"></i><span><span class="meta-label">Lessons:</span> ${course.lessons.length}</span></li>
          </ul>
          <div class="featured-actions">
            <a href="${getLessonUrl(course.id, firstLesson.id)}" class="btn btn-primary">
              Read Lesson <i data-lucide="arrow-right"></i>
            </a>
            <a href="${getCourseUrl(course.id)}" class="btn btn-ghost">View full course</a>
          </div>
        </div>
      </article>`;
  }

  /* Counts what is actually published, so the numbers stay honest as content grows */
  function renderStats() {
    const available = COURSES.filter((course) => course.available);
    const setText = (id, value) => {
      const element = document.getElementById(id);
      if (element && value > 0) {
        element.textContent = value;
      }
    };

    setText('stat-lessons', available.reduce((sum, course) => sum + course.lessons.length, 0));

    if (typeof LESSON_CONTENT !== 'undefined') {
      let examples = 0;
      available.forEach((course) => {
        Object.values(LESSON_CONTENT[course.id] || {}).forEach((lesson) => {
          examples += (lesson.examples || []).length;
        });
      });
      setText('stat-examples', examples);
    }

    if (typeof QUIZZES !== 'undefined') {
      const questions = available.reduce((sum, course) => {
        const quiz = QUIZZES[course.id];
        return sum + (quiz && quiz.questions ? quiz.questions.length : 0);
      }, 0);
      setText('stat-questions', questions);
    }
  }

  renderSubjects();
  renderFeaturedCourse();
  renderStats();
  refreshIcons();
})();
