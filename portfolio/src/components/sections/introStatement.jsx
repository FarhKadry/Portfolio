import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import ScrollStroke from '../common/scrollStroke';
import Button from '../common/button';
import arrow from '../../assets/arrow.svg';
import icon06 from '../../assets/icon06.svg';
import icon05 from '../../assets/icon05.svg';
import icon02 from '../../assets/icon02.svg';
import icon09 from '../../assets/icon09.svg';
import icon01 from '../../assets/icon01.svg';
import icon07 from '../../assets/icon07.svg';
import icon11 from '../../assets/icon11.svg';
import './introStatement.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// relative weights on the scroll timeline, not seconds anymore
const CHAR_STEP = 1;
const STICKER_STEP = 3;

const PIN_LENGTH = 2.2; // how many screen-heights of scrolling the typing takes while the text is pinned
// stroke progress (0 → 1) at each stage: fast on the way in, slow while the text types, fast again after
const STROKE_IN = 0.3; // drawn by the time the text locks (0.34 = right beside the text)
const STROKE_PINNED = 0.45; // drawn by the time the typing ends — the gap is the slow part
const STROKE_AFTER = 1; // screen-heights of scrolling for the rest of the stroke once the text is done
const IDENTITY_STEP = 10; // scroll room for "Identity" to drop in before the typing carries on
const HEAVY = 800; // Bricolage tops out at 800
const THIN = 200; // lightest a letter gets under the cursor
const HOVER_REACH = 2.2; // how far (in em) the hover affects neighbouring letters

// what screen readers get, the animated version below is hidden from them
const READ_ALOUD =
  'I create digital experiences that balance intuition, identity and research, to make products not just usable, but memorable.';

const SENTENCE = [
  { type: 'text', value: 'I create ' },
  { type: 'sticker', src: icon06 },
  { type: 'text', value: ' digital ' },
  { type: 'heavy', value: 'experiences' },
  { type: 'text', value: ' ' },
  { type: 'sticker', src: icon05 },
  { type: 'text', value: ' that balance ' },
  { type: 'heavy', value: 'intuition' },
  { type: 'text', value: ', ' },
  { type: 'sticker', src: icon02 },
  { type: 'text', value: ' ' },
  { type: 'identity' },
  { type: 'text', value: ' ' },
  { type: 'sticker', src: icon09 },
  { type: 'text', value: ' and research, ' },
  { type: 'sticker', src: icon01 },
  { type: 'text', value: ' to make products not just ' },
  { type: 'heavy', value: 'usable' },
  { type: 'text', value: ', ' },
  { type: 'sticker', src: icon07 },
  { type: 'text', value: ' but ' },
  { type: 'heavy', value: 'memorable' },
  { type: 'sticker', src: icon11, last: true },
];

const IDENTITY = [
  { char: 'I', className: 'font_pacifico font_pink2 intro__big intro__tightI' },
  { char: 'd', className: 'font_pacifico font_pink2 intro__big intro__tightD' },
  { char: 'e', className: 'font_bricolage font_teal1 text_semiBold' },
  { char: 'n', className: 'font_bricolage font_teal1 text_semiBold' },
  { char: 't', className: 'font_bricolage font_teal1 text_semiBold' },
  { char: 'i', className: 'font_bricolage font_teal1 text_semiBold' },
  { char: 't', className: 'font_pacifico font_pink2 intro__big' },
  { char: 'y', className: 'font_pacifico font_pink2 intro__big' },
];

function TypedText({ value }) {
  return value.split(/(\s+)/).map((part, i) => {
    if (!part) return null;
    if (/^\s+$/.test(part)) {
      return (
        <span key={i} className="intro__char" data-type="char">
          {' '}
        </span>
      );
    }
    return (
      <span key={i} className="intro__word">
        {[...part].map((char, j) => (
          <span key={j} className="intro__char" data-type="char">
            {char}
          </span>
        ))}
      </span>
    );
  });
}

export default function IntroStatement() {
  const root = useRef(null);
  const text = useRef(null);
  const strokeSvg = useRef(null);
  const strokeReveal = useRef(null);

  const { contextSafe } = useGSAP(
    () => {
      const items = gsap.utils.toArray('[data-type]', root.current);
      const chars = items.filter((el) => el.dataset.type === 'char');
      const heavyChars = gsap.utils.toArray('.intro__heavy .intro__char', root.current);
      let caretOn = null;

      const reserve = () => {
        heavyChars.forEach((el) => {
          el.style.width = '';
          el.style.fontWeight = HEAVY;
          const size = parseFloat(getComputedStyle(el).fontSize);
          el.style.width = `${el.getBoundingClientRect().width / size}em`;
          el.style.fontWeight = '';
        });
      };
      reserve();
      document.fonts.ready.then(() => {
        reserve();
        ScrollTrigger.refresh();
      });

      const strokePath = strokeReveal.current;
      const strokeLength = strokePath.getTotalLength();
      gsap.set(strokePath, { strokeDasharray: strokeLength, strokeDashoffset: strokeLength });

      const moveCaret = (el) => {
        if (caretOn === el) return;
        if (caretOn) caretOn.classList.remove('is-caret');
        if (el) el.classList.add('is-caret');
        caretOn = el;
      };

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set(items, { autoAlpha: 1 });
        gsap.set(heavyChars, { '--w': HEAVY });
        gsap.set(strokePath, { strokeDashoffset: 0 });
        gsap.set('.intro__cta', { opacity: 1 });
        moveCaret(chars[chars.length - 1]);
        return;
      }

      // STROKE PT 1
      gsap.to(strokePath, {
        strokeDashoffset: strokeLength * (1 - STROKE_IN),
        ease: 'none',
        scrollTrigger: {
          trigger: strokeSvg.current,
          start: 'top 85%',
          endTrigger: text.current,
          end: 'center center',
          scrub: 0.6,
        },
      });

      const charTimes = [];

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: text.current,
          start: 'center center', // TRIGGER START
          end: () => `+=${window.innerHeight * PIN_LENGTH}`,
          pin: root.current,
          pinSpacing: true, 
          scrub: 0.4,
          invalidateOnRefresh: true,
        },
        onUpdate: () => {
          const now = tl.time();
          let last = null;
          for (const { el, at } of charTimes) {
            if (at > now) break;
            last = el;
          }
          moveCaret(last);
        },
      });

      // stickers and the CTA bounce in real time when the scroll reaches them going down
      const bounce = (el) => {
        if (tl.scrollTrigger.direction !== 1) return;
        gsap.fromTo(
          el,
          { scale: 0, rotation: -30 },
          { scale: 1, rotation: 0, duration: 0.8, ease: 'elastic.out(1, 0.45)', overwrite: true }
        );
      };

      let t = 0.01;
      items.forEach((el) => {
        if (el.dataset.type === 'identity') {
          if (el !== el.parentElement.firstElementChild) return; 
          const letters = el.parentElement.children;
          tl.fromTo(
            letters,
            {
              autoAlpha: 0,
              x: () => gsap.utils.random(-30, 30),
              y: () => gsap.utils.random(-110, -50),
              rotation: () => gsap.utils.random(-70, 70),
              scale: 0.3,
            },
            {
              autoAlpha: 1,
              x: 0,
              y: 0,
              rotation: 0,
              scale: 1,
              ease: 'back.out(2.5)', 
              duration: CHAR_STEP * 4,
              stagger: { each: CHAR_STEP * 0.8, from: 'random' },
            },
            t
          );
          t += IDENTITY_STEP;
          return;
        }

        if (el.dataset.type === 'sticker') {
          tl.set(el, { autoAlpha: 1 }, t);
          tl.call(bounce, [el.firstElementChild], t);
          t += STICKER_STEP;
          return;
        }

        tl.set(el, { autoAlpha: 1 }, t);
        charTimes.push({ el, at: t });
        t += CHAR_STEP;

        // FONT WEIIGHT EFFECT
        const word = el.closest('.intro__heavy');
        if (word && el === word.lastElementChild) {
          const letters = word.querySelectorAll('.intro__char');
          tl.fromTo(
            letters,
            { '--w': 400 }, 
            { '--w': HEAVY, duration: CHAR_STEP * 4, stagger: CHAR_STEP * 0.8, immediateRender: false },
            t
          );
          if (word.dataset.last) t = tl.duration(); 
          // FINISHES TILL THE LAST WORD
        }
      });

      // CTA last
      const cta = root.current.querySelector('.intro__cta');
      tl.set(cta, { opacity: 1 }, t + STICKER_STEP);
      tl.call(bounce, [cta], t + STICKER_STEP);
      tl.to({}, { duration: STICKER_STEP }); 


      tl.fromTo(
        strokePath,
        { strokeDashoffset: strokeLength * (1 - STROKE_IN) },
        { strokeDashoffset: strokeLength * (1 - STROKE_PINNED), duration: tl.duration(), immediateRender: false },
        0.01 // FOR SCROLL TO AVOID FREEZE
      );
      gsap.fromTo(
        strokePath,
        { strokeDashoffset: strokeLength * (1 - STROKE_PINNED) },
        {
          strokeDashoffset: 0,
          ease: 'none',
          immediateRender: false,
          scrollTrigger: {
            start: () => tl.scrollTrigger.end,
            end: () => tl.scrollTrigger.end + window.innerHeight * STROKE_AFTER,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        }
      );
    },
    { scope: root }
  );

  const scatter = contextSafe((e) => {
    gsap.to(e.currentTarget, {
      x: gsap.utils.random(-22, 22),
      y: gsap.utils.random(-30, 12),
      rotation: gsap.utils.random(-25, 25),
      duration: 0.45,
      ease: 'back.out(3)',
      overwrite: 'auto',
    });
  });

  const settle = contextSafe(() => {
    gsap.to('.intro__identity .intro__char', {
      x: 0,
      y: 0,
      rotation: 0,
      duration: 0.9,
      ease: 'elastic.out(1, 0.4)',
      stagger: 0.03,
      overwrite: 'auto',
    });
  });

  // heavy words: the letter under the cursor goes thin, neighbours less so
  const flex = contextSafe((e) => {
    const word = e.currentTarget;
    const reach = parseFloat(getComputedStyle(word).fontSize) * HOVER_REACH;
    word.querySelectorAll('.intro__char').forEach((el) => {
      const box = el.getBoundingClientRect();
      const distance = Math.abs(e.clientX - (box.left + box.width / 2));
      const pull = Math.max(0, 1 - distance / reach);
      gsap.to(el, { '--h': pull * (HEAVY - THIN), duration: 0.3, ease: 'power2.out', overwrite: 'auto' });
    });
  });

  const unflex = contextSafe((e) => {
    gsap.to(e.currentTarget.querySelectorAll('.intro__char'), {
      '--h': 0,
      duration: 0.6,
      ease: 'power3.out',
      stagger: 0.02,
      overwrite: 'auto',
    });
  });

  return (
    <section className="intro" ref={root}>
      <ScrollStroke svgRef={strokeSvg} revealRef={strokeReveal} />

      <div className="intro__content">
      <p className="intro__srOnly">{READ_ALOUD}</p>

      <p ref={text} aria-hidden="true" className="intro__text font_bricolage text_regular font_pitchBlack text_alignCenter">
        {SENTENCE.map((part, i) => {
          if (part.type === 'text') return <TypedText key={i} value={part.value} />;

          if (part.type === 'sticker') {
            return (
              <span key={i} className={`intro__sticker ${part.last ? 'intro__sticker--last' : ''}`} data-type="sticker">
                <img src={part.src} alt="" draggable="false" />
              </span>
            );
          }

          if (part.type === 'heavy') {
            return (
              <span
                key={i}
                className="intro__word intro__heavy"
                data-last={i === SENTENCE.length - 2 ? 'true' : undefined}
                onPointerMove={flex}
                onPointerLeave={unflex}
              >
                {[...part.value].map((char, j) => (
                  <span key={j} className="intro__char" data-type="char">
                    {char}
                  </span>
                ))}
              </span>
            );
          }

          return (
            <span key={i} className="intro__word intro__identity text_strokeEm" onPointerLeave={settle}>
              {IDENTITY.map((letter, j) => (
                <span key={j} className={`intro__char ${letter.className}`} data-type="identity" onPointerEnter={scatter}>
                  {letter.char}
                </span>
              ))}
            </span>
          );
        })}
      </p>

      <Button container="intro__cta" cta="View Projects" link="/projects" icon={arrow} />
      </div>
    </section>
  );
}