const hero = document.querySelector('.contact-hero');
const stage = hero.querySelector('.contact-stage');
const letter = hero.querySelector('.contact-letter');
const postmark = letter.querySelector('[data-contact-date]');
const stamp = letter.querySelector('.contact-letter__copied');
const address = letter.querySelector('.contact-letter__email').textContent.trim();
const button = hero.querySelector('[data-contact-copy]');
const status = hero.querySelector('[role="status"]');

const viennaDate = new Intl.DateTimeFormat('de-AT', {
  timeZone: 'Europe/Vienna', day: '2-digit', month: '2-digit', year: 'numeric',
});
const hour = 60 * 60 * 1000;
let dateTimer;

function updatePostmark() {
  clearTimeout(dateTimer);
  if (document.hidden) return;
  const now = Date.now();
  const today = viennaDate.format(now);
  if (postmark.textContent !== today) postmark.textContent = today;
  // Both CET and CEST reach midnight on a full UTC hour.
  dateTimer = setTimeout(updatePostmark, hour - now % hour);
}

updatePostmark();
document.addEventListener('visibilitychange', updatePostmark);

const canTilt = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
let frame;

function resetTilt() {
  cancelAnimationFrame(frame);
  letter.style.removeProperty('--tilt-x');
  letter.style.removeProperty('--tilt-y');
}

stage.addEventListener('pointermove', event => {
  if (!canTilt.matches || event.pointerType !== 'mouse') return;
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() => {
    // Measure the fixed stage, so the rotation never feeds back into the pointer coordinates.
    const rect = stage.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    letter.style.setProperty('--tilt-x', `${-y * 6}deg`);
    letter.style.setProperty('--tilt-y', `${x * 5}deg`);
  });
});
stage.addEventListener('pointerleave', resetTilt);
stage.addEventListener('pointercancel', resetTilt);
canTilt.addEventListener('change', resetTilt);

async function copyAddress() {
  try {
    await navigator.clipboard.writeText(address);
    return true;
  } catch {
    // Older browsers and restricted contexts may still allow a user-initiated copy.
    const previousFocus = document.activeElement;
    const field = document.createElement('textarea');
    field.readOnly = true;
    field.className = 'oj-sr-only';
    field.value = address;
    document.body.append(field);
    try {
      field.focus({ preventScroll: true });
      field.select();
      field.setSelectionRange(0, address.length);
      return document.execCommand('copy');
    } catch {
      return false;
    } finally {
      field.remove();
      previousFocus?.focus({ preventScroll: true });
    }
  }
}

let copying = false;
let resetTimer;

function clearFeedback() {
  status.classList.add('oj-sr-only');
  hero.classList.remove('is-copied');
  status.textContent = '';
}

button.addEventListener('click', async () => {
  if (copying) return;
  copying = true;
  clearTimeout(resetTimer);
  const repeating = hero.classList.contains('is-copied');
  clearFeedback();
  const copied = await copyAddress();
  copying = false;
  if (!copied) {
    status.classList.remove('oj-sr-only');
    status.textContent = 'Kopieren fehlgeschlagen. Bitte markiere und kopiere die Adresse manuell.';
    return;
  }
  hero.classList.add('is-copied');
  // Two quick copies can land in the same frame without restarting the CSS animation.
  if (repeating) {
    for (const animation of stamp.getAnimations()) animation.currentTime = 0;
  }
  status.textContent = 'E-Mail-Adresse kopiert.';
  resetTimer = setTimeout(clearFeedback, 3000);
});
button.hidden = false;
