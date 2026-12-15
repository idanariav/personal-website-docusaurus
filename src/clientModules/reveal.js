/**
 * Scroll reveal: elements marked with `data-reveal` fade up the first time they scroll into view.
 * Content is only hidden once this script runs (it sets `data-motion="ready"` on <html> — an attribute,
 * because Docusaurus owns the <html> class list), so nothing is ever invisible without JavaScript,
 * and nothing animates for visitors who prefer reduced motion.
 * Use the `reveal(delayMs)` helper from src/components/common/reveal.js to mark elements.
 */
import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

let observer = null;

if (ExecutionEnvironment.canUseDOM) {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && 'IntersectionObserver' in window) {
    document.documentElement.dataset.motion = 'ready';
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.1 },
    );
  }
}

export function onRouteDidUpdate() {
  if (!observer) return;
  requestAnimationFrame(() => {
    document.querySelectorAll('[data-reveal]:not(.is-revealed)').forEach((el) => observer.observe(el));
  });
}
