import { useEffect, useRef } from 'react';
import { Bounce } from './Bounce.js';

export function BounceText({ text, fontSize, speed, color1, color2, fontWeight, fontFamily }) {
  const ref = useRef();

  useEffect(() => {
    const instance = new Bounce(text, { fontSize, speed, color1, color2, fontWeight, fontFamily });
    const el = instance.render();
    ref.current.innerHTML = '';
    ref.current.appendChild(el);
  }, [text, fontSize, speed, color1, color2, fontWeight, fontFamily]);

  return <span ref={ref} />;
}

export default BounceText;
