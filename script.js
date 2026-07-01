// ── Theme toggle ──
const toggle = document.getElementById('theme-toggle');
const label = toggle.querySelector('.toggle-label');

const saved = localStorage.getItem('theme');
if (saved === 'light') {
  document.body.classList.add('light');
  label.textContent = 'light';
}

toggle.addEventListener('click', () => {
  const isLight = document.body.classList.toggle('light');
  label.textContent = isLight ? 'light' : 'dark';
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
});

// ── Scroll reveal ──
const revealEls = document.querySelectorAll(
  '.project-card, .eng-entry, .skill-group, .contact-link, .hero-sub, .hero-cta, .hero-meta, .section-intro, .col-body p'
);

revealEls.forEach(el => el.classList.add('reveal'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 60);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealEls.forEach(el => observer.observe(el));
