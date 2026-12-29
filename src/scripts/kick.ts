// The ball on the home page hops once when it is clicked or tapped
const ball = document.querySelector<SVGElement>('[data-kick]');

/** Is this point of the screen on the ball? */
export function onBall(x: number, y: number) {
  if (!ball || ball.style.visibility === 'hidden') return false;
  const r = ball.querySelector('circle')!.getBoundingClientRect(), half = r.width / 2;
  return Math.hypot(x - r.left - half, y - r.top - half) <= Math.max(half, 22); // small balls stay easy to tap
}

let air = false;
export function kick() {
  if (!ball || air) return;
  const size = ball.querySelector('circle')!.getBoundingClientRect().width, marks = ball.querySelector('[data-marks]')!;
  const up = 'cubic-bezier(.2, .7, .4, 1)', down = 'cubic-bezier(.6, 0, .8, .3)', to = (h: number) => `0 ${-h}px`;
  air = true;
  marks.animate([{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: 720, easing: 'cubic-bezier(.23, 1, .32, 1)' });
  ball.animate([
    { translate: to(0), offset: 0, easing: up }, { translate: to(size), offset: 0.36, easing: down },
    { translate: to(0), offset: 0.68, easing: up }, { translate: to(size * 0.18), offset: 0.84, easing: down }, { translate: to(0), offset: 1 },
  ], 720).finished.catch(() => {}).finally(() => { air = false; });
}
