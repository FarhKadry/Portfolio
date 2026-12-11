import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Preloader from './Preloader';
import { useAssetLoader } from './useAssetLoader';
import { useSceneLayout } from '../launch/scale';
import './siteLoader.css';

const EXIT_MS = 450;
const HOLD_MS = 250;

// The "Loading" preloader over every page on first visit. The launch screen ("/") has its own.
export default function SiteLoader() {
  const { pathname } = useLocation();
  const [active] = useState(() => pathname !== '/');
  if (!active) return null;
  return <SiteLoaderScreen />;
}

function SiteLoaderScreen() {
  const layout = useSceneLayout();
  const loader = useAssetLoader({ minDuration: 2200, waitForPage: true });
  const [phase, setPhase] = useState('loading');

  useEffect(() => {
    const html = document.documentElement;
    html.classList.add('siteLoading');
    html.style.overflow = 'hidden';
    return () => {
      html.classList.remove('siteLoading');
      html.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    if (!loader.done) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t1 = setTimeout(() => setPhase('leaving'), HOLD_MS);
    const t2 = setTimeout(() => setPhase('gone'), HOLD_MS + (reduced ? 0 : EXIT_MS));
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [loader.done]);

  useEffect(() => {
    if (phase === 'leaving') document.documentElement.classList.remove('siteLoading');
    if (phase === 'gone') document.documentElement.style.overflow = '';
  }, [phase]);

  if (phase === 'gone') return null;

  return (
    <div className={`siteLoader${phase === 'leaving' ? ' isLeaving' : ''}`} aria-busy="true">
      <div className="siteLoader__stage">
        <div className="siteLoader__scene" key={layout}>
          <Preloader layout={layout} loader={loader} word="loading" />
        </div>
      </div>
    </div>
  );
}
