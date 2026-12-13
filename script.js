(() => {
  'use strict';

  // ---------- Navigation ----------
  const toggle = document.querySelector('.menu');
  const nav = document.querySelector('#links');

  if (toggle && nav) {
    const setOpen = (open) => {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    };

    toggle.addEventListener('click', () => {
      setOpen(!nav.classList.contains('open'));
    });

    nav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  // ---------- Configuration ----------
  const cfg = window.SYSTEMA_CONFIG || {};

  if (!window.SYSTEMA_CONFIG) {
    console.warn('[SYSTEMA] config.js was not loaded or SYSTEMA_CONFIG is missing.');
  }

  // ---------- Application link ----------
  const link = document.querySelector('#application-link');
  const status = document.querySelector('#application-status');

  const isValidUrl = (value) => {
    if (!value) return false;
    try {
      const url = new URL(value);
      return url.protocol === 'https:' || url.protocol === 'http:';
    } catch {
      return false;
    }
  };

  if (link) {
    if (isValidUrl(cfg.applicationUrl)) {
      link.href = cfg.applicationUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      if (status) status.textContent = 'The online application opens in a new tab.';
    } else {
      const email = cfg.applicationEmail || 'apply@systema.com.et';
      link.href = `mailto:${email}?subject=${encodeURIComponent('SYSTEMA Application Enquiry')}`;
      if (status) {
        status.textContent =
          'The live application form link has not been configured. This button currently opens an application enquiry email.';
      }
    }
  }

  // ---------- Contact form ----------
  const form = document.querySelector('#contact-form');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      if (!form.reportValidity()) return;

      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const email = String(data.get('email') || '').trim();
      const subject = String(data.get('subject') || '').trim();
      const message = String(data.get('message') || '').trim();

      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
      );

      const to = cfg.contactEmail || 'info@systema.com.et';
      const mailSubject = encodeURIComponent(subject || 'SYSTEMA enquiry');

      window.location.href = `mailto:${to}?subject=${mailSubject}&body=${body}`;
    });
  }

  // ---------- Footer year ----------
  const year = document.querySelector('#year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
