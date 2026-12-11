const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window && !motion.matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      if (!motion.matches) entry.target.classList.add('is-seen');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.35 });
  document.querySelectorAll('[data-evidence]').forEach(element => observer.observe(element));
}
