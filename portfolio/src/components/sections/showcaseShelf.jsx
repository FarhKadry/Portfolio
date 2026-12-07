import { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../utils/supabase';
import { useLayout } from '../../launch/scale';
import arrow from '././../../assets/arrow.svg';
import './showcaseShelf.css';


const DESKTOP_SCENE = {
  frame: 1280,
  height: 580,
  fw: 272,
  step: { x: 150, y: -18 },
  stack: { x: 1130, y: 28, dx: 34, dy: -6 },
  shelf: { top: [-10, 292, 1290, 100], front: [-10, 538, 1290, 352], thick: 30 },
};
const LAYOUTS = {
  desktop: { ...DESKTOP_SCENE, mode: 'hover', slot: { x: 52, y: 107 } },
  tablet: { ...DESKTOP_SCENE, mode: 'touch', slot: { x: 562.7, y: 47 } },
  phone: {
    mode: 'touch',
    frame: 393,
    height: 440,
    fw: 201,
    slot: { x: 96, y: 150 },
    step: { x: 150, y: -18 },
    stack: { x: 330, y: 150, dx: 10, dy: -3 },
    shelf: { top: [-10, 300, 403, 250], front: [-10, 420, 403, 370], thick: 16 },
  },
};

const MAX_FOLDERS = 8;
// Intro: waits for the hero title, gathers in ~450ms, then spreads out over 850ms
const START_MS = 900; // the hero title finishes animating, keep in sync with --start in the css
const PUSH_MS = 450; // shelf slide-in, keep in sync with --push in the css
const SPREAD_MS = 850; // one folder's spread, keep in sync with the css (each starts the moment it lands)
const STACK_STEP = 30; // gap between folders flying into the stack, keep in sync with the css
const FLY_MS = 260; // one folder's flight into the stack, keep in sync with the css
const DRAG_START = 6; // px before a press counts as a drag

// ---- Folder drawing (491 × 568)
const BACK =
  'M97.0274 28.7753H73.1041C66.6614 28.7753 61.4385 33.9982 61.4385 40.4409V440.688C61.4385 447.024 65.6941 452.57 71.8141 454.21L489.957 566.251V114.323L272.502 61.4697C268.376 60.4671 264.929 57.6466 263.129 53.8016L251.922 29.8595C250.005 25.7629 246.226 22.8453 241.778 22.0266L131.685 1.76416C125.924 0.703886 120.112 3.34247 117.119 8.37728L109.06 21.9309C106.537 26.1746 101.965 28.7753 97.0274 28.7753Z';
const FRONT =
  'M36.3663 28.7753H12.443C6.00024 28.7753 0.777344 33.9982 0.777344 40.4409V440.688C0.777344 447.024 5.03292 452.57 11.153 454.21L429.296 566.251V114.323L211.841 61.4697C207.715 60.4671 204.268 57.6466 202.468 53.8016L191.261 29.8595C189.344 25.7629 185.565 22.8453 181.117 22.0266L71.024 1.76416C65.2632 0.703886 59.4513 3.34247 56.4577 8.37728L48.3987 21.9309C45.8755 26.1746 41.3034 28.7753 36.3663 28.7753Z';
const SIDE = 'M489.957 115.879L429.296 114.323V566.251L489.957 567.028V115.879Z';
const WINDOW =
  'M379.729 167.595L44.6533 84.0517C36.2461 81.9556 29.4307 85.5886 29.4307 92.1664V383.907C29.4307 390.485 36.2461 397.517 44.6533 399.613L379.729 483.157C388.136 485.253 394.952 481.62 394.952 475.042V183.301C394.952 176.723 388.136 169.692 379.729 167.595Z';
const WINDOW_STROKE =
  'M44.6533 84.0517V85.0517L379.729 168.595V167.595V166.595L44.6533 83.0517V84.0517ZM379.729 167.595V168.595C383.74 169.596 387.335 171.765 389.906 174.418C392.477 177.07 393.981 180.15 393.981 183.059L394.952 183.301L395.922 183.543C395.922 179.874 394.019 176.15 391.08 173.117C388.141 170.086 384.125 167.692 379.729 166.595V167.595ZM394.952 183.301L393.981 183.059V474.8L394.952 475.042L395.922 475.284V183.543L394.952 183.301ZM394.952 475.042L393.981 474.8C393.981 477.709 392.477 480.039 389.906 481.409C387.335 482.78 383.74 483.157 379.729 482.157V483.157V484.157C384.125 485.253 388.141 484.861 391.08 483.295C394.019 481.728 395.922 478.953 395.922 475.284L394.952 475.042ZM379.729 483.157V482.157L44.6533 398.613V399.613V400.613L379.729 484.157V483.157ZM44.6533 399.613V398.613C40.6421 397.613 37.0471 395.443 34.476 392.791C31.9055 390.139 30.401 387.058 30.401 384.149L29.4307 383.907L28.4604 383.666C28.4604 387.334 30.3635 391.059 33.3026 394.091C36.241 397.123 40.2573 399.517 44.6533 400.613V399.613ZM29.4307 383.907L30.401 384.149V92.4083L29.4307 92.1664L28.4604 91.9244V383.666L29.4307 383.907ZM29.4307 92.1664L30.401 92.4083C30.401 89.4995 31.9055 87.1693 34.476 85.7991C37.0471 84.4285 40.6421 84.0516 44.6533 85.0517V84.0517V83.0517C40.2573 81.9557 36.241 82.3472 33.3026 83.9136C30.3635 85.4803 28.4604 88.2555 28.4604 91.9244L29.4307 92.1664Z';

const SHEAR = 'matrix(1 0.2493 0 1 0 -7.337)';
const WIN = { x: 29.43, y: 80.26, width: 365.52, height: 315.6, rx: 15, ry: 12 };

function FolderArt({ src }) {
  const id = useId().replace(/[^\w-]/g, ''); // unique ids per folder, safe inside url(#…)
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
    if (!src) return;
    const img = new Image();
    img.onload = () => setLoaded(true);
    img.src = src;
    if (img.complete) setLoaded(true);
    return () => {
      img.onload = null;
    };
  }, [src]);

  return (
    <svg className="folder__art" viewBox="0 0 491 568" aria-hidden="true">
      <defs>
        <clipPath id={`win${id}`}>
          <rect {...WIN} />
        </clipPath>
        <mask id={`frame${id}`} fill="white">
          <path d={WINDOW} />
        </mask>
        <filter id={`noise${id}`} x="29.4307" y="83.4583" width="365.521" height="400.292" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feTurbulence type="fractalNoise" baseFrequency="1.2858" stitchTiles="stitch" numOctaves="3" result="noise" seed="2050" />
          <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
          <feComponentTransfer in="alphaNoise" result="coloredNoise1">
            <feFuncA type="discrete" tableValues={'1 '.repeat(51) + '0 '.repeat(49)} />
          </feComponentTransfer>
          <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
          <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
          <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
          <feMerge>
            <feMergeNode in="shape" />
            <feMergeNode in="color1" />
          </feMerge>
        </filter>
      </defs>

      <path className="folder__back folder__shape" d={BACK} />
      <path className="folder__front folder__shape" d={FRONT} />
      <path className="folder__side folder__shape" d={SIDE} />

      <g transform={SHEAR}>
        <rect className="folder__win" {...WIN} />
        {src && !loaded && <rect className="folder__loading" {...WIN} />}
        {src && loaded && (
          <image href={src} {...WIN} rx={undefined} ry={undefined} preserveAspectRatio="xMidYMid slice" clipPath={`url(#win${id})`} />
        )}
      </g>
      <g filter={`url(#noise${id})`}>
        <path d={WINDOW_STROKE} fill="black" mask={`url(#frame${id})`} />
      </g>
    </svg>
  );
}


function FolderGhost() {
  return (
    <svg className="folder__ghost" viewBox="0 0 491 568" aria-hidden="true">
      <path d={BACK} />
      <path d={FRONT} />
      <path d={SIDE} />
    </svg>
  );
}

const mod = (a, n) => ((a % n) + n) % n;
const clamp01 = (v) => Math.min(1, Math.max(0, v));

function Shelf({ frame, height, shelf }) {
  const [x1, y1, x2, y2] = shelf.top;
  const [fx1, fy1, fx2, fy2] = shelf.front;
  const t = shelf.thick;
  return (
    <svg className="showcase__shelf" viewBox={`0 0 ${frame} ${height}`} preserveAspectRatio="none" aria-hidden="true">
      <polygon points={`${x1},${y1} ${x2},${y2} ${fx2},${fy2 + t} ${fx1},${fy1 + t}`} fill="var(--mediumBlack)" />
      <polygon points={`${x1},${y1} ${x2},${y2} ${fx2},${fy2} ${fx1},${fy1}`} fill="var(--accent1Lvl1)" />
    </svg>
  );
}

function InfoCard({ item, className = '', cardRef, hidden }) {
  return (
    <Link
      ref={cardRef}
      to={item?.link || '/projects'}
      draggable={false}
      tabIndex={hidden ? -1 : 0}
      className={`showcase__card ${className}`}
      aria-hidden={hidden ? 'true' : undefined}
    >
      {/* keyed so the pop + button press replay for every folder */}
      <span key={item?.id} className="showcase__cardInner">
        <span className="showcase__cardTop">
          <span className="showcase__cardTitle font_bricolage text_extraBold font_pitchBlack">{item?.title}</span>
          <span className="showcase__go">
            <img src={arrow} alt="" draggable={false} />
          </span>
        </span>
        {item?.subtitle && (
          <span className="showcase__cardSub font_bricolage text_medium font_pitchBlack">{item.subtitle}</span>
        )}
      </span>
    </Link>
  );
}

export default function ShowcaseShelf() {
  const layout = useLayout();
  const L = LAYOUTS[layout] || LAYOUTS.desktop;
  const hoverMode = L.mode === 'hover';

  const [items, setItems] = useState([]);
  const [phase, setPhase] = useState('stack');
  const [pos, setPos] = useState(0); 
  const [drag, setDrag] = useState(0); 
  const [hovered, setHovered] = useState(null); 
  const [landed, setLanded] = useState(() => new Set()); // folders that finished flying in

  const stageRef = useRef(null);
  const cardRef = useRef(null);
  const dragRef = useRef(0);
  const press = useRef(null); 
  const lastHovered = useRef(null); 
  const prevPos = useRef(0);
  useEffect(() => {
    prevPos.current = pos + drag;
  });

  useEffect(() => {
    let alive = true;
    supabase
      .from('showcase')
      .select('projectID, title, thumbnail, link, project(category(name))')
      .order('projectID')
      .limit(MAX_FOLDERS)
      .then(({ data, error }) => {
        if (error) return console.error('showcase:', error.message);
        if (!alive) return;
        setItems(
          data.map((row) => ({
            id: row.projectID,
            title: row.title,
            thumbnail: row.thumbnail,
            link: row.link || '/projects',
            subtitle: (row.project?.category || []).map((c) => c.name).slice(0, 2).join(' & '),
          }))
        );
      });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (!items.length) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stacked = START_MS + Math.max(PUSH_MS, (items.length - 1) * STACK_STEP + FLY_MS);
    const a = setTimeout(() => setPhase('spread'), reduced ? 0 : stacked);
    const b = setTimeout(() => setPhase('ready'), reduced ? 0 : stacked + SPREAD_MS);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, [items.length]);

  const n = items.length;
  const active = n ? mod(pos, n) : 0; 


  const spotOf = (i, at = pos + drag) =>
    hoverMode ? mod(i - at + 0.5, n) - 0.5 : mod(i - at + n / 2, n) - n / 2;
  // DESKTOP
  const fadeOf = (o) =>
    hoverMode ? clamp01(Math.min(2 * (o + 0.5), 2 * (n - 0.5 - o))) : clamp01(n / 2 - Math.abs(o));

  const onPointerDown = (e) => {
    if (phase !== 'ready' || e.button > 0) return;
    press.current = { x: e.clientX, moved: false };
    const stepPx = (L.step.x / L.frame) * stageRef.current.clientWidth;

    const move = (ev) => {
      const dx = ev.clientX - press.current.x;
      if (!press.current.moved && Math.abs(dx) < DRAG_START) return;
      press.current.moved = true;
      setHovered(null);
      dragRef.current = -dx / stepPx;
      setDrag(dragRef.current);
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      const d = dragRef.current;
      if (Math.abs(d) > 0.2) setPos((p) => p + (d > 0 ? Math.max(1, Math.round(d)) : Math.min(-1, Math.round(d))));
      dragRef.current = 0;
      setDrag(0);
      setTimeout(() => (press.current = null));
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
  };

  const onFolderClick = (i, e) => {
    if (press.current?.moved) return e.preventDefault(); //PRVENT CLICKING ON DRAG
    if (hoverMode || i === active) return;
    e.preventDefault(); 
    setPos((p) => p + Math.round(spotOf(i)));
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') setPos((p) => p + 1);
    else if (e.key === 'ArrowLeft') setPos((p) => p - 1);
    else return;
    e.preventDefault();
  };

  //DESKTOP TRAIL
  const placeCard = (e, instant) => {
    const card = cardRef.current;
    const stage = stageRef.current;
    if (!card || !stage) return;
    const r = stage.getBoundingClientRect();
    const x = e.clientX - r.left;
    if (instant) card.style.transition = 'none';
    card.style.setProperty('--mx', `${x}px`);
    card.style.setProperty('--my', `${e.clientY - r.top}px`);
    card.dataset.flip = x + card.offsetWidth + 32 > stage.clientWidth; // flip near the right edge
    if (instant) {
      void card.offsetWidth; // apply the jump before turning transitions back on
      card.style.transition = '';
    }
  };
  const onFolderEnter = (i, e) => {
    if (!hoverMode || phase !== 'ready' || e.pointerType !== 'mouse' || press.current?.moved) return;
    placeCard(e, hovered === null);
    lastHovered.current = i;
    setHovered(i);
  };
  const onFolderLeave = (i, e) => {
    if (hoverMode && e.pointerType === 'mouse') setHovered((h) => (h === i ? null : h));
  };
  const onStageMove = (e) => {
    if (hoverMode && hovered !== null && e.pointerType === 'mouse') placeCard(e);
  };

  const dragging = drag !== 0;

  return (
    <div className="showcase" data-mode={L.mode}>
      {/* TABLET AND PHONE DRAG */}
      {!hoverMode && n > 0 && (
        <div className={`showcase__info is-${phase} ${dragging ? 'is-dragging' : ''}`}>
          <InfoCard item={items[active]} />
        </div>
      )}

      <div
        ref={stageRef}
        className={`showcase__stage is-${phase} ${dragging ? 'is-dragging' : ''}`}
        style={{
          '--frame': L.frame,
          '--h': L.height,
          '--fw': L.fw,
          '--ax': L.slot.x,
          '--ay': L.slot.y,
          '--dx': L.step.x,
          '--dy': L.step.y,
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onStageMove}
        onKeyDown={onKeyDown}
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured projects"
      >
        <div className="showcase__track">
          <Shelf frame={L.frame} height={L.height} shelf={L.shelf} />

          {items.map((it, i) => {
            const o = spotOf(i);
            const wrapped = Math.abs(o - spotOf(i, prevPos.current)) > n / 2;
            const isUp = hoverMode ? i === hovered : i === active;
            return (
              <Link
                key={it.id}
                to={it.link}
                draggable={false}
                className={`folder ${landed.has(it.id) ? 'is-landed' : ''} ${isUp ? (hoverMode ? 'is-raised' : 'is-active') : ''} ${wrapped ? 'is-wrapping' : ''}`}
                style={{
                  '--cx': L.stack.x + i * L.stack.dx,
                  '--cy': L.stack.y + i * L.stack.dy,
                  '--o': o,
                  '--i': i,
                  '--order': n - 1 - i,
                  '--fade': fadeOf(o),
                  zIndex: 50 - Math.round(o * 2), 
                }}
                aria-label={`${it.title}${it.subtitle ? `, ${it.subtitle}` : ''}`}
                aria-current={!hoverMode && i === active ? 'true' : undefined}
                onPointerEnter={(e) => onFolderEnter(i, e)}
                onPointerLeave={(e) => onFolderLeave(i, e)}
                onClick={(e) => onFolderClick(i, e)}
                // the moment a folder lands on the stack it carries straight on into its spot
                onAnimationEnd={(e) => {
                  if (e.target === e.currentTarget && e.animationName === 'folder-in') setLanded((s) => new Set(s).add(it.id));
                }}
              >
                <FolderGhost />
                <div className="folder__body">
                  <FolderArt src={it.thumbnail} />
                </div>
              </Link>
            );
          })}
        </div>
{/* DESKTOP HOVER */}
        {hoverMode && (
          <InfoCard
            item={items[hovered ?? lastHovered.current]}
            cardRef={cardRef}
            hidden
            className={hovered !== null ? 'is-on' : ''}
          />
        )}
      </div>
    </div>
  );
}
