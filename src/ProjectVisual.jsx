import './project-visual.css';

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

export default function ProjectVisual({ project }) {
  const image = <img className="project-visual" src={project.media} alt="" loading="lazy" decoding="async" />;
  if (project.staticArt) return image;
  return <>
    <object className="project-visual" data-src={project.media} type="image/svg+xml" tabIndex={0}
      aria-label={`Interactive ${project.name} diagram`} onKeyDown={forwardFigureKey} />
    <noscript>{image}</noscript>
  </>;
}
