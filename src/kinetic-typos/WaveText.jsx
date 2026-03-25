import { useEffect, useRef } from 'react';
import { Wave } from './Wave.js';

export function WaveText({ text, fontSize, fontWeight, fontFamily }) {
  const ref = useRef();

  useEffect(() => {
    const instance = new Wave(text, { fontSize, fontWeight, fontFamily });
    const el = instance.render();
    ref.current.innerHTML = '';
    ref.current.appendChild(el);
  }, [text, fontSize, fontWeight, fontFamily]);

  return <span ref={ref} />;
}

export default WaveText;
