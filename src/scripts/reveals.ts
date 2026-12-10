/** Marks [data-reveal] elements with .is-in the first time they're seen. */
export function watchReveals(root: ParentNode = document) {
  const all = () => root.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)');
  if (!('IntersectionObserver' in window)) {
    all().forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  );
  all().forEach((el) => io.observe(el));
  // Safety net: never leave content hidden if something goes wrong.
  setTimeout(() => all().forEach((el) => { if (el.getBoundingClientRect().top < innerHeight) el.classList.add('is-in'); }), 2000);
}

/** Counts [data-count] numbers up once when seen. */
export function watchCounters(reduced: boolean) {
  const els = document.querySelectorAll<HTMLElement>('[data-count]');
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        io.unobserve(e.target);
        const el = e.target as HTMLElement;
        const end = Number(el.dataset.count);
        if (reduced) { el.textContent = String(end); continue; }
        const dur = 1200;
        let t0 = -1; // start on the first frame: a frame's timestamp can be earlier than performance.now()
        const tick = (t: number) => {
          if (t0 < 0) t0 = t;
          const k = Math.min(1, Math.max(0, (t - t0) / dur));
          el.textContent = String(Math.round(end * (1 - (1 - k) ** 3)));
          if (k < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    },
    { threshold: 0.6 },
  );
  els.forEach((el) => io.observe(el));
}
