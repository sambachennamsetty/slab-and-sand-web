import { drive } from './scroll-engine';
import { range, smoothstep, easeOutCubic } from './scroll-math';

// Beats, as windows of the hero's scroll progress (0 = pin starts, 1 = pin ends):
// 0.00–0.08  intro headline and button fade away
// 0.02–0.11  the finished home (opening shot) fades to the marked plot
// 0.11–0.90  the house builds: 7 stages, each holds, then crossfades into the next
// 0.00–1.00  slow camera push-in on the photo
// 0.88–0.95  the stage card steps aside
// 0.90–0.97  the closing line and button arrive
const BEATS = { intro: [0, 0.08], opening: [0.02, 0.11], build: [0.11, 0.9], cardOut: [0.88, 0.95], finale: [0.9, 0.97] } as const;
const HOLD = 0.72; // share of each stage spent holding still before the crossfade starts

export function initHero() {
  const stage = document.querySelector<HTMLElement>('#build');
  if (!stage) return;
  const frames = [...stage.querySelectorAll<HTMLElement>('[data-frame]')];
  const opening = stage.querySelector<HTMLElement>('[data-opening]');
  const camera = stage.querySelector<HTMLElement>('[data-camera]')!;
  const intros = [...stage.querySelectorAll<HTMLElement>('[data-intro]')];
  const card = stage.querySelector<HTMLElement>('[data-card]')!;
  const cardBody = card.querySelector<HTMLElement>('[data-card-body]')!;
  const no = card.querySelector<HTMLElement>('[data-no]')!;
  const title = card.querySelector<HTMLElement>('[data-title]')!;
  const line = card.querySelector<HTMLElement>('[data-line]')!;
  const fill = stage.querySelector<HTMLElement>('[data-rail-fill]')!;
  const ticks = [...stage.querySelectorAll<HTMLElement>('[data-tick]')];
  const finale = stage.querySelector<HTMLElement>('[data-finale]')!;
  const data = JSON.parse(stage.dataset.stages || '[]') as { no: string; title: string; line: string }[];
  const last = frames.length - 1;
  let current = 0;

  // Stage photos 2-7 wait until the page has loaded (or the visitor starts scrolling),
  // so they don't slow down the first photo.
  const loadFrames = () => {
    removeEventListener('scroll', loadFrames);
    stage.querySelectorAll<HTMLSourceElement>('source[data-srcset]').forEach((s) => { s.srcset = s.dataset.srcset!; s.removeAttribute('data-srcset'); });
    stage.querySelectorAll<HTMLImageElement>('img[data-src]').forEach((img) => { img.src = img.dataset.src!; img.removeAttribute('data-src'); });
  };
  if (document.readyState === 'complete') loadFrames();
  else {
    addEventListener('load', loadFrames, { once: true });
    addEventListener('scroll', loadFrames, { once: true, passive: true });
  }

  drive(stage, (p) => {
    const s = range(p, ...BEATS.build) * last;
    const i = Math.min(last, Math.floor(s));
    const blend = i < last ? smoothstep(range(s - i, HOLD, 1)) : 0;

    // Later frames sit on top, so the current one stays opaque and the next fades in over it.
    frames.forEach((f, k) => {
      f.style.opacity = k === i ? '1' : k === i + 1 ? String(blend) : '0';
    });
    if (opening) opening.style.opacity = String(1 - smoothstep(range(p, ...BEATS.opening)));
    camera.style.transform = `scale(${1.02 + p * 0.08})`;

    const introOut = easeOutCubic(range(p, ...BEATS.intro));
    for (const intro of intros) {
      intro.style.opacity = String(1 - introOut);
      intro.style.transform = `translate3d(0, ${-introOut * 4}vh, 0)`;
      intro.style.visibility = introOut >= 1 ? 'hidden' : 'visible';
    }

    const cardIn = easeOutCubic(range(p, 0.08, 0.13));
    const cardOut = range(p, ...BEATS.cardOut);
    card.style.opacity = String(cardIn * (1 - cardOut));
    card.style.transform = `translate3d(0, ${(1 - cardIn) * 3 + cardOut * 2}vh, 0)`;

    fill.style.transform = `scaleX(${range(p, ...BEATS.build)})`;

    const fin = easeOutCubic(range(p, ...BEATS.finale));
    finale.style.opacity = String(fin);
    finale.style.transform = `translate3d(0, ${(1 - fin) * 3}vh, 0)`;
    finale.style.visibility = fin <= 0 ? 'hidden' : 'visible';

    // Discrete change: swap the stage text only when the visible stage changes.
    const shown = blend > 0.5 ? i + 1 : i;
    if (shown !== current && data[shown]) {
      current = shown;
      no.textContent = data[shown].no;
      title.textContent = data[shown].title;
      line.textContent = data[shown].line;
      cardBody.classList.remove('stage-swap');
      void cardBody.offsetWidth;
      cardBody.classList.add('stage-swap');
      ticks.forEach((t, k) => t.toggleAttribute('data-done', k <= shown));
    }
  });
}
