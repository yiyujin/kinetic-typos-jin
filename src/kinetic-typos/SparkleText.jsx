import { useEffect, useRef } from 'react';
import { Sparkle } from './Sparkle.js';

export function SparkleText({ text, fontSize, color1, color2, fontWeight, fontFamily }) {
  const ref = useRef();

  useEffect(() => {
    const instance = new Sparkle(text, { fontSize, color1, color2, fontWeight, fontFamily });
    const el = instance.render();
    ref.current.innerHTML = '';
    ref.current.appendChild(el);
  }, [text, fontSize, color1, color2, fontWeight, fontFamily]);

  return <span ref={ref} />;
}

export default SparkleText;
