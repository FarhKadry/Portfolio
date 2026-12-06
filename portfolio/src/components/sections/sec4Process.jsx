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
    <article className="sec4__step" style={{ '--i': index }}>
      <span className={`sec4__pin sec4__pin--${step.color}`} aria-hidden="true" />
      <div className="sec4__stepTop">
        <span className="sec4__num" aria-hidden="true">{step.num}</span>
        <span className={`sec4__badge sec4__badge--${step.color}`}>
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

export default function Sec4Process() {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        { big: '(min-width: 541px)', reduce: '(prefers-reduced-motion: reduce)' },
        ({ conditions }) => {
          if (!conditions.big || conditions.reduce) return;

          gsap
            .timeline({ scrollTrigger: { trigger: '.sec4__head', start: 'top 90%', end: 'top 40%', scrub: 0.6 } })
            .from('.sec4__head .subheading', { opacity: 0, scale: 0.5, rotation: -6, transformOrigin: '0% 100%', ease: 'back.out(2)', duration: 1 })
            .from('.sec4__heading .w', { opacity: 0, yPercent: 70, rotation: () => gsap.utils.random(-12, 12), ease: 'back.out(1.8)', duration: 1, stagger: 0.25 }, '-=0.5')
            .from('.sec4__star', { opacity: 0, scale: 0, rotation: -120, ease: 'back.out(3)', duration: 0.8 }, '-=0.3')
            .from('.sec4__lead', { opacity: 0, y: 20, duration: 0.8 }, '-=0.4');

          const cards = gsap.utils.toArray('.sec4__step');
          cards.forEach((card, i) => {
            gsap.from(card, { opacity: 0, y: 60, rotation: i % 2 ? 4 : -4, ease: 'back.out(1.6)', scrollTrigger: { trigger: card, start: 'top 95%', end: 'top 70%', scrub: 0.6 } });
            const next = cards[i + 1];
            if (next) {
              gsap.to(card, { scale: 0.92, rotation: i % 2 ? 2.5 : -2.5, ease: 'none', scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 25%', scrub: true } });
            }
          });
        }
      );
    },
    { scope: root }
  );

  return (
    <section className="sec4" ref={root} aria-labelledby="sec4-title">
      <div className="sec4__inner">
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

        <div className="sec4__stack">
          {STEPS.map((step, i) => (
            <Step key={step.num} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
