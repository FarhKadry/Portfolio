import { useEffect, useRef, useState } from 'react';
import './projectSlider.css';

const SWIPE = 60;
const SLIDE_MS = 1200;
const HOLD_MS = 800;

// Up to 3 images that rise one after another and loop. A copy of the first image sits after the last,
// so the loop always moves up. Drag up/down (mouse & pen), the lines, or ↑/↓ keys.
export default function ProjectSlider({ images = [], title }) {
  const slides = images.slice(0, 3);
  const n = slides.length;
  const trackRef = useRef(null);
  const viewportRef = useRef(null);
  const index = useRef(0);
  const drag = useRef({ y: null, moved: false });
  const paused = useRef(false);
  const [current, setCurrent] = useState(0);

  const place = (i, animate = true) => {
    const track = trackRef.current;
    track.style.transition = animate ? '' : 'none';
    track.style.transform = `translateY(-${i * 100}%)`;
    if (!animate) void track.offsetHeight;
  };

  const go = (i) => {
    if (i < 0) {
      place(n, false);
      i = n - 1;
    }
    index.current = Math.min(i, n);
    place(index.current);
    setCurrent(index.current % n);
  };

  const goRef = useRef(go);
  goRef.current = go;

  useEffect(() => {
    if (n < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      if (!paused.current && drag.current.y === null) goRef.current(index.current + 1);
    }, SLIDE_MS + HOLD_MS);
    return () => clearInterval(id);
  }, [n]);

  const onTransitionEnd = (e) => {
    if (e.target === trackRef.current && index.current === n) {
      index.current = 0;
      place(0, false);
    }
  };

  const onPointerDown = (e) => {
    if (n < 2 || e.pointerType === 'touch') return;
    drag.current = { y: e.clientY, moved: false };
    trackRef.current.style.transition = 'none';
    viewportRef.current.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e) => {
    if (drag.current.y === null) return;
    const dy = e.clientY - drag.current.y;
    if (Math.abs(dy) > 4) drag.current.moved = true;
    trackRef.current.style.transform = `translateY(${-index.current * viewportRef.current.clientHeight + dy}px)`;
  };

  const endDrag = (e) => {
    if (drag.current.y === null) return;
    const dy = e.clientY - drag.current.y;
    const moved = drag.current.moved;
    drag.current = { y: null, moved: false };
    trackRef.current.style.transition = '';
    go(moved && dy <= -SWIPE ? index.current + 1 : moved && dy >= SWIPE ? index.current - 1 : index.current);
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      go(index.current + 1);
    }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      go(index.current - 1);
    }
  };

  if (!n) return null;

  const slide = (src, i, copy = false) => (
    <div
      key={copy ? 'copy' : src + i}
      className="pslider__slide"
      role="group"
      aria-roledescription="slide"
      aria-label={`${i + 1} of ${n}`}
      aria-hidden={copy || undefined}
    >
      <img
        src={src}
        alt={copy ? '' : `${title} image ${i + 1}`}
        draggable="false"
        decoding="async"
        fetchPriority={i === 0 && !copy ? 'high' : 'auto'}
      />
    </div>
  );

  return (
    <div
      className="pslider"
      role="group"
      aria-roledescription="carousel"
      aria-label={`${title} images`}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onPointerEnter={() => { paused.current = true; }}
      onPointerLeave={() => { paused.current = false; }}
      onFocus={() => { paused.current = true; }}
      onBlur={() => { paused.current = false; }}
    >
      <div
        ref={viewportRef}
        className="pslider__viewport"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div ref={trackRef} className="pslider__track" onTransitionEnd={onTransitionEnd}>
          {slides.map((src, i) => slide(src, i))}
          {n > 1 && slide(slides[0], 0, true)}
        </div>
      </div>

      {n > 1 && (
        <ol className="pslider__progress">
          {slides.map((_, i) => (
            <li key={i}>
              <button
                type="button"
                className="pslider__line"
                aria-label={`Show image ${i + 1}`}
                aria-current={current === i}
                onClick={() => go(i)}
              >
                <span />
              </button>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
