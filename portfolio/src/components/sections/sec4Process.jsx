import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Heading from '../common/heading';
import Subheading from '../common/subheading';
import star from '../../assets/sticker-star.svg';
import icon05 from '../../assets/icon05.svg';
import icon06 from '../../assets/icon06.svg';
import icon01 from '../../assets/icon01.svg';
import icon07 from '../../assets/icon07.svg';
import './sec4Process.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// The big stroke, in a 1280 × 3200 frame: the tangle beside cards 1–2,
// the loosening line beside cards 3–4, then a soft curl at the end
const VB_H = 3200;
const TANGLE =
  'M900 260 C1180 220 1260 520 1060 560 C860 600 760 380 940 360 C1160 340 1240 760 1000 800 C760 840 700 560 880 560 C1100 560 1250 980 1020 1060 C800 1140 690 900 860 880 C1060 860 1200 1250 1000 1340 C860 1400 760 1300 820 1220 C880 1140 980 1300 900 1460';
const WANDER =
  ' C820 1620 520 1620 420 1760 C320 1900 160 1960 220 2100 C280 2240 520 2180 500 2320 C480 2440 300 2420 360 2520 C360 2550 360 2565 360 2580';
const CURL = ' C400 2680 280 2780 330 2890 C370 2980 470 3000 530 2960';
const PATH = TANGLE + WANDER + CURL;

const DASH = 72; // bump size of the stroke

const STEPS = [
  {
    num: '01',
    title: 'Getting curious',
    text: 'Every project starts with questions. I dig into the problem, the people and the context before I touch a single pixel.',
    chips: ['Questions', 'Context', 'Desk research'],
    color: 'yellow',
    icon: icon05,
  },
  {
    num: '02',
    title: 'Getting insights',
    text: 'Interviews, surveys and usability tests turn guesses into evidence, so I design for how people actually behave.',
    chips: ['Interviews', 'Personas', 'Testing'],
    color: 'teal',
    icon: icon06,
  },
  {
    num: '03',
    title: 'Defining the mission',
    text: 'I frame one clear goal, then map it out with user flows, journeys and diagrams that keep every decision on track.',
    chips: ['Goals', 'User flows', 'Diagrams'],
    color: 'pink',
    icon: icon01,
  },
  {
    num: '04',
    title: 'Ideating and implementing',
    text: 'Sketches become prototypes and prototypes become products: designed in Figma, built in React, then tested again.',
    chips: ['Sketches', 'Prototypes', 'Code'],
    color: 'cream',
    icon: icon07,
  },
];

function Step({ step, index }) {
  return (
    <article className={`sec4__step sec4__step--${step.color}`} style={{ '--i': index }}>
      <div className="sec4__stepTop">
        <span className="sec4__num" aria-hidden="true">{step.num}</span>
        <span className="sec4__badge">
          <img src={step.icon} alt="" />
        </span>
      </div>
      <h3 className="sec4__title">{step.title}</h3>
      <p className="sec4__text">{step.text}</p>
      <ul className="sec4__chips">
        {step.chips.map((chip) => (
          <li key={chip}>{chip}</li>
        ))}
      </ul>
    </article>
  );
}

const lengthOf = (d) => {
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  p.setAttribute('d', d);
  return p.getTotalLength();
};

export default function Sec4Process() {
  const root = useRef(null);
  const svg = useRef(null);
  const line = useRef(null);

  useGSAP(
    () => {
      const path = line.current;
      const L1 = lengthOf(TANGLE);
      const L2 = lengthOf(TANGLE + WANDER);
      const L = path.getTotalLength();

      // Trim without a mask: the bumpy dash pattern only goes up to the drawn length,
      // then one long gap, so nothing past the tip shows where the line crosses itself
      const dashFor = (len) => {
        if (len <= 0.5) return `0 ${L + 1000}`;
        const n = Math.floor(len / (DASH * 2));
        const rest = len - n * DASH * 2;
        const parts = [];
        for (let i = 0; i < n; i++) parts.push(DASH, DASH);
        parts.push(Math.min(rest, DASH) || 0.01, L + 1000);
        return parts.join(' ');
      };
      const tip = { len: 0 };
      const paint = () => {
        path.setAttribute('stroke-dasharray', dashFor(tip.len));
        path.style.visibility = tip.len > 0.5 ? 'visible' : 'hidden';
      };

      // where the "pen line" (70% down the screen, in frame units) is → how much is drawn
      const MAP = [[300, 0], [1450, L1], [2560, L2], [2980, L]];
      const lengthAt = (y) => {
        if (y <= MAP[0][0]) return 0;
        for (let i = 1; i < MAP.length; i++) {
          const [y0, l0] = MAP[i - 1];
          const [y1, l1] = MAP[i];
          if (y <= y1) return l0 + ((y - y0) / (y1 - y0)) * (l1 - l0);
        }
        return L;
      };

      const mm = gsap.matchMedia();
      mm.add(
        { big: '(min-width: 541px)', reduce: '(prefers-reduced-motion: reduce)' },
        ({ conditions }) => {
          if (!conditions.big || conditions.reduce) {
            tip.len = L;
            paint();
            return;
          }

          tip.len = 0;
          paint();
          const toLen = gsap.quickTo(tip, 'len', { duration: 0.6, ease: 'power3.out', onUpdate: paint });
          const follow = () => {
            const box = svg.current.getBoundingClientRect();
            const y = ((window.innerHeight * 0.7 - box.top) / box.height) * VB_H;
            toLen(lengthAt(y));
          };
          ScrollTrigger.create({ trigger: root.current, start: 'top bottom', end: 'bottom top', onUpdate: follow, onRefresh: follow });

          // heading block springs in word by word
          gsap
            .timeline({ scrollTrigger: { trigger: '.sec4__head', start: 'top 90%', end: 'top 40%', scrub: 0.6 } })
            .from('.sec4__head .subheading', { opacity: 0, scale: 0.5, rotation: -6, transformOrigin: '0% 100%', ease: 'back.out(2)', duration: 1 })
            .from('.sec4__heading .w', { opacity: 0, yPercent: 70, rotation: () => gsap.utils.random(-12, 12), ease: 'back.out(1.8)', duration: 1, stagger: 0.25 }, '-=0.5')
            .from('.sec4__star', { opacity: 0, scale: 0, rotation: -120, ease: 'back.out(3)', duration: 0.8 }, '-=0.3')
            .from('.sec4__lead', { opacity: 0, y: 20, duration: 0.8 }, '-=0.4');

          // in each stack the first card comes in, then shrinks and tilts back as the second slides over it
          gsap.utils.toArray('.sec4__stack').forEach((stack, s) => {
            const [first, second] = stack.querySelectorAll('.sec4__step');
            gsap.from(first, { opacity: 0, y: 60, rotation: s ? 4 : -4, ease: 'back.out(1.6)', scrollTrigger: { trigger: first, start: 'top 95%', end: 'top 70%', scrub: 0.6 } });
            gsap.to(first, { scale: 0.92, rotation: s ? 2.5 : -2.5, ease: 'none', scrollTrigger: { trigger: second, start: 'top bottom', end: 'top 25%', scrub: true } });
          });
        }
      );
    },
    { scope: root }
  );

  return (
    <section className="sec4" ref={root} aria-labelledby="sec4-title">
      <svg ref={svg} className="sec4__svg" viewBox={`0 0 1280 ${VB_H}`} aria-hidden="true">
        <path ref={line} className="sec4__line" d={PATH} />
      </svg>

      <div className="sec4__head">
        <Subheading as="p">
          <span className="accent font_pink2">M</span>y <span className="accent font_pink2">P</span>rocess
        </Subheading>
        <Heading className="sec4__heading" as="h2">
          <span id="sec4-title">
            <span className="w">How</span> <span className="w">a</span>{' '}
            <span className="sec4__word w">
              <span className="accent font_pink2">spark</span>
              <img className="sec4__star" src={star} alt="" />
            </span>{' '}
            <span className="w">becomes</span> <span className="w">a</span> <span className="w">product</span>
          </span>
        </Heading>
        <p className="sec4__lead font_bricolage">
          Four steps I come back to on every project, from a messy question to something people can actually use.
        </p>
      </div>

      <div className="sec4__stack sec4__stack--a">
        {STEPS.slice(0, 2).map((step, i) => (
          <Step key={step.num} step={step} index={i} />
        ))}
      </div>

      <div className="sec4__stack sec4__stack--b">
        {STEPS.slice(2).map((step, i) => (
          <Step key={step.num} step={step} index={i} />
        ))}
      </div>
    </section>
  );
}