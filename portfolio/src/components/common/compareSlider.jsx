import { useRef, useState } from 'react';
import strip from '../../assets/compareStrip.png';
import './compareSlider.css';

// Before / after: drag anywhere on the box, or ←/→/Home/End on the strip. Sways until touched.
export default function CompareSlider({ before, after, caption }) {
  const boxRef = useRef(null);
  const dragging = useRef(false);
  const [pos, setPos] = useState(50);
  const [touched, setTouched] = useState(false);

  if (!before?.src || !after?.src) return null;

  const set = (v) => setPos(Math.max(0, Math.min(100, v)));
  const fromPointer = (e) => {
    const r = boxRef.current.getBoundingClientRect();
    set(((e.clientX - r.left) / r.width) * 100);
  };

  const onPointerDown = (e) => {
    dragging.current = true;
    setTouched(true);
    boxRef.current.setPointerCapture(e.pointerId);
    fromPointer(e);
  };
  const onKeyDown = (e) => {
    const step = { ArrowLeft: -5, ArrowRight: 5, Home: -100, End: 100 }[e.key];
    if (step === undefined) return;
    e.preventDefault();
    setTouched(true);
    set(pos + step);
  };

  return (
    <figure className={`compare reveal${touched ? ' isTouched' : ' isIdle'}`} style={{ '--pos': `${pos}%` }}>
      <div
        ref={boxRef}
        className="compare__box"
        onPointerDown={onPointerDown}
        onPointerMove={(e) => dragging.current && fromPointer(e)}
        onPointerUp={() => { dragging.current = false; }}
        onPointerCancel={() => { dragging.current = false; }}
      >
        <div className="compare__layer compare__layer--before">
          <img src={before.src} alt={`Before: ${before.alt || ''}`} draggable="false" />
        </div>
        <div className="compare__layer compare__layer--after">
          <img src={after.src} alt={`After: ${after.alt || ''}`} draggable="false" />
        </div>
        <button
          type="button"
          className="compare__strip"
          role="slider"
          aria-label="Before and after divider"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(pos)}
          style={{ '--strip': `url(${strip})` }}
          onKeyDown={onKeyDown}
        />
      </div>
      {caption && <figcaption className="mcaption text_light font_lightBlack appearRise">{caption}</figcaption>}
    </figure>
  );
}
