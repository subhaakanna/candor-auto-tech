/**
 * Scroll reveals for elements marked `data-reveal`; the movement itself is in styles/motion.css.
 *
 * Content is visible by default. Only an element that is still below the screen is hidden, here,
 * so nothing disappears from view and the page is complete if this script never runs.
 */
export function initReveal() {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const elements = document.querySelectorAll<HTMLElement>('[data-reveal]');

  const observer = new IntersectionObserver(
    (entries) => {
      let order = 0;
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        const el = target as HTMLElement;
        if (el.dataset.revealState !== 'pending') {
          // First report. Anything on screen, or already scrolled past, is left as it is.
          if (boundingClientRect.top >= window.innerHeight) el.dataset.revealState = 'pending';
          else observer.unobserve(el);
        } else if (isIntersecting) {
          // Elements that arrive together, such as a row of cards, follow one another.
          el.style.setProperty('--reveal-delay', `${Math.min(order++, 5) * 70}ms`);
          el.dataset.revealState = 'shown';
          observer.unobserve(el);
        }
      }
    },
    { rootMargin: '0px 0px -48px 0px' },
  );
  elements.forEach((el) => observer.observe(el));

  // Someone moving with the Tab key can outpace the animations, so they get the finished page.
  const showAll = (event: KeyboardEvent) => {
    if (event.key !== 'Tab') return;
    document.removeEventListener('keydown', showAll);
    observer.takeRecords();
    observer.disconnect();
    elements.forEach((el) => delete el.dataset.revealState);
  };
  document.addEventListener('keydown', showAll);
}
