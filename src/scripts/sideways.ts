import { subtitles, visemes } from '../data/avatar';
import { kick, onBall } from './kick';
// Page changes work like FabGen: the old page stays pinned and its content shrinks
// while the next page slides over it. On wide screens the work pages come in from
// the right and the others from below. On phones everything goes down.
// One ball rolls from spot to spot across all pages.
const root = document.documentElement;
const $ = <T extends Element>(s: string) => document.querySelector<T>(s)!;
const all = <T extends Element>(s: string) => [...document.querySelectorAll<T>(s)];

const stage = $<HTMLElement>('[data-stage]');
const track = $<HTMLElement>('[data-track]');
const ball = $<SVGElement>('[data-ball]');
const marks = $<SVGElement>('[data-marks]');
const bar = $<HTMLElement>('.bar');
const mail = $<HTMLElement>('.mail');
const name = $<HTMLElement>('[data-name]');
const nameSlot = $<HTMLElement>('[data-name-slot]');
const [word1, word2] = all<HTMLElement>('[data-name] span');
const links = all<HTMLAnchorElement>('a[href^="#"]');
const wide = matchMedia('(min-width: 56rem) and (min-height: 32rem)');
const calm = matchMedia('(prefers-reduced-motion: reduce)');

const BALL = 360; // drawn large and scaled down, so it stays sharp
const HOLD = 0.4; // screen heights of scrolling a checkpoint page stays still, about one scroll
const LAST = 0.14; // part of the last page change in which the ball opens out into the Send button
const clamp = (n: number, a = 0, b = 1) => Math.min(b, Math.max(a, n));
const ease = (n: number) => { const t = clamp(n); return t * t * (3 - 2 * t); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

const pages = all<HTMLElement>('.panel').map((el) => ({
  el,
  body: el.querySelector<HTMLElement>('.in')!,
  art: el.querySelector<HTMLElement>('.art'),
  cap: el.querySelector<HTMLElement>('.cap'),
  shade: el.appendChild(Object.assign(document.createElement('i'), { className: 'shade' })),
  spots: [...el.querySelectorAll<HTMLElement>('[data-spot]')],
  shrink: Number(el.dataset.shrink ?? 0.48), // each page has its own shrink value
  right: el.dataset.from === 'right',
  hold: 'hold' in el.dataset, // checkpoint on wide screens: stands still before the next page comes. Phones scroll freely.
  rest: 0, end: 0, extra: 0, // scroll positions: page has landed, page starts being covered
}));

type Stop = { at: number; x: number; y: number; size: number; roll: number; lift?: boolean };
let stops: Stop[] = [];
let ready = { from: 0, to: 1 }; // where the ball turns into the Send button
let side = false, max = 0, frame = 0, turn = 1, vw = 0, vh = 0;
let nameFrom = { x: 0, y: 0 }, nameTo = { x: 0, y: 0, k: 1 };
let drop = { x: 0, y: 0 }; // where the last name sits when the name is on two lines

// Screen height once a phone's address bar has slid away
function tallest() {
  const probe = document.body.appendChild(document.createElement('i'));
  probe.style.cssText = 'position:fixed;top:0;height:100lvh;visibility:hidden';
  const h = probe.offsetHeight;
  probe.remove();
  return Math.max(h, innerHeight, vh);
}

function measure() {
  side = wide.matches;
  root.classList.toggle('side', side);
  bar.style.background = '';
  vw = root.clientWidth; vh = root.clientHeight; // clientHeight ignores a phone's hiding address bar
  root.style.setProperty('--w', `${vw}px`);
  turn = vh; // one screen height of scrolling per page change, like FabGen
  for (const p of pages) {
    for (const el of [p.el, p.body, p.art]) if (el) el.style.transform = '';
    p.el.style.borderRadius = ''; p.shade.style.opacity = '0';
  }

  stops = [];
  let s = 0;
  pages.forEach((p, k) => {
    const last = k === pages.length - 1, h = p.el.offsetHeight;
    if (side) {
      p.extra = Math.max(0, h - vh); // a tall page scrolls inside before the next one comes
      p.rest = s; p.end = s + p.extra + (p.hold ? vh * HOLD : 0);
      s = p.end + turn;
      if (last) max = p.end;
    } else {
      p.extra = 0;
      p.rest = s; p.end = s + h - vh; // covered from the moment its bottom edge is reached
      p.el.style.top = last ? '' : `${Math.min(0, vh - h)}px`;
      s += h;
      if (last) max = s - tallest();
    }
  });
  stage.style.height = side ? `${max + vh}px` : '';

  let base = 0;
  pages.forEach((p, k) => {
    if (k && p.right) base += vw;
    const o = p.el.getBoundingClientRect();
    p.spots.forEach((el) => {
      const r = el.getBoundingClientRect(), size = Math.min(r.width, r.height), x = r.left - o.left + (r.width - size) / 2, y = r.top - o.top; // in the Send button the ball lies in the middle
      if (!size) return; // not used on this screen size
      // Phones: in place once the page has landed, so it never sits on the text
      if (!side) { stops.push({ at: y < vh * 1.6 ? p.rest : p.rest + y - vh * 0.6, x, y: p.rest + y, size, roll: x + (p.rest + y) * 0.6 }); return; }
      const edge = el.dataset.edge, shift = edge === 'end' ? p.extra : 0;
      const one = { x, y: y - shift, size, roll: base + x + (p.extra ? y : 0) };
      if (edge !== 'end') stops.push({ at: p.rest, ...one, lift: k > 0 && !p.right });
      if (edge !== 'start') stops.push({ at: p.end, ...one });
    });
    if (p.extra) base += p.extra;
  });
  stops[0].at = 0;
  // Last stretch: the ball lies where the Send button is and opens out into it
  const end = stops[stops.length - 1];
  const land = pages[pages.length - 1].rest;
  const open = side ? max - 2 : Math.max(land - vh * 0.1, Math.min(max - 2, end.y - vh + end.size + 100)); // phones: soon after the button has come up from the bottom
  ready = { from: open - (side ? turn * LAST : 90), to: open };
  if (!side) { end.at = Math.min(land, ready.from); stops.push({ ...end }); } // phones: it is there before the form is read, so it never rolls over it
  stops[stops.length - 1].at = max;
  stops.forEach((st, i) => { st.at = Math.max(clamp(st.at, 0, max), i ? stops[i - 1].at + 0.5 : 0); });

  const o = pages[0].el.getBoundingClientRect(), n = nameSlot.getBoundingClientRect();
  const small = side ? 26 : 21;
  nameFrom = { x: n.left - o.left, y: n.top - o.top };
  nameTo = { x: side ? parseFloat(getComputedStyle(pages[0].el).paddingLeft) : 20, y: 32 - small / 2, k: small / parseFloat(getComputedStyle(name).fontSize) };
  const [s1, s2] = [...nameSlot.children].map((e) => e.getBoundingClientRect());
  drop = s2.top - s1.top > 4 ? { x: word1.offsetLeft - word2.offsetLeft, y: s2.top - s1.top } : { x: 0, y: 0 };
  draw(clamp(scrollY, 0, max));
}

// How far the next page has covered page k, 0 to 1
const covered = (k: number, pos: number) => (k === pages.length - 1 ? 0 : clamp((pos - pages[k].end) / (side ? turn : vh)));

// Rounding of the front edge, away = how far the page still has to travel (0 = landed)
function corners(fromRight: boolean, away: number) {
  if (!away) return '';
  const r = Math.min(1, away * 8) * (side ? Math.min(vh * 0.07, 64) : 32);
  return fromRight ? `${r}px 0 0 ${r}px` : `${r}px ${r}px 0 0`;
}

// The avatar video runs only while its page is on screen. Sound starts on the button
const video = document.querySelector<HTMLVideoElement>('[data-talk]');
const sound = document.querySelector<HTMLButtonElement>('[data-sound]');
const said = { lang: document.querySelector('[data-lang]'), viseme: document.querySelector('[data-viseme]'), sub: document.querySelector('[data-sub]') };
let talking = false;
// Shows the words and the mouth shape that belong to this moment of the video
function follow() {
  if (!video || !talking) return;
  const t = video.currentTime, line = subtitles.findLast((s) => s[0] <= t) ?? subtitles[0], mouth = visemes.findLast((v) => v[0] <= t) ?? visemes[0];
  const put = (el: Element | null, text: string) => { if (el && el.textContent !== text) el.textContent = text; };
  put(said.lang, line[1]); put(said.sub, line[2]);
  put(said.viseme, 'viseme_' + mouth[1]);
  requestAnimationFrame(follow);
}
function talk(page: HTMLElement) {
  const on = !!video && page.contains(video);
  if (!video || on === talking) return;
  talking = on;
  if (on) requestAnimationFrame(follow);
  if (on) { if (!calm.matches) video.play().catch(() => {}); } else { video.pause(); mute(true); }
}
function mute(quiet: boolean) {
  if (!video || !sound) return;
  video.muted = quiet;
  sound.querySelector('span')!.textContent = quiet ? 'Play sound' : 'Mute';
  sound.toggleAttribute('data-on', !quiet);
}
sound?.addEventListener('click', () => {
  if (!video) return;
  if (video.muted) { video.currentTime = 0; mute(false); video.play().catch(() => mute(true)); } else mute(true);
});

function draw(pos: number) {
  let now = 0;
  pages.forEach((p, k) => {
    const inn = k ? covered(k - 1, pos) : 1, out = covered(k, pos);
    if (inn > 0.5) now = k;
    const away = 1 - inn;
    if (side) {
      const inside = clamp(pos - p.rest, 0, p.extra);
      p.el.style.transform = p.right ? `translate3d(${away * vw}px,0,0)` : `translate3d(0,${away * vh - inside}px,0)`;
      if (p.cap) p.cap.style.transform = `translate3d(0,${inside}px,0)`; // keeps text clear of the menu
    }
    p.el.style.borderRadius = corners(side && p.right, inn > 0 && inn < 1 ? away : 0);
    if (calm.matches) return;
    p.shade.style.opacity = String(out * 0.45);
    const live = out > 0 && out < 1;
    const size = 1 - out * p.shrink;
    if (!side) {
      p.body.style.transformOrigin = `50% ${p.el.offsetHeight - vh * 0.5}px`;
      p.body.style.transform = live ? `translate3d(0,${-out * vh * 0.16}px,0) scale(${size})` : '';
      return;
    }
    // Shrink towards the part of the page that stays visible longest
    const next = pages[k + 1]?.right;
    p.body.style.transformOrigin = next ? `${vw * 0.03}px 34%` : `${vw * 0.05}px ${p.extra}px`;
    p.body.style.transform = !live ? '' : next ? `translate3d(${-out * vw * 0.03}px,${-out * vh * 0.05}px,0) scale(${size})` : `translate3d(0,${-out * vh * 0.05}px,0) scale(${size})`;
    if (!p.art) return;
    p.art.style.transformOrigin = '0 100%';
    p.art.style.transform = !live ? '' : next ? `translate3d(${-out * vw * 0.24}px,0,0) scale(${1 - out * p.shrink * 0.6})` : `translate3d(0,${-out * vh * 0.12}px,0)`;
  });

  // The big name shrinks into the menu bar while the second page comes over
  const n = side ? clamp(covered(0, pos) / 0.8) : clamp(pos / (vh * 0.45));
  const e = side ? n : 1 - (1 - n) ** 3;
  name.style.transform = `translate(${mix(nameFrom.x, nameTo.x, e)}px,${mix(nameFrom.y, nameTo.y, e)}px) scale(${mix(1, nameTo.k, e)})`;
  word2.style.transform = drop.y ? `translate(${mix(drop.x, 0, ease((e - 0.5) / 0.28))}px,${mix(drop.y, 0, ease((e - 0.74) / 0.26))}px)` : ''; // right first, then up, so the names never cross

  let i = 0;
  while (i < stops.length - 2 && pos >= stops[i + 1].at) i++;
  const a = stops[i], b = stops[i + 1];
  const raw = clamp((pos - a.at) / (b.at - a.at));
  const last = side && b.at >= max - 1; // the ball is early, then comes up together with the Contact page
  const come = covered(pages.length - 2, pos);
  const t = ease(last ? come / (1 - LAST) : raw);
  const size = mix(a.size, b.size, t);
  let x = mix(a.x, b.x, t);
  // On phones the ball takes the right edge, so it does not roll over the headings
  if (!side && a.x !== b.x) x = mix(x, vw - size - 6, ease(raw / 0.3) * ease((1 - raw) / 0.3));
  // Roll flat when both spots are on the floor, hop when they are at different heights
  const level = Math.abs(a.y + a.size - b.y - b.size) < 4;
  const lifted = side && b.lift ? 0.3 : level ? 0 : 0.16; // a page coming from below kicks the ball up
  const hop = side ? vh * lifted * 4 * t * (1 - t) : 0;
  const y = mix(a.y + a.size, b.y + b.size + (last ? (1 - come) * vh : 0), t) - size - hop;
  const spin = calm.matches ? 0 : (mix(a.roll, b.roll, t) / 62) * (180 / Math.PI);
  ball.style.transform = `translate3d(${x}px,${y}px,0) scale(${size / BALL}) translate(180px,180px) rotate(${spin}deg) translate(-180px,-180px)`;

  // At the end the ball opens out into the Send button. Scrolling back closes it again
  const near = clamp((pos - ready.from) / (ready.to - ready.from));
  marks.style.opacity = String(Math.min(clamp(1 - near / 0.3), clamp((size - 14) / 16)));
  ball.style.visibility = near >= 0.3 ? 'hidden' : 'visible';
  mail.style.opacity = near > 0 ? '1' : '0';
  const w = mail.offsetWidth, h = mail.offsetHeight, grown = ease((near - 0.3) / 0.7);
  mail.style.clipPath = near >= 1 ? '' : `inset(0 ${((1 - grown) * (w - h)) / 2}px round ${mix(h / 2, 16, grown)}px)`;
  mail.style.color = near >= 1 ? '' : `rgb(0 0 0 / ${clamp((near - 0.6) / 0.4)})`;

  if (pos >= max - 2) now = pages.length - 1;
  pages.forEach((p, k) => p.el.classList.toggle('here', k === now));
  talk(pages[now].el);
  if (!side) {
    // The bar takes the colour of the page under it
    let top = 0;
    pages.forEach((p, k) => { if (k && pos + 32 >= p.rest) top = k; });
    const dark = pages[top].el.classList.contains('dark');
    const tone = Math.round((pages[top].el.classList.contains('grey') ? 228 : 255) * (1 - covered(top, pos) * 0.45));
    bar.classList.toggle('on-dark', dark);
    bar.style.background = dark || calm.matches ? '' : `rgb(${tone},${tone},${tone})`;
  }
  let id = '';
  for (let k = 0; k <= now; k++) if (pages[k].el.id) id = pages[k].el.id;
  links.forEach((l) => {
    if (!l.closest('nav')) return;
    if (l.hash === `#${id}`) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
  });
}

// The pages follow the scroll exactly. Stop anywhere and they stay there.
const wake = () => { if (!frame) frame = requestAnimationFrame(() => { frame = 0; draw(clamp(scrollY, 0, max)); }); };

const landing = (k: number) => clamp(pages[clamp(k, 0, pages.length - 1)].rest, 0, max);
const goTo = (top: number) => scrollTo({ top, behavior: calm.matches ? 'auto' : 'smooth' });

// A click on the ball makes it hop. Links and buttons under it keep working
stage.addEventListener('click', (e) => {
  if (!calm.matches && onBall(e.clientX, e.clientY) && !(e.target as Element).closest('a, button, input, textarea, label, video')) kick();
});

addEventListener('scroll', wake, { passive: true });
addEventListener('resize', measure);
// A sideways swipe on a trackpad should move the page too
addEventListener('wheel', (e) => {
  if (!side || e.ctrlKey || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
  e.preventDefault();
  scrollBy(0, e.deltaX);
}, { passive: false });
addEventListener('keydown', (e) => {
  if (!side || e.altKey || e.ctrlKey || e.metaKey || (e.target as Element).closest('input, textarea')) return;
  const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
  if (!dir) return;
  e.preventDefault();
  let k = 0;
  pages.forEach((p, j) => { if (scrollY >= p.rest - 4) k = j; });
  const p = pages[k];
  // The long experience page moves in steps before the next page comes
  if (dir > 0 && scrollY < p.rest + p.extra - 4) return goTo(Math.min(scrollY + vh * 0.6, p.rest + p.extra));
  if (dir < 0 && p.extra && scrollY > p.rest + 4) return goTo(Math.max(scrollY - vh * 0.6, landing(k)));
  goTo(landing(k + dir));
});
links.forEach((l) => l.addEventListener('click', (e) => {
  const k = pages.findIndex((p) => `#${p.el.id}` === l.hash);
  if (k < 0) return;
  e.preventDefault();
  $<HTMLElement>('#menu').hidePopover();
  history.replaceState(null, '', l.hash);
  goTo(landing(k));
}));
// Tabbing to something on another page brings that page in
track.addEventListener('focusin', (e) => {
  const el = e.target as HTMLElement;
  if (!side || !el.matches(':focus-visible')) return;
  const k = pages.findIndex((p) => p.el.contains(el)), p = pages[k];
  const at = p.extra ? clamp(el.getBoundingClientRect().top - p.el.getBoundingClientRect().top - vh * 0.4, 0, p.extra) : 0;
  scrollTo({ top: at ? p.rest + at : landing(k) });
});
// Opening or changing to a link such as /#experience lands on that page
function toHash() {
  const k = pages.findIndex((p) => p.el.id && `#${p.el.id}` === location.hash);
  if (k >= 0) requestAnimationFrame(() => scrollTo(0, landing(k)));
}

measure();
document.fonts.ready.then(() => { measure(); toHash(); });
addEventListener('hashchange', toHash);
let known = '';
new ResizeObserver(() => {
  const size = pages.map((p) => `${p.el.offsetWidth}x${p.el.offsetHeight}`).join();
  if (size !== known) { known = size; measure(); }
}).observe(track);
