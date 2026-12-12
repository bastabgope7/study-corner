# Study Corner

**Understand. Practise. Improve.**

Study Corner is a free, responsive educational website for students in Classes 8–10. It offers clear lessons, step-by-step worked examples, interactive quizzes and a progress dashboard. The first course is **Mathematics: Linear Equations in One Variable** (3 lessons + an 8-question practice quiz).

**Live site:** _add your GitHub Pages link here after deployment_

## Features

- Responsive homepage with hero, subjects, featured course, how-it-works and benefits sections
- Shared header and footer built once in JavaScript and reused on every page, with an accessible mobile menu
- Courses page with live search, class/subject/difficulty filters and a no-results state
- Course details page with objectives, prerequisites, lesson statuses and a progress bar
- Lesson reader: three complete lessons with KaTeX maths, worked examples, common mistakes, recap and "Mark as Completed"
- Practice quiz with instant feedback, explanations, results, answer review and retake
- Progress dashboard with statistics, quiz history, best score, Continue Learning and a safe reset
- About page (mission, approach, creator, privacy) and a Contact form with friendly validation
- Friendly 404 page for mistyped addresses

## Technologies

- HTML5, CSS3, vanilla JavaScript (no frameworks, no backend)
- Google Fonts (Bricolage Grotesque, Instrument Sans), Lucide Icons, KaTeX for maths (all loaded from CDNs)
- Browser localStorage for saved progress
- Git, GitHub and GitHub Pages for hosting

## Run it locally

**Option 1 (simplest):** double-click `index.html` to open it in your browser.

**Option 2 (recommended for editing):** in VS Code, install the **Live Server** extension, right-click `index.html` and choose **Open with Live Server**. The page reloads automatically when you save.

An internet connection is needed for the fonts, icons and maths.

## Project structure

All files sit together in one folder (no sub-folders), which makes uploading to GitHub simple:

- **Pages:** index, courses, course-details, lesson, practice, progress, about, contact, 404 (`.html`)
- **Styles:** style.css, components.css, lesson.css, quiz.css, progress.css, pages.css, responsive.css
- **Scripts:** main.js, navigation.js, home.js, courses.js, storage.js, course-details.js, lesson.js, quiz.js, progress.js, contact.js
- **Content:** course-data.js (course list), lessons.js (lesson text), questions.js (quizzes)
- **Images:** logo.svg, logo-light.svg, hero-illustration.svg
- **Docs:** README.md, PROGRESS.md, DEPLOYMENT.md

## Adding new content

All teaching content lives in the three content files, so new syllabus needs no changes to the page code:

1. **`course-data.js`**: add the course (or change an existing "Coming soon" course to `available: true`) with its lessons.
2. **`lessons.js`**: add the lesson content under the course id, following the Linear Equations lessons as a pattern.
3. **`questions.js`**: add the practice quiz questions under the same course id.

The Courses, Course details, Lesson, Practice and Progress pages pick up the new course automatically.

## Deployment

The site is hosted free on GitHub Pages. Full step-by-step instructions are in **`DEPLOYMENT.md`**.

## Screenshots

_After deployment, add screenshots here, for example:_

```
![Homepage on desktop](screenshots/home-desktop.png)
![Lesson on mobile](screenshots/lesson-mobile.png)
```

## Known limitations

- The contact form checks your message but does **not send it**: there is no backend or form service yet, and the page says so honestly.
- Progress is saved only in the browser you use. It does not sync between devices, and clearing browser data deletes it.
- Fonts, icons and maths are loaded from the internet, so the site needs an internet connection.
- Only one course is complete. Polynomials, Quadratic Equations, Force and Pressure, and Tenses are listed as "Coming soon".

## Privacy

Study Corner has no accounts, no tracking and collects no personal data. Learning progress is stored only in your own browser.

## Future ideas

More courses and subjects, a working contact form (e.g. via a form service), dark mode, printable notes, and optional accounts to sync progress across devices.
