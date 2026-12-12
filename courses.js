/* ==========================================================
   Study Corner — js/courses.js
   Courses page: search, filters and course cards.

   How it works:
   1. Read the current search text and filter values.
   2. Keep only the courses from data/courses.js that match.
   3. Rebuild the course grid (or show the "no results" message).
   This runs once on load and again every time a filter changes.
   ========================================================== */

(function () {
  const searchInput = document.getElementById('course-search');
  const classFilter = document.getElementById('filter-class');
  const subjectFilter = document.getElementById('filter-subject');
  const difficultyFilter = document.getElementById('filter-difficulty');
  const resetButtons = document.querySelectorAll('[data-reset-filters]');
  const courseGrid = document.getElementById('course-grid');
  const resultCount = document.getElementById('result-count');
  const emptyState = document.getElementById('empty-state');

  if (!courseGrid || typeof COURSES === 'undefined') {
    return;
  }

  // Colour of the difficulty badge
  const DIFFICULTY_BADGE = {
    Beginner: 'badge-success',
    Intermediate: 'badge-primary',
    Advanced: 'badge-navy'
  };

  /* ---------- Fill the dropdowns from the data ---------- */
  function addOptions(selectElement, values, labelFor) {
    values.forEach((value) => {
      const option = document.createElement('option');
      option.value = String(value);
      option.textContent = labelFor(value);
      selectElement.appendChild(option);
    });
  }

  addOptions(classFilter, CLASS_LEVELS, (level) => `Class ${level}`);
  addOptions(subjectFilter, SUBJECTS.map((subject) => subject.name), (name) => name);
  addOptions(difficultyFilter, DIFFICULTY_LEVELS, (level) => level);

  /* ---------- Keep filters in the address bar ----------
     So courses.html?subject=Mathematics (from the homepage)
     opens with Mathematics already selected. */
  function setSelectIfValid(selectElement, value) {
    if (value && [...selectElement.options].some((option) => option.value === value)) {
      selectElement.value = value;
    }
  }

  function readFiltersFromUrl() {
    const params = new URLSearchParams(window.location.search);
    searchInput.value = params.get('search') || '';
    setSelectIfValid(classFilter, params.get('class'));
    setSelectIfValid(subjectFilter, params.get('subject'));
    setSelectIfValid(difficultyFilter, params.get('difficulty'));
  }

  function writeFiltersToUrl(filters) {
    const params = new URLSearchParams();
    if (filters.rawSearch) params.set('search', filters.rawSearch);
    if (filters.classLevel) params.set('class', filters.classLevel);
    if (filters.subject) params.set('subject', filters.subject);
    if (filters.difficulty) params.set('difficulty', filters.difficulty);

    const query = params.toString();
    const newUrl = window.location.pathname + (query ? `?${query}` : '');
    try {
      window.history.replaceState(null, '', newUrl);
    } catch (error) {
      // Some browsers block this for files opened directly; filtering still works.
    }
  }

  /* ---------- Filtering ---------- */
  function getCurrentFilters() {
    const rawSearch = searchInput.value.trim();
    return {
      rawSearch: rawSearch,
      searchWords: rawSearch.toLowerCase().split(/\s+/).filter(Boolean),
      classLevel: classFilter.value,
      subject: subjectFilter.value,
      difficulty: difficultyFilter.value
    };
  }

  function courseMatches(course, filters) {
    if (filters.classLevel && !course.classes.includes(Number(filters.classLevel))) {
      return false;
    }
    if (filters.subject && course.subject !== filters.subject) {
      return false;
    }
    if (filters.difficulty && course.difficulty !== filters.difficulty) {
      return false;
    }
    if (filters.searchWords.length > 0) {
      // Search the course name, subject and the chapter/lesson names
      const searchableText = [
        course.title,
        course.subject,
        ...course.lessons.map((lesson) => lesson.title)
      ].join(' ').toLowerCase();

      // Every word typed must appear somewhere (e.g. "linear maths" won't match, "linear math" will)
      return filters.searchWords.every((word) => searchableText.includes(word));
    }
    return true;
  }

  /* ---------- Building a card ---------- */
  function createCourseCard(course) {
    const subject = getSubjectByName(course.subject);
    const icon = subject ? subject.icon : 'book';
    const color = subject ? subject.color : 'blue';
    const title = escapeHTML(course.title);
    const badgeClass = DIFFICULTY_BADGE[course.difficulty] || 'badge-muted';

    const footer = course.available
      ? `<span class="course-lessons"><i data-lucide="layers"></i> ${course.lessons.length} lessons</span>
         <a href="${getCourseUrl(course.id)}" class="btn btn-primary btn-sm stretched-link">
           View Course<span class="visually-hidden">: ${title}</span>
         </a>`
      : `<span class="course-lessons"><i data-lucide="clock"></i> Lessons in preparation</span>
         <span class="badge badge-muted">Coming soon</span>`;

    return `
      <article class="card course-card${course.available ? '' : ' is-disabled'}">
        <div class="course-card-top">
          <div class="icon-box icon-box--${color}"><i data-lucide="${icon}"></i></div>
          <span class="badge ${badgeClass}">${escapeHTML(course.difficulty)}</span>
        </div>
        <p class="course-meta-line">${escapeHTML(course.subject)} · Class ${escapeHTML(course.classLabel)}</p>
        <h3 class="course-card-title">${title}</h3>
        <p class="card-text">${escapeHTML(course.description)}</p>
        <div class="course-card-footer">${footer}</div>
      </article>`;
  }

  /* ---------- Show the results ---------- */
  function render() {
    const filters = getCurrentFilters();

    // Available courses first, then "coming soon" ones
    const matchingCourses = COURSES
      .filter((course) => courseMatches(course, filters))
      .sort((a, b) => Number(b.available) - Number(a.available));

    courseGrid.innerHTML = matchingCourses.map(createCourseCard).join('');

    const hasResults = matchingCourses.length > 0;
    courseGrid.hidden = !hasResults;
    emptyState.hidden = hasResults;

    const total = COURSES.length;
    const label = total === 1 ? 'course' : 'courses';
    resultCount.innerHTML = `Showing <strong>${matchingCourses.length}</strong> of ${total} ${label}`;

    writeFiltersToUrl(filters);
    refreshIcons();
  }

  function resetFilters() {
    searchInput.value = '';
    classFilter.value = '';
    subjectFilter.value = '';
    difficultyFilter.value = '';
    render();
    searchInput.focus();
  }

  /* ---------- Events ---------- */
  searchInput.addEventListener('input', render);
  classFilter.addEventListener('change', render);
  subjectFilter.addEventListener('change', render);
  difficultyFilter.addEventListener('change', render);
  resetButtons.forEach((button) => button.addEventListener('click', resetFilters));

  // Pressing Enter in the search box should not reload the page
  document.getElementById('course-filters').addEventListener('submit', (event) => {
    event.preventDefault();
  });

  readFiltersFromUrl();
  render();
})();
