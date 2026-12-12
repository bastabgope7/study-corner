/* ==========================================================
   Study Corner — js/main.js
   Small helper functions shared by every page.
   Loaded before the other scripts so they can use these.
   ========================================================== */

/**
 * Makes text safe to place inside HTML, so characters such as
 * < or & are shown as text instead of being treated as code.
 */
function escapeHTML(value) {
  const replacements = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  };
  return String(value).replace(/[&<>"']/g, (character) => replacements[character]);
}

/**
 * Turns every <i data-lucide="icon-name"></i> on the page into an SVG icon.
 * Call it again after adding new HTML with icons in it.
 * If the icon library fails to load (e.g. no internet), the page still works.
 */
function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

/** Finds a course in data/courses.js by its id, or returns null. */
function getCourseById(courseId) {
  if (typeof COURSES === 'undefined') {
    return null;
  }
  return COURSES.find((course) => course.id === courseId) || null;
}

/** Finds a subject in data/courses.js by its name (e.g. "Mathematics"), or returns null. */
function getSubjectByName(subjectName) {
  if (typeof SUBJECTS === 'undefined') {
    return null;
  }
  return SUBJECTS.find((subject) => subject.name === subjectName) || null;
}

/** Builds the link to a lesson page, e.g. lesson.html?course=linear-equations&lesson=1 */
function getLessonUrl(courseId, lessonId) {
  return `lesson.html?course=${encodeURIComponent(courseId)}&lesson=${encodeURIComponent(lessonId)}`;
}

/** Builds the link to a course details page. */
function getCourseUrl(courseId) {
  return `course-details.html?course=${encodeURIComponent(courseId)}`;
}

/* ---------- Maths rendering (used by the lesson and quiz pages) ----------
   Turns $...$ (inline) and $$...$$ (own line) into formatted maths with KaTeX. */
function renderMath(element) {
  if (typeof window.renderMathInElement !== 'function') {
    return; // KaTeX did not load (e.g. offline): the raw maths text stays visible
  }
  window.renderMathInElement(element, {
    delimiters: [
      { left: '$$', right: '$$', display: true },
      { left: '$', right: '$', display: false }
    ],
    throwOnError: false,
    strict: false
  });
  keepPunctuationWithMath(element);
}

/* Stops a full stop or comma from wrapping onto its own line after inline maths,
   e.g. "such as x = 7" on one line and "." alone on the next. */
function keepPunctuationWithMath(element) {
  element.querySelectorAll('.katex').forEach((mathElement) => {
    if (mathElement.closest('.katex-display')) {
      return;
    }
    // KaTeX places each formula inside a plain <span>; work with that outer span
    const parent = mathElement.parentElement;
    const target = parent && parent.tagName === 'SPAN' && !parent.className && parent.childNodes.length === 1
      ? parent
      : mathElement;
    const next = target.nextSibling;
    if (!next || next.nodeType !== Node.TEXT_NODE) {
      return;
    }
    const match = next.textContent.match(/^[.,;:!?)]+/);
    if (!match) {
      return;
    }
    const wrapper = document.createElement('span');
    wrapper.className = 'math-nowrap';
    target.replaceWith(wrapper);
    wrapper.append(target, match[0]);
    next.textContent = next.textContent.slice(match[0].length);
  });
}
