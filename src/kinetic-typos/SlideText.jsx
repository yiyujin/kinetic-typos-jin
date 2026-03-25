import { useEffect, useRef } from 'react';
import { Slide } from './Slide.js';

export function SlideText({ text1, text2, fontSize, speed, color1, color2, fontWeight, fontFamily }) {
  const ref = useRef();

  useEffect(() => {
    const instance = new Slide(text1, text2, { fontSize, speed, color1, color2, fontWeight, fontFamily });
    const el = instance.render();
    ref.current.innerHTML = '';
    ref.current.appendChild(el);
  }, [text1, text2, fontSize, speed, color1, color2, fontWeight, fontFamily]);

  return <span ref={ref} />;
}

export default SlideText;
