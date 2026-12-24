import { useEffect, useState } from 'react';
import rawArt from './workflow-art.svg?raw';
import './anatomy.css';
import './figure.css';

// Production already ships this inline SVG in the prerendered page.
const art = import.meta.env.SSR || import.meta.env.DEV
  ? rawArt
  : document.querySelector('.figure-machine')?.innerHTML;
const stages = ['Collect', 'Process', 'Deliver'];

export default function WorkflowFigure() {
  const [stage, setStage] = useState(0);
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let timer;
    function start() {
      clearInterval(timer);
      setStage(0);
      if (!reduced.matches) timer = setInterval(() => {
        if (!document.hidden) setStage(current => (current + 1) % stages.length);
      }, 2400);
    }
    start();
    reduced.addEventListener('change', start);
    return () => { clearInterval(timer); reduced.removeEventListener('change', start); };
  }, []);
  function followPointer(event) {
    if (event.pointerType !== 'mouse') return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
    const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
    event.currentTarget.style.setProperty('--pointer-x', `${x * 100}%`);
    event.currentTarget.style.setProperty('--pointer-y', `${y * 100}%`);
    event.currentTarget.style.setProperty('--tilt-x', `${(0.5 - y) * 8}deg`);
    event.currentTarget.style.setProperty('--tilt-y', `${(x - 0.5) * 10}deg`);
  }
  function resetPointer(event) {
    ['--pointer-x', '--pointer-y', '--tilt-x', '--tilt-y'].forEach(property => event.currentTarget.style.removeProperty(property));
  }
  return (
    <figure className="workflow-figure iso" data-theme="light" data-stage={stage} style={{ '--stage': stage }}>
      <div className="figure-art" onPointerMove={followPointer} onPointerLeave={resetPointer}>
        <div className="figure-machine" dangerouslySetInnerHTML={{ __html: art }} />
      </div>
      <div className="figure-bottomline"><span>ONE STEP AT A TIME</span><span className="figure-readout">{String(stage + 1).padStart(2, '0')} / {stages[stage]}</span></div>
    </figure>
  );
}
