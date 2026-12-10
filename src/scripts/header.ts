import { onFrame } from './scroll-engine';

export function initHeader() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const menu = document.querySelector<HTMLElement>('[data-menu]');
  if (!header) return;
  let solid: boolean | null = null;
  // The header stays on the dark shade while the hero is on screen, then turns solid.
  const hero = document.querySelector<HTMLElement>('#build');
  onFrame(() => {
    const next = hero ? hero.getBoundingClientRect().bottom < 72 : window.scrollY > 24;
    if (next !== solid) {
      solid = next;
      header.toggleAttribute('data-solid', next);
    }
  });
  const themeBtn = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  const root = document.documentElement;
  const label = () =>
    themeBtn?.setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Switch to day mode' : 'Switch to night mode');
  label();
  themeBtn?.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch {}
    label();
  });
  new MutationObserver(label).observe(root, { attributes: true, attributeFilter: ['data-theme'] });

  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    menu?.toggleAttribute('hidden', open);
  });
  menu?.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => {
      toggle?.setAttribute('aria-expanded', 'false');
      menu.setAttribute('hidden', '');
    }),
  );
}
