import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import DetailsHeading from './detailsHeading';
import './screensCarousel.css';

gsap.registerPlugin(ScrollTrigger);

const RATIOS = ['desktop', 'phone', 'watch', 'tv'];
const BASE = 0.045;
const MAX_BOOST = 10;

// Endless strip of screens (the set is rendered twice so the jump back is seamless).
// Drifts left; scrolling the page down speeds it up to the left, scrolling up sends it right.
// Drag (mouse) and swipe (touch) still work. Reduced motion: no drift.
export default function ScreensCarousel({ gallery }) {
  const trackRef = useRef(null);
  const images = (gallery?.images || []).filter((im) => im.src);
  const ratio = RATIOS.includes(gallery?.ratio) ? gallery.ratio : 'phone';

  let set = images;
  while (set.length && set.length < 6) set = set.concat(images);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const speed = { v: BASE };
    let pos = 0;
    let x0 = null;
    let s0 = 0;
    let touching = false;
    let resume = 0;

    const wrap = (v) => {
      const h = track.scrollWidth / 2;
      return h ? ((v % h) + h) % h : v;
    };
    const busy = () => x0 !== null || touching;

    const onScroll = () => {
      if (!busy()) return;
      const w = wrap(track.scrollLeft);
      if (w !== track.scrollLeft) track.scrollLeft = w;
      pos = track.scrollLeft;
    };
    const onDown = (e) => {
      if (e.pointerType !== 'mouse') {
        touching = true;
        clearTimeout(resume);
        return;
      }
      x0 = e.clientX;
      s0 = track.scrollLeft;
      track.classList.add('isDrag');
      track.setPointerCapture(e.pointerId);
    };
    const onMove = (e) => {
      if (x0 === null) return;
      track.scrollLeft = wrap(s0 - (e.clientX - x0));
      pos = track.scrollLeft;
    };
    const onUp = (e) => {
      if (e.pointerType !== 'mouse') {
        clearTimeout(resume);
        resume = setTimeout(() => {
          touching = false;
          pos = track.scrollLeft;
        }, 1200);
        return;
      }
      x0 = null;
      track.classList.remove('isDrag');
    };

    track.addEventListener('scroll', onScroll, { passive: true });
    track.addEventListener('pointerdown', onDown);
    track.addEventListener('pointermove', onMove);
    track.addEventListener('pointerup', onUp);
    track.addEventListener('pointercancel', onUp);

    const cleanupListeners = () => {
      clearTimeout(resume);
      track.removeEventListener('scroll', onScroll);
      track.removeEventListener('pointerdown', onDown);
      track.removeEventListener('pointermove', onMove);
      track.removeEventListener('pointerup', onUp);
      track.removeEventListener('pointercancel', onUp);
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return cleanupListeners;

    const trigger = ScrollTrigger.create({
      trigger: track,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate(self) {
        const dir = self.direction;
        const boost = gsap.utils.clamp(0, MAX_BOOST, Math.abs(self.getVelocity()) / 150);
        gsap.to(speed, {
          v: dir * BASE * (1 + boost),
          duration: 0.25,
          ease: 'power1.out',
          overwrite: true,
          onComplete: () => gsap.to(speed, { v: dir * BASE, duration: 1.4, ease: 'power2.out' }),
        });
      },
    });
    const tick = (time, dt) => {
      if (busy()) return;
      pos = wrap(pos + Math.min(dt, 50) * speed.v);
      track.scrollLeft = pos;
    };
    gsap.ticker.add(tick);

    return () => {
      cleanupListeners();
      trigger.kill();
      gsap.ticker.remove(tick);
      gsap.killTweensOf(speed);
    };
  }, [images.length]);

  if (!images.length) return null;

  const item = (im, i, copy) => (
    <li key={`${copy ? 'c' : 'o'}${i}`} className="pscreens__item" aria-hidden={copy || undefined}>
      <div className="pscreens__shot">
        <img src={im.src} alt={copy ? '' : im.alt || ''} loading="lazy" draggable="false" />
      </div>
      {im.alt && <p className="pscreens__label h5_3 text_bold font_lightBlack" aria-hidden="true">{im.alt}</p>}
    </li>
  );

  return (
    <article className={`pblock pscreens pscreens--${ratio}`}>
      <DetailsHeading title="Screens" />
      <ul ref={trackRef} className="pscreens__track" tabIndex={0} aria-label="Screens, looping. Drag or scroll sideways">
        {set.map((im, i) => item(im, i, false))}
        {set.map((im, i) => item(im, i, true))}
      </ul>
    </article>
  );
}
