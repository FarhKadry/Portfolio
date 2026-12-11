import { useEffect, useRef, useState } from 'react';
import { preloadSounds } from '../utils/sounds';

const TIMEOUT = 8000;
const MAX_WAIT = 15000;
const QUIET = 600;
const TARGET = 0.8;
const IMAGE_WEIGHT = 4;

let pendingData = 0;

if (typeof window !== 'undefined' && !window.__fetchTracked) {
  window.__fetchTracked = true;
  const original = window.fetch.bind(window);
  window.fetch = (input, init) => {
    const url = typeof input === 'string' ? input : input?.url || '';
    if (!url.includes('/rest/v1/')) return original(input, init);
    pendingData += 1;
    return original(input, init).finally(() => {
      pendingData -= 1;
    });
  };
}

const withTimeout = (p) => Promise.race([p, new Promise((r) => setTimeout(r, TIMEOUT))]).catch(() => {});
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const loadImage = (src) =>
  new Promise((resolve) => {
    const img = new Image();
    img.onload = img.onerror = resolve;
    img.src = src;
  });

const loadFonts = () =>
  document.fonts
    ? Promise.all([
        document.fonts.load('400 100px "Pacifico"'),
        document.fonts.load('400 50px "Bricolage Grotesque"'),
        document.fonts.load('700 50px "Bricolage Grotesque"'),
      ]).then(() => document.fonts.ready)
    : Promise.resolve();

const pageLoaded = () =>
  document.readyState === 'complete'
    ? Promise.resolve()
    : new Promise((resolve) => window.addEventListener('load', resolve, { once: true }));

const pageImages = () =>
  [...document.images].filter(
    (img) =>
      (img.currentSrc || img.src) &&
      !img.closest('.siteLoader') &&
      img.getClientRects().length > 0 &&
      (img.loading !== 'lazy' || img.getBoundingClientRect().top < window.innerHeight * 1.5)
  );

const contentLoaded = (onProgress) =>
  new Promise((resolve) => {
    const start = performance.now();
    let lastChange = start;
    let lastTotal = -1;
    const id = setInterval(() => {
      const imgs = pageImages();
      const loaded = imgs.filter((img) => img.complete).length;
      const share = imgs.length ? loaded / imgs.length : 1;
      const now = performance.now();
      if (imgs.length !== lastTotal || pendingData > 0) {
        lastTotal = imgs.length;
        lastChange = now;
      }
      onProgress(share);
      if ((now - lastChange >= QUIET && share >= TARGET) || now - start > MAX_WAIT) {
        clearInterval(id);
        resolve();
      }
    }, 100);
  });

export function useAssetLoader({ images = [], minDuration = 3300, waitForPage = false } = {}) {
  const fraction = useRef(0);
  const startedAt = useRef(null);
  const [fontsReady, setFontsReady] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let finished = 0;
    let imageShare = 0;
    const weight = waitForPage ? IMAGE_WEIGHT : 0;

    const tasks = [
      withTimeout(loadFonts()),
      withTimeout(preloadSounds()),
      ...images.map((src) => withTimeout(loadImage(src))),
      ...(waitForPage ? [withTimeout(pageLoaded())] : []),
    ];

    const update = () => {
      fraction.current = (finished + imageShare * weight) / (tasks.length + weight);
    };

    tasks.forEach((t) =>
      t.then(() => {
        finished += 1;
        update();
      })
    );

    const content = waitForPage
      ? Promise.all(tasks).then(() =>
          contentLoaded((share) => {
            imageShare = share;
            update();
          })
        ).then(() => {
          imageShare = 1;
          update();
        })
      : Promise.all(tasks);

    Promise.race([tasks[0], wait(1500)]).then(() => {
      if (cancelled) return;
      startedAt.current = performance.now();
      setFontsReady(true);
      Promise.all([content, wait(minDuration)]).then(() => !cancelled && setDone(true));
    });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { fraction, startedAt, fontsReady, done, minDuration };
}
