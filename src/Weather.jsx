import { useEffect, useRef } from 'react';

const { sin, cos, PI } = Math;

// Bend the leading and trailing edges separately. Each bird alternates a few
// wingbeats with a long glide instead of flapping in lockstep with the flock.
function bird(ctx, x, y, size, t) {
  const flap = Math.max(0, sin(t * 1.55)) * sin(t * 13);
  const tip = -.38 + flap * .93;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(.23 * sin(t * 1.2));
  ctx.scale(size, size);
  ctx.beginPath();
  ctx.moveTo(-1, tip);
  ctx.quadraticCurveTo(-.36, -.34 + flap * .3, 0, -.07);
  ctx.quadraticCurveTo(.33, -.35 + flap * .3, 1, tip);
  ctx.quadraticCurveTo(.37, -.13 + flap * .35, .06, .07);
  ctx.lineTo(-.08, .15);
  ctx.quadraticCurveTo(-.38, -.14 + flap * .33, -1, tip);
  ctx.fill();
  ctx.restore();
}

function paint(ctx, t, night) {
  const { width: w, height: h } = ctx.canvas;
  ctx.clearRect(0, 0, w, h);
  const unit = Math.min(Math.max(w / 1050, .7), h / 660);
  const gust = t * .061 + .027 * sin(t * 1.06);
  if (!night) {
    ctx.fillStyle = '#281c24';
    for (let flock = 0; flock < 2; flock++) {
      const progress = (t / (flock ? 24 : 17) + (flock ? .08 : .64)) % 1;
      const lead = flock ? 1.22 - progress * 1.4 : progress * 1.45 - .21;
      for (let i = 0; i < (flock ? 4 : 7); i++) {
        const phase = i * 2.34 + flock * 7;
        const x = lead - (flock ? -1 : 1) * (i * .025 + .018 * sin(phase + t * .5));
        const y = (w < h ? .37 : .29) + flock * .036 + .052 * sin(6 * x + t * .35) + .033 * cos(phase) + .009 * sin(t + phase);
        const size = (flock ? 7 : 12) + 4 * cos(phase);
        bird(ctx, x * w, y * h, size * unit, t + phase);
      }
    }
  } else {
    const phase = (t + 2) % 13;
    if (phase < 1.6) {
      const x = (.87 - phase * .22) * w, y = (.08 + phase * .15) * h;
      const trail = ctx.createLinearGradient(x, y, x + w * .1, y - h * .068);
      trail.addColorStop(0, '#fff9de');
      trail.addColorStop(1, '#fff9de00');
      ctx.globalAlpha = sin(PI * phase / 1.6);
      ctx.fillStyle = trail;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w * .1, y - h * .068);
      ctx.lineTo(x, y - 2 * unit);
      ctx.fill();
    }
  }

  // Backlit flecks roll on their long axis as the same gust carries them east.
  for (let i = 0; i < 34; i++) {
    const phase = i * 2.4;
    const depth = .6 + .36 * sin(phase);
    const x = ((gust * depth + i * .618) % 1.1 - .05) * w;
    const y = (.24 + (i * .347 % .56) + .048 * sin(t * depth + phase) + .015 * cos(3 * t + i)) * h;
    ctx.fillStyle = night ? '#fff3c5' : i % 3 ? '#ffe1a0' : '#e38a4d';
    ctx.globalAlpha = .44 + .36 * cos(phase + t * 1.4);
    ctx.beginPath();
    ctx.ellipse(x, y, unit * depth * (night ? 2 : 6), unit * depth * (1.1 + sin(t * 4 + phase)), .76 * sin(t * 2 + i), 0, 2 * PI);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

export default function Weather({ paused, night }) {
  const canvas = useRef(null);
  const clock = useRef(0);
  useEffect(() => {
    const element = canvas.current;
    const ctx = element.getContext('2d');
    if (!ctx) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let frame, previous;
    function animate(now) {
      if (now - previous >= 32) {
        clock.current += Math.min(now - previous, 80) / 1000;
        previous = now;
        paint(ctx, clock.current, night);
      }
      frame = requestAnimationFrame(animate);
    }
    function refresh() {
      cancelAnimationFrame(frame);
      const ratio = Math.min(devicePixelRatio, 2, 1440 / element.clientWidth, 1000 / element.clientHeight);
      element.width = Math.max(1, Math.round(element.clientWidth * ratio));
      element.height = Math.max(1, Math.round(element.clientHeight * ratio));
      paint(ctx, clock.current, night);
      if (!paused && !document.hidden && !reduced.matches) {
        previous = performance.now();
        frame = requestAnimationFrame(animate);
      }
    }
    const observer = new ResizeObserver(refresh);
    observer.observe(element);
    document.addEventListener('visibilitychange', refresh);
    reduced.addEventListener('change', refresh);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener('visibilitychange', refresh);
      reduced.removeEventListener('change', refresh);
    };
  }, [paused, night]);
  return <div className="weather"><div className="mist" /><canvas ref={canvas} /></div>;
}
