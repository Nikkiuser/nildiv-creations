// Nildiv Creations — shared site behavior
document.addEventListener('DOMContentLoaded', () => {
  // Dynamic year
  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.querySelector('.icon-close').style.display = open ? 'block' : 'none';
      toggle.querySelector('.icon-menu').style.display = open ? 'none' : 'block';
    });

    // Close nav when a link inside it is clicked
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.querySelector('.icon-close').style.display = 'none';
        toggle.querySelector('.icon-menu').style.display = 'block';
      });
    });

    // Close on Escape
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.querySelector('.icon-close').style.display = 'none';
        toggle.querySelector('.icon-menu').style.display = 'block';
        toggle.focus();
      }
    });
  }
});
