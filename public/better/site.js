const REDIRECT_URL = 'https://sarthi.fly/';
const statusText = document.querySelector('[data-redirect-status]');
const redirectBox = document.querySelector('[data-redirect-box]');
const stayButton = document.querySelector('[data-stay]');

let redirectCancelled = false;
let remainingSeconds = 10;

function updateRedirectText() {
  if (!statusText) return;
  statusText.textContent = redirectCancelled
    ? 'You are staying on icandobetter.tech.'
    : `Redirecting to sarthi.fly in ${remainingSeconds} seconds. Interact to stay here.`;
}

function cancelRedirect() {
  if (redirectCancelled) return;
  redirectCancelled = true;
  clearTimeout(redirectTimer);
  clearInterval(countdownTimer);
  redirectBox?.classList.add('is-cancelled');
  if (stayButton) {
    stayButton.textContent = 'Stopped';
    stayButton.disabled = true;
  }
  updateRedirectText();
}

const countdownTimer = setInterval(() => {
  remainingSeconds = Math.max(0, remainingSeconds - 1);
  updateRedirectText();
}, 1000);

const redirectTimer = setTimeout(() => {
  window.location.assign(REDIRECT_URL);
}, 10000);

stayButton?.addEventListener('click', cancelRedirect);
window.addEventListener('pointerdown', cancelRedirect, { once: true });
window.addEventListener('keydown', cancelRedirect, { once: true });
window.addEventListener('scroll', cancelRedirect, { once: true, passive: true });
window.addEventListener('wheel', cancelRedirect, { once: true, passive: true });

function cardStep(track) {
  const card = track.querySelector(':scope > article');
  if (!card) return track.clientWidth * 0.8;
  return card.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0);
}

function updateCarousel(track) {
  const progress = document.querySelector(`[data-progress-for="${track.id}"]`);
  const prev = document.querySelector(`[data-carousel-prev="${track.id}"]`);
  const next = document.querySelector(`[data-carousel-next="${track.id}"]`);
  const count = track.children.length;
  const step = cardStep(track);
  const index = Math.min(count, Math.max(1, Math.round(track.scrollLeft / step) + 1));
  if (progress) progress.textContent = `${String(index).padStart(2, '0')} / ${String(count).padStart(2, '0')}`;

  const maxScroll = track.scrollWidth - track.clientWidth - 2;
  if (prev) prev.disabled = track.scrollLeft <= 2;
  if (next) next.disabled = track.scrollLeft >= maxScroll;
}

for (const track of document.querySelectorAll('[data-carousel]')) {
  const move = direction => {
    track.scrollBy({ left: direction * cardStep(track), behavior: 'smooth' });
  };

  document.querySelector(`[data-carousel-prev="${track.id}"]`)?.addEventListener('click', () => move(-1));
  document.querySelector(`[data-carousel-next="${track.id}"]`)?.addEventListener('click', () => move(1));

  track.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      move(1);
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      move(-1);
    }
  });

  track.addEventListener('scroll', () => updateCarousel(track), { passive: true });
  window.addEventListener('resize', () => updateCarousel(track));
  updateCarousel(track);
}
