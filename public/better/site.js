function forwardFigureKey(event) {
  if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) return;
  const svgDocument = event.currentTarget.contentDocument;
  const root = svgDocument?.documentElement;
  if (!root) return;
  root.dispatchEvent(new svgDocument.defaultView.KeyboardEvent('keydown', {
    key: event.key,
    shiftKey: event.shiftKey,
    bubbles: true,
    cancelable: true,
  }));
  event.preventDefault();
}

document.querySelectorAll('.product-media object').forEach(figure => {
  figure.addEventListener('keydown', forwardFigureKey);
});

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
  redirectBox?.remove();
}

const countdownTimer = setInterval(() => {
  remainingSeconds = Math.max(0, remainingSeconds - 1);
  updateRedirectText();
}, 1000);
const redirectTimer = setTimeout(() => window.location.assign(REDIRECT_URL), 10000);

stayButton?.addEventListener('click', cancelRedirect);
window.addEventListener('pointerdown', cancelRedirect, { once: true });
window.addEventListener('keydown', cancelRedirect, { once: true });
window.addEventListener('scroll', cancelRedirect, { once: true, passive: true });
window.addEventListener('wheel', cancelRedirect, { once: true, passive: true });
