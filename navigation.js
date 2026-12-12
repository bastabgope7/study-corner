/* ==========================================================
   Study Corner — js/navigation.js
   Builds the SAME header and footer on every page, so we write
   them once here instead of copying them into 8 HTML files.
   Also highlights the active page and runs the mobile menu.
   ========================================================== */

(function () {
  // The main menu. "key" must match <body data-page="..."> on each page.
  const NAV_LINKS = [
    { key: 'home', label: 'Home', href: 'index.html' },
    { key: 'courses', label: 'Courses', href: 'courses.html' },
    { key: 'practice', label: 'Practice', href: 'practice.html' },
    { key: 'progress', label: 'Progress', href: 'progress.html' },
    { key: 'about', label: 'About', href: 'about.html' }
  ];

  const MOBILE_BREAKPOINT = 900;
  const currentPage = document.body.dataset.page || '';

  function buildLogo(onDark) {
    return `
      <a href="index.html" class="logo" aria-label="Study Corner home">
        <img src="${onDark ? 'logo-light' : 'logo'}.svg" alt="" width="38" height="38">
        <span>Study Corner</span>
      </a>`;
  }

  function renderHeader() {
    const header = document.getElementById('site-header');
    if (!header) {
      return;
    }

    const linksHTML = NAV_LINKS.map((link) => {
      const isActive = link.key === currentPage;
      const activeClass = isActive ? ' is-active' : '';
      const ariaCurrent = isActive ? ' aria-current="page"' : '';
      return `<li><a href="${link.href}" class="nav-link${activeClass}"${ariaCurrent}>${link.label}</a></li>`;
    }).join('');

    header.innerHTML = `
      <div class="container header-inner">
        ${buildLogo()}
        <button class="nav-toggle" type="button" aria-expanded="false"
                aria-controls="primary-nav" aria-label="Open menu">
          <span class="icon-open"><i data-lucide="menu"></i></span>
          <span class="icon-close"><i data-lucide="x"></i></span>
        </button>
        <nav class="primary-nav" id="primary-nav" aria-label="Main navigation">
          <ul class="nav-list">${linksHTML}</ul>
          <a href="courses.html" class="btn btn-primary nav-cta">Start Learning</a>
        </nav>
      </div>`;

    setupMobileMenu(header);
  }

  function setupMobileMenu(header) {
    const toggleButton = header.querySelector('.nav-toggle');
    const nav = header.querySelector('.primary-nav');

    function setMenuOpen(isOpen) {
      header.classList.toggle('is-open', isOpen);
      toggleButton.setAttribute('aria-expanded', String(isOpen));
      toggleButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    }

    toggleButton.addEventListener('click', () => {
      setMenuOpen(!header.classList.contains('is-open'));
    });

    // Close the menu after choosing a link
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        setMenuOpen(false);
      }
    });

    // Close with the Escape key and return focus to the button
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && header.classList.contains('is-open')) {
        setMenuOpen(false);
        toggleButton.focus();
      }
    });

    // If the screen becomes wide again, reset the menu
    window.addEventListener('resize', () => {
      if (window.innerWidth > MOBILE_BREAKPOINT && header.classList.contains('is-open')) {
        setMenuOpen(false);
      }
    });
  }

  function renderFooter() {
    const footer = document.getElementById('site-footer');
    if (!footer) {
      return;
    }

    const year = new Date().getFullYear();

    footer.innerHTML = `
      <div class="container footer-inner">
        <div class="footer-brand">
          ${buildLogo(true)}
          <p class="footer-text">
            Clear explanations, worked examples and interactive practice for
            students in Classes 8–10. Understand. Practise. Improve.
          </p>
        </div>
        <div>
          <h2 class="footer-heading">Learn</h2>
          <ul class="footer-links">
            <li><a href="index.html">Home</a></li>
            <li><a href="courses.html">Courses</a></li>
            <li><a href="practice.html">Practice</a></li>
            <li><a href="progress.html">Progress</a></li>
          </ul>
        </div>
        <div>
          <h2 class="footer-heading">Study Corner</h2>
          <ul class="footer-links">
            <li><a href="about.html">About</a></li>
            <li><a href="contact.html">Contact</a></li>
          </ul>
        </div>
      </div>
      <div class="container footer-bottom">
        <p>&copy; ${year} Study Corner. All rights reserved.</p>
        <p><a href="about.html#privacy">Privacy</a>: no accounts, no tracking. Your progress is saved only in this browser.</p>
      </div>`;
  }

  renderHeader();
  renderFooter();
  refreshIcons();
})();
