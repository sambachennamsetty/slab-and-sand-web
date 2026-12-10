/** Packages section: switch package tabs, keep the area slider in sync, open/close all spec groups. */
const lakh = (n: number) => `₹${(n / 1e5).toFixed(1)} lakh`;

export function initPackages() {
  const root = document.querySelector<HTMLElement>('[data-packages]');
  if (!root) return;
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[data-pkg-tab]')];
  const panels = [...root.querySelectorAll<HTMLElement>('[data-pkg-panel]')];
  let area = 1500;

  const paint = () => {
    panels.forEach((panel) => {
      const tab = tabs.find((t) => t.dataset.pkgTab === panel.dataset.pkgPanel)!;
      const price = Number(tab.dataset.price);
      panel.querySelector<HTMLInputElement>('[data-area]')!.value = String(area);
      panel.querySelector('[data-area-out]')!.textContent = area.toLocaleString('en-IN');
      panel.querySelector('[data-estimate]')!.textContent = lakh(price * area);
    });
  };

  const select = (tab: HTMLButtonElement, focus = false) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    });
    panels.forEach((p) => (p.hidden = p.dataset.pkgPanel !== tab.dataset.pkgTab));
    if (focus) tab.focus();
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (e) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (step) {
        e.preventDefault();
        select(tabs[(i + step + tabs.length) % tabs.length], true);
      } else if (e.key === 'Home' || e.key === 'End') {
        e.preventDefault();
        select(tabs[e.key === 'Home' ? 0 : tabs.length - 1], true);
      }
    });
  });

  root.addEventListener('input', (e) => {
    const el = e.target as HTMLInputElement;
    if (!el.matches('[data-area]')) return;
    area = Number(el.value);
    paint();
  });

  // "Get a quote for Comfort" fills the Package field in the enquiry form
  root.querySelectorAll<HTMLAnchorElement>('a[data-package]').forEach((a) => {
    a.addEventListener('click', () => {
      const field = document.querySelector<HTMLSelectElement>('[data-package-field]');
      if (field) field.value = a.dataset.package!;
    });
  });

  root.querySelectorAll<HTMLButtonElement>('[data-expand-all]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const open = btn.getAttribute('aria-pressed') !== 'true';
      btn.closest('[data-pkg-panel]')!.querySelectorAll('details').forEach((d) => (d.open = open));
      btn.setAttribute('aria-pressed', String(open));
      btn.textContent = open ? 'Close all' : 'Open all';
    });
  });
}
