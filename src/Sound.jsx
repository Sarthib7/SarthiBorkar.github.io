import { useEffect, useRef, useState } from 'react';

// Synthesize soft wind and open fifths only after a user gesture.
function play() {
  const context = new AudioContext();
  const volume = context.createGain();
  volume.gain.value = 0;
  volume.connect(context.destination);
  const noise = context.createBuffer(1, 6 * context.sampleRate, context.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  const wind = context.createBufferSource();
  wind.buffer = noise;
  wind.loop = true;
  const filter = context.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 380;
  const gust = context.createOscillator();
  const range = context.createGain();
  gust.frequency.value = 1 / 7.6;
  range.gain.value = 165;
  gust.connect(range).connect(filter.frequency);
  const breeze = context.createGain();
  breeze.gain.value = .13;
  wind.connect(filter).connect(breeze).connect(volume);
  gust.start();
  wind.start();

  [146.83, 220, 293.66, 440, 659.25, 880].forEach((frequency, i) => {
    const voice = context.createOscillator();
    const level = context.createGain();
    const pulse = context.createOscillator();
    const depth = context.createGain();
    voice.frequency.value = frequency;
    level.gain.value = depth.gain.value = .032 / (1 + i);
    pulse.frequency.value = .032 + i * .013;
    pulse.connect(depth).connect(level.gain);
    voice.connect(level).connect(volume);
    pulse.start();
    voice.start();
  });
  volume.gain.setTargetAtTime(1, context.currentTime, .6);
  return () => {
    volume.gain.setTargetAtTime(0, context.currentTime, .055);
    setTimeout(() => context.close(), 400);
  };
}

export default function Sound() {
  const stop = useRef(null);
  const [enabled, setEnabled] = useState(false);
  useEffect(() => () => stop.current?.(), []);
  function toggle() {
    if (enabled) {
      stop.current();
      stop.current = null;
    } else {
      stop.current = play();
    }
    setEnabled(!enabled);
  }
  return <button type="button" className="sound" aria-label="Ambient sound" aria-pressed={enabled} onClick={toggle}>
    <span className="wave" aria-hidden="true"><i/><i/><i/><i/><i/></span>
    <span>Sound {enabled ? 'on' : 'off'}</span>
  </button>;
}
