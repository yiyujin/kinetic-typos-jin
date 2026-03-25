import { useEffect, useRef } from 'react';
import { Slide } from './kinetic-typos/Slide.js';

export default function SlideText({ text, fontSize }) {
  const ref = useRef();
  useEffect(() => {
    const slide = new Slide(text, { fontSize });
    const el = slide.renderElement();
    ref.current.innerHTML = '';
    ref.current.appendChild(el);
  }, [text, fontSize]);
  return <span ref={ref} />;
}
