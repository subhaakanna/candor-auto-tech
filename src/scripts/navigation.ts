/** Header behaviour: change on scroll, Products mega menu and the mobile menu. */
export function initNavigation() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return;

  initScrolledState(header);
  initMegaMenu(header);
  initMobileMenu(header);
}

/** Reacts only when the page leaves or returns to the top, not on every scroll event. */
function initScrolledState(header: HTMLElement) {
  const pageTop = document.querySelector('[data-page-top]');
  if (!pageTop || !('IntersectionObserver' in window)) return;
  new IntersectionObserver((entries) => {
    header.toggleAttribute('data-scrolled', !entries[entries.length - 1]?.isIntersecting);
  }).observe(pageTop);
}

function initMegaMenu(header: HTMLElement) {
  const item = header.querySelector<HTMLElement>('[data-menu]');
  const toggle = item?.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const panel = item?.querySelector<HTMLElement>('[data-menu-panel]');
  if (!item || !toggle || !panel) return;

  let closeTimer = 0;
  const setOpen = (open: boolean) => {
    window.clearTimeout(closeTimer);
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', `${open ? 'Hide' : 'Show'} product categories`);
  };

  // Hover is for mouse users only; touch and keyboard use the button.
  item.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') setOpen(true);
  });
  item.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse') closeTimer = window.setTimeout(() => setOpen(false), 140);
  });
  toggle.addEventListener('click', (e) => {
    // A mouse click follows a hover that already opened the menu, so leave it open.
    const byMouse = (e as PointerEvent).pointerType === 'mouse';
    setOpen(byMouse || panel.hidden !== false);
  });
  item.addEventListener('focusout', (e) => {
    if (e.relatedTarget && !item.contains(e.relatedTarget as Node)) setOpen(false);
  });
  document.addEventListener('pointerdown', (e) => {
    if (!item.contains(e.target as Node)) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || panel.hidden) return;
    const focusInside = panel.contains(document.activeElement);
    setOpen(false);
    if (focusInside) toggle.focus();
  });
}

function initMobileMenu(header: HTMLElement) {
  const toggle = header.querySelector<HTMLButtonElement>('[data-mobile-toggle]');
  const panel = header.querySelector<HTMLElement>('[data-mobile-panel]');
  if (!toggle || !panel) return;

  const setOpen = (open: boolean) => {
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.documentElement.style.overflow = open ? 'hidden' : '';
  };

  toggle.addEventListener('click', () => setOpen(panel.hidden !== false));
  // Same-page links (for example the enquiry form on the contact page) must also close it.
  panel.addEventListener('click', (e) => {
    if ((e.target as Element).closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.hidden) {
      setOpen(false);
      toggle.focus();
    }
  });
  window.matchMedia('(min-width: 64rem)').addEventListener('change', (e) => {
    if (e.matches && !panel.hidden) setOpen(false);
  });
}
