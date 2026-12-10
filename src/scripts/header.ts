import { onFrame } from './scroll-engine';

export function initHeader() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const menu = document.querySelector<HTMLElement>('[data-menu]');
  if (!header) return;
  let solid: boolean | null = null;
  onFrame(() => {
    const next = window.scrollY > 24;
    if (next !== solid) {
      solid = next;
      header.toggleAttribute('data-solid', next);
    }
  });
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
