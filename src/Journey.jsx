import { useEffect, useRef, useState } from 'react';
import Weather from './Weather.jsx';
import './wind.css';

const stops = { main: 'Introduction', services: 'Services', work: 'Selected work', about: 'Experience', contact: 'Contact' };
const clamp = value => Math.min(1, Math.max(0, value));
const ease = t => t * t * (3 - 2 * t);

export default function Journey({ paused }) {
  const scene = useRef(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const [sunset, woods, moon, berlin, weather, summit, shade, sparks] = scene.current.children;
    const sections = Object.keys(stops).map(id => document.getElementById(id));
    const header = document.querySelector('.site-header');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let frame;

    function draw() {
      frame = 0;
      const h = innerHeight;
      const tops = sections.map(section => section.getBoundingClientRect().top);
      const index = tops.findLastIndex(top => top <= h * .48);
      setCurrent(Math.max(0, index));
      header.classList.toggle('is-scrolled', scrollY > 40);

      // Normalize against the actual sections: the project reel can expand into a grid.
      const enter = i => reduced.matches ? Number(index >= i) : ease(clamp((.98 - tops[i] / h) / .82));
      const forest = enter(1), night = enter(2), history = enter(3), end = enter(4);
      const travel = reduced.matches ? 0 : clamp(scrollY / h);
      const pan = reduced.matches ? 0 : clamp(-tops[2] / (tops[3] - tops[2]));
      sunset.style.transform = reduced.matches ? 'none' : `scale(${1 + travel * .28})`;
      woods.hidden = !forest || night === 1;
      woods.style.opacity = forest;
      woods.style.transform = reduced.matches ? 'none' : `scale(${1.15 - forest * .15 + night * .3})`;
      // Start fetching later backgrounds before their crossfades begin.
      if (tops[2] < h * 1.75) moon.hidden = false;
      if (tops[3] < h * 1.75) berlin.hidden = false;
      moon.style.opacity = night;
      moon.style.transform = reduced.matches ? 'none' : `translateX(${(1 - end) * (pan - .5) * 12}%) scale(${1 + (1 - end) * (.28 + history * .22)})`;
      berlin.style.opacity = history - end;
      berlin.style.transform = reduced.matches ? 'none' : `translateY(${(1 - history) * 18}%) scale(${1 + end * .24})`;
      weather.style.opacity = 1 - .33 * history + .33 * end;
      summit.hidden = forest === 1 && !end;
      summit.style.opacity = 1 - forest + end;
      summit.style.transform = reduced.matches ? 'none' : `translateY(${(travel - end) * 32}%) scale(${1 + (travel - end) * .64})`;
      shade.style.opacity = .6 * forest - .14 * night - .2 * history - .26 * end;
      sparks.style.transform = `translateY(${-12 * (travel + pan)}%)`;
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(draw); }
    const observer = new ResizeObserver(schedule);
    sections.forEach(section => observer.observe(section));
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    reduced.addEventListener('change', schedule);
    draw();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      reduced.removeEventListener('change', schedule);
    };
  }, []);

  return <>
    <div className="landscape" data-paused={paused} aria-hidden="true" ref={scene}>
      <div className="sunset" />
      <div className="woods"><div className="pine near" /><div className="pine west" /></div>
      <div className="moon" hidden />
      <div className="berlin" hidden />
      <Weather paused={paused} night={current >= 2} />
      <div className="summit">
        <div className="summit-art">
          <svg className="scarf" preserveAspectRatio="none" viewBox="0 0 110 52">
            <path d="M0 24 Q26 35 49 24 T108 17 Q78 14 51 34 T0 31Z" />
          </svg>
          <div className="ripples">{Array.from({ length: 12 }, (_, i) => (
            <i key={i} style={{ left: `${(i * 31) % 80}%`, top: `${i * 8}%`, animationDelay: `${-i * .57}s` }} />
          ))}</div>
        </div>
        <div className="pine near" /><div className="pine far" /><div className="pine west" />
      </div>
      <div className="shade" />
      <div className="sparks">{Array.from({ length: 26 }, (_, i) => (
        <i key={i} style={{ left: `${(i * 37) % 99}%`, top: `${42 + (i * 43) % 57}%`, animationDelay: `${-i * 1.31}s` }} />
      ))}</div>
    </div>
    <nav className="waypoints" aria-label="Scenes">
      {Object.entries(stops).map(([id, title], i) => <a key={id} href={`#${id}`} aria-current={i === current ? 'location' : undefined}>
        <span>{title}</span>
      </a>)}
    </nav>
  </>;
}
