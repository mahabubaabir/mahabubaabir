// Scroll reveal
const revealEls = document.querySelectorAll('.reveal, .section-reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  },
  { threshold: 0.15 }
);
revealEls.forEach((el) => observer.observe(el));

// Counters
const statNumbers = document.querySelectorAll('.stat-number[data-target]');
function animateCounters() {
  statNumbers.forEach((el) => {
    const target = parseInt(el.dataset.target);
    const duration = 1000;
    const start = performance.now();
    function update(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - (1 - p) * (1 - p);
      el.textContent = Math.floor(eased * target);
      if (p < 1) requestAnimationFrame(update);
      else el.textContent = target;
    }
    requestAnimationFrame(update);
  });
}

const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { animateCounters(); statsObserver.unobserve(e.target); }
    });
  },
  { threshold: 0.5 }
);
const statsSection = document.querySelector('.about-stats');
if (statsSection) statsObserver.observe(statsSection);
