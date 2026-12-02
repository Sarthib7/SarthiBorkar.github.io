function bindCursorTilt(figure) {
  if (!figure) return undefined;
  const shell = figure.closest('.project-media,.product-media') ?? figure;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(pointer: fine)');
  let frame = 0;
  let pointerX = 0;
  let pointerY = 0;

  const render = () => {
    frame = 0;
    if (reduceMotion.matches || !finePointer.matches) return;
    const rect = shell.getBoundingClientRect();
    const x = (pointerX - rect.left) / rect.width - 0.5;
    const y = (pointerY - rect.top) / rect.height - 0.5;
    figure.style.transform = `perspective(720px) translate3d(${(x * 16).toFixed(2)}px, ${(y * 12).toFixed(2)}px, 0) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 12).toFixed(2)}deg) scale(1.045)`;
  };
  const onPointerMove = event => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (!frame) frame = requestAnimationFrame(render);
  };
  const reset = () => {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    figure.style.transform = '';
  };

  shell.addEventListener('pointermove', onPointerMove);
  shell.addEventListener('pointerleave', reset);
  return () => {
    reset();
    shell.removeEventListener('pointermove', onPointerMove);
    shell.removeEventListener('pointerleave', reset);
  };
}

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

document.querySelectorAll('.product-media object').forEach(bindCursorTilt);
