import { useEffect, useRef } from 'react';
import { Sparkle } from './kinetic-typos/Sparkle.js';

export default function SparkleText({ text, fontSize }) {
  const ref = useRef();
  useEffect(() => {
    const sparkle = new Sparkle(text, { fontSize });
    const el = sparkle.render();
    ref.current.innerHTML = '';
    ref.current.appendChild(el);
  }, [text, fontSize]);
  return <span ref={ref} />;
}
