/* ==========================================================
   Study Corner — js/storage.js
   Saves and reads learning progress using localStorage.

   localStorage is a small storage area inside the browser.
   - Data survives refreshing and closing the browser.
   - It is stored on THIS device and browser only (no syncing).
   - It only stores text, so we convert objects with JSON.

   Saved data looks like this:
   {
     "courses": {
       "linear-equations": { "startedLessons": [1, 2], "completedLessons": [1] }
     },
     "quizAttempts": []
   }
   ========================================================== */

const STORAGE_KEY = 'studyCorner.progress';

const LESSON_STATUS_LABELS = {
  'completed': 'Completed',
  'in-progress': 'In Progress',
  'not-started': 'Not Started'
};

function createEmptyProgress() {
  return { courses: {}, quizAttempts: [] };
}

/** Reads saved progress. Returns empty progress if nothing is saved or the data is broken. */
function loadProgress() {
  try {
    const savedText = window.localStorage.getItem(STORAGE_KEY);
    if (!savedText) {
      return createEmptyProgress();
    }
    const data = JSON.parse(savedText);
    return {
      courses: data && typeof data.courses === 'object' && data.courses !== null ? data.courses : {},
      quizAttempts: data && Array.isArray(data.quizAttempts) ? data.quizAttempts : []
    };
  } catch (error) {
    // Storage blocked or data corrupted: start fresh instead of crashing
    return createEmptyProgress();
  }
}

/** Saves progress. Returns true if it worked. */
function saveProgress(progress) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    return true;
  } catch (error) {
    return false;
  }
}

/** Gets (or creates) the saved record for one course. */
function getCourseRecord(progress, courseId) {
  const record = progress.courses[courseId] || {};
  record.completedLessons = Array.isArray(record.completedLessons) ? record.completedLessons : [];
  record.startedLessons = Array.isArray(record.startedLessons) ? record.startedLessons : [];
  progress.courses[courseId] = record;
  return record;
}

/** Returns 'completed', 'in-progress' or 'not-started'. */
function getLessonStatus(courseId, lessonId) {
  const record = getCourseRecord(loadProgress(), courseId);
  if (record.completedLessons.includes(lessonId)) {
    return 'completed';
  }
  if (record.startedLessons.includes(lessonId)) {
    return 'in-progress';
  }
  return 'not-started';
}

/** Call when a student opens a lesson. */
function markLessonStarted(courseId, lessonId) {
  const progress = loadProgress();
  const record = getCourseRecord(progress, courseId);
  if (!record.startedLessons.includes(lessonId)) {
    record.startedLessons.push(lessonId);
    saveProgress(progress);
  }
}

/** Call when a student clicks "Mark as Completed". */
function markLessonCompleted(courseId, lessonId) {
  const progress = loadProgress();
  const record = getCourseRecord(progress, courseId);
  if (!record.startedLessons.includes(lessonId)) {
    record.startedLessons.push(lessonId);
  }
  if (!record.completedLessons.includes(lessonId)) {
    record.completedLessons.push(lessonId);
  }
  return saveProgress(progress);
}

/**
 * Works out how much of a course is complete.
 * Example: 2 of 3 lessons → { completed: 2, total: 3, percent: 66.67 }
 */
function getCourseProgress(course) {
  const record = getCourseRecord(loadProgress(), course.id);
  const lessonIds = course.lessons.map((lesson) => lesson.id);
  const completed = lessonIds.filter((id) => record.completedLessons.includes(id)).length;
  const total = lessonIds.length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100 * 100) / 100;
  return { completed: completed, total: total, percent: percent };
}

/** The first lesson that is not completed yet, or null if all are done. */
function getNextLesson(course) {
  const record = getCourseRecord(loadProgress(), course.id);
  return course.lessons.find((lesson) => !record.completedLessons.includes(lesson.id)) || null;
}

/** Shows a percentage with at most 2 decimal places: 66.67%, 100%, 0% */
function formatPercent(value) {
  return `${Number(value.toFixed(2))}%`;
}

/** Deletes all saved progress (used by the Progress page's reset button). */
function resetProgress() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    return false;
  }
}

/* ---------- Quiz attempts ----------
   Each finished quiz is saved like this:
   { courseId, quizTitle, score: 6, total: 8, percent: 75, date: "2026-12-11T08:30:00.000Z" } */

/** Saves one finished quiz attempt. Returns true if it worked. */
function saveQuizAttempt(attempt) {
  const progress = loadProgress();
  progress.quizAttempts.push({
    courseId: attempt.courseId,
    quizTitle: attempt.quizTitle,
    score: attempt.score,
    total: attempt.total,
    percent: attempt.percent,
    date: new Date().toISOString()
  });
  return saveProgress(progress);
}

/** All saved attempts, optionally only for one course. Broken entries are skipped. */
function getQuizAttempts(courseId) {
  return loadProgress().quizAttempts.filter((attempt) =>
    attempt &&
    typeof attempt.percent === 'number' &&
    typeof attempt.score === 'number' &&
    (!courseId || attempt.courseId === courseId)
  );
}

/** Highest percentage for a course, or null if the quiz was never taken. */
function getBestQuizPercent(courseId) {
  const attempts = getQuizAttempts(courseId);
  if (attempts.length === 0) {
    return null;
  }
  return Math.max(...attempts.map((attempt) => attempt.percent));
}
