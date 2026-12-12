/* ==========================================================
   Study Corner — js/contact.js
   Checks the contact form in the browser and shows helpful errors.

   IMPORTANT: there is no server or form service connected, so the
   message is NOT sent. After a successful check we say so honestly,
   and nothing the student typed is stored anywhere.
   ========================================================== */

(function () {
  const form = document.getElementById('contact-form');
  if (!form) {
    return;
  }

  const MESSAGE_MAX = 1000;
  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const fields = {
    name: document.getElementById('contact-name'),
    email: document.getElementById('contact-email'),
    subject: document.getElementById('contact-subject'),
    message: document.getElementById('contact-message')
  };
  const errorSummary = document.getElementById('error-summary');
  const counter = document.getElementById('message-counter');
  const result = document.getElementById('form-result');

  // The label used in the error summary for each field
  const FIELD_LABELS = { name: 'Name', email: 'Email', subject: 'Subject', message: 'Message' };

  /* ---------- Rules for each field: return an error message, or '' if valid ---------- */
  const validators = {
    name(value) {
      if (value.length > 60) {
        return 'Please keep your name to 60 characters or fewer.';
      }
      return '';
    },
    email(value) {
      if (value && !EMAIL_PATTERN.test(value)) {
        return 'Please enter a valid email address, like name@example.com, or leave it empty.';
      }
      return '';
    },
    subject(value) {
      if (!value) {
        return 'Please enter a subject so we know what your message is about.';
      }
      if (value.length < 3) {
        return 'The subject should be at least 3 characters long.';
      }
      return '';
    },
    message(value) {
      if (!value) {
        return 'Please write your message.';
      }
      if (value.length < 10) {
        return 'Your message should be at least 10 characters so we can understand it.';
      }
      if (value.length > MESSAGE_MAX) {
        return `Your message is too long. Please keep it under ${MESSAGE_MAX} characters.`;
      }
      return '';
    }
  };

  /* ---------- Showing and hiding errors ---------- */
  function showFieldError(key, message) {
    const input = fields[key];
    const errorElement = document.getElementById(`${input.id}-error`);
    errorElement.textContent = message;
    errorElement.hidden = !message;
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
    input.closest('.form-field').classList.toggle('has-error', Boolean(message));
  }

  function validateField(key) {
    const message = validators[key](fields[key].value.trim());
    showFieldError(key, message);
    return message;
  }

  function showErrorSummary(errors) {
    const count = errors.length;
    errorSummary.innerHTML = `
      <p class="error-summary-title">
        <i data-lucide="circle-alert"></i>
        Please fix ${count === 1 ? 'this problem' : `these ${count} problems`}:
      </p>
      <ul>
        ${errors.map((error) => `<li><a href="#${fields[error.key].id}">${FIELD_LABELS[error.key]}: ${escapeHTML(error.message)}</a></li>`).join('')}
      </ul>`;
    errorSummary.hidden = false;
    refreshIcons();

    // Clicking a link in the summary moves the cursor into that field
    errorSummary.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', (event) => {
        event.preventDefault();
        document.querySelector(link.getAttribute('href')).focus();
      });
    });
  }

  /* ---------- Live checking ---------- */
  Object.keys(fields).forEach((key) => {
    const input = fields[key];

    // Check a field when the student leaves it (but not if they never typed anything)
    input.addEventListener('blur', () => {
      if (input.dataset.touched === 'true') {
        validateField(key);
      }
    });

    input.addEventListener('input', () => {
      input.dataset.touched = 'true';
      // If the field was showing an error, re-check it as they type so the error disappears once fixed
      if (input.getAttribute('aria-invalid') === 'true') {
        validateField(key);
      }
    });
  });

  function updateCounter() {
    const length = fields.message.value.length;
    counter.textContent = `${length} / ${MESSAGE_MAX}`;
    counter.classList.toggle('is-near-limit', length > MESSAGE_MAX * 0.9);
  }
  fields.message.addEventListener('input', updateCounter);

  /* ---------- Submitting ---------- */
  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const errors = Object.keys(fields)
      .map((key) => ({ key: key, message: validateField(key) }))
      .filter((item) => item.message);

    if (errors.length > 0) {
      showErrorSummary(errors);
      fields[errors[0].key].focus();
      return;
    }

    // Valid. Be honest: nothing is sent, and the typed text is cleared, not stored.
    errorSummary.hidden = true;
    form.reset();
    Object.keys(fields).forEach((key) => {
      fields[key].dataset.touched = 'false';
      showFieldError(key, '');
    });
    updateCounter();
    form.hidden = true;
    result.hidden = false;
    result.focus();
  });

  document.getElementById('new-message').addEventListener('click', () => {
    result.hidden = true;
    form.hidden = false;
    fields.subject.focus();
  });

  updateCounter();
})();
