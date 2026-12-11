import { useEffect, useRef, useState } from 'react';
import RetroWindow from '../components/common/RetroWindow';
import Avatar from '../components/common/Avatar';
import WelcomeText from './WelcomeText';
import LoadingText from './LoadingText';
import './preloader.css';

const LINES = [
  'Waiting for something big...',
  'Loading your experience...',
  'Your patience flatters me...',
  'Play with Farh while you wait...',
  'Warming up the stickers...',
  'Sharpening every pixel...',
  'Almost there, promise...',
];
const LINE_MS = 1400;

const pickLines = (n) => [...LINES].sort(() => Math.random() - 0.5).slice(0, n);

// word: 'welcome' (launch screen) or 'loading' (every other page)
export default function Preloader({ layout = 'desktop', loader, morphing = false, ready = false, word = 'welcome', className = '' }) {
  const bar = useRef(null);
  const percent = useRef(null);
  const [lines] = useState(() => pickLines(3));
  const [line, setLine] = useState(0);

  useEffect(() => {
    let raf;
    const tick = (now) => {
      const start = loader.startedAt.current;
      const timeShare = start ? Math.max(0, now - start) / loader.minDuration : 0;
      const p = morphing ? 1 : Math.min(loader.fraction.current, timeShare, 1);
      const value = Math.round(p * 100);
      if (bar.current) {
        bar.current.style.setProperty('--p', p.toFixed(4));
        bar.current.setAttribute('aria-valuenow', value);
      }
      if (percent.current) percent.current.textContent = `${value}%`;
      if (!morphing) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [loader, morphing]);

  useEffect(() => {
    if (!loader.fontsReady) return;
    const id = setInterval(() => setLine((i) => (i + 1) % lines.length), LINE_MS);
    return () => clearInterval(id);
  }, [loader.fontsReady, lines.length]);

  return (
    <RetroWindow className={`preloader ${className}`} data-layout={layout} data-morph={morphing}>
      <div className="preloader__content">
        <div className="preloader__hero">
          {word === 'loading' ? (
            <LoadingText className="preloader__word" playing={loader.fontsReady} />
          ) : (
            <WelcomeText className="preloader__welcome" playing={loader.fontsReady} />
          )}
          <Avatar className="preloader__avatar" size="calc(var(--cs) * 140.73 * var(--u))" autoplay={word === 'welcome'} />
        </div>

        <div className="preloader__progress">
          <div
            ref={bar}
            className="preloader__bar"
            role="progressbar"
            aria-label="Loading"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={0}
          >
            <span className="preloader__fill" />
          </div>
          <p ref={percent} className="preloader__percent text_extraBold font_lightBlack" aria-hidden="true">
            0%
          </p>
          {ready ? (
            <p className="preloader__tap text_bold font_lightBlack" aria-live="polite">
              Tap to start
            </p>
          ) : (
            <p key={line} className="preloader__line riseWord font_dm text_regular font_lightBlack" aria-live="polite">
              {lines[line]}
            </p>
          )}
        </div>
      </div>
    </RetroWindow>
  );
}
