// Contact form: checks the fields, sends the message with Web3Forms and says what happened.
const form = document.querySelector<HTMLFormElement>('#write')!;
const ball = document.querySelector<HTMLButtonElement>('.mail')!;
const status = form.querySelector<HTMLElement>('.status')!;
const fields = [...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('.field input, .field textarea')];
form.noValidate = true; // our own messages; without JavaScript the browser still checks
let busy = false;

const wrong = (f: HTMLInputElement | HTMLTextAreaElement) => {
  const v = f.value.trim();
  if (f.name === 'name') return v ? '' : 'Write your name';
  if (f.name === 'email') return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v) ? '' : v ? 'Check this address' : 'Write your email';
  return v ? '' : 'Write a message';
};
function mark(f: HTMLInputElement | HTMLTextAreaElement, text: string) {
  f.setAttribute('aria-invalid', String(!!text));
  document.getElementById(f.getAttribute('aria-describedby')!)!.textContent = text;
}

fields.forEach((f) => f.addEventListener('input', () => {
  if (f.getAttribute('aria-invalid') === 'true') mark(f, wrong(f));
  if (!busy) { ball.textContent = 'Send'; status.textContent = ''; }
}));

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (busy) return;
  fields.forEach((f) => mark(f, wrong(f)));
  const first = fields.find(wrong);
  if (first) return first.focus();
  busy = true;
  ball.textContent = 'Sending';
  status.textContent = '';
  try {
    const res = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(20000) });
    if (!(await res.json()).success) throw new Error('refused');
    form.reset();
    ball.textContent = 'Sent';
    status.classList.remove('bad');
    status.textContent = 'Your message was sent.';
  } catch {
    ball.textContent = 'Try again'; // what they wrote stays in the form
    status.classList.add('bad');
    status.textContent = 'Not sent. Try again, or email me.';
  }
  busy = false;
});

// The copyright year stays right without rebuilding the site
document.querySelector('[data-year]')!.textContent = String(new Date().getFullYear());
