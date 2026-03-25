import { useEffect, useRef } from 'react';
import { Wave } from './kinetic-typos/Wave.js';

export default function WaveText({ text, fontSize }) {
  const ref = useRef();
  useEffect(() => {
    const wave = new Wave(text, { fontSize });
    const el = wave.render();
    ref.current.innerHTML = '';
    ref.current.appendChild(el);
  }, [text, fontSize]);
  return <span ref={ref} />;
}
