'use strict';
const root = document.documentElement;
const toggle = document.querySelector('.theme-toggle');
function updateToggle() {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  toggle.textContent = `${next === 'light' ? 'Light' : 'Dark'} mode`;
  toggle.setAttribute('aria-label', `Use ${next} theme`);
}
if (toggle) {
  toggle.hidden = false;
  updateToggle();
  toggle.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('julian-theme', root.dataset.theme); } catch (_) {}
    updateToggle();
  });
}
const motion = matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      if (!motion.matches) entry.target.classList.add('reveal-in');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.explore-card, .experience-card, .project-card, .about').forEach(el => observer.observe(el));
}
// Pointer glow is decorative; touch and keyboard users get the same content.
const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
document.querySelectorAll('.explore-card, .experience-card, .project-card').forEach(card => {
  card.addEventListener('pointermove', event => {
    if (motion.matches || !finePointer.matches) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--pointer-x', `${event.clientX - rect.left}px`);
    card.style.setProperty('--pointer-y', `${event.clientY - rect.top}px`);
  });
});
