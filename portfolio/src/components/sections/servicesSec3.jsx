import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { supabase } from '../../utils/supabase';
import Heading from '../common/heading';
import TestimonialFace from '../common/testimonialFace';
import TestimonialCard from '../common/testimonialCard';
import pfpPink from '../../assets/testimonialPfp1.svg';
import pfpYellow from '../../assets/testimonialPfp2.svg';
import './servicesSec3.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Sec3Services() {
  const root = useRef(null);
  const head = useRef(null);
  const [items, setItems] = useState([]);

  useEffect(() => {
    let alive = true;
    supabase
      .from('testimonials')
      .select('testID, name, job, quote, img')
      .order('testID')
      .then(({ data, error }) => {
        if (error) return console.error('testimonials:', error.message);
        if (alive) setItems(data);
      });
    return () => {
      alive = false;
    };
  }, []);
  const left = items.filter((_, i) => i % 2 === 0);
  const right = items.filter((_, i) => i % 2 === 1);
// TITLE ANIMATION 
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap
          .timeline({ scrollTrigger: { trigger: '.testi__head', start: 'top 90%', end: 'top 45%', scrub: 0.6 } })
          .from('.testi__title .w', { opacity: 0, yPercent: 70, rotation: () => gsap.utils.random(-12, 12), ease: 'back.out(1.8)', duration: 1, stagger: 0.25 });
      });
    },
    { scope: root }
  );

  return (
    <section className="testi" ref={root} aria-labelledby="testi-title">
      <div className="testi__head" ref={head}>
        <TestimonialFace hoverRef={head} />
        <Heading as="h2" className="testi__title">
          <span id="testi-title">
            <span className="w accent font_pink2">Te</span>
            <span className="w">st</span>
            <span className="w accent font_pink2">im</span>
            <span className="w">o</span>
            <span className="w accent font_pink2">ni</span>
            <span className="w">a</span>
            <span className="w accent font_pink2">ls</span>
          </span>
        </Heading>
      </div>

      {items.length > 0 && (
        <div className="testi__cards">
          <div className="testi__col testi__col--left">
            {left.map((t) => (
              <TestimonialCard key={t.testID} name={t.name} role={t.job} text={t.quote} pfp={t.img || pfpYellow} side="left" className="appearPop shift1" />
            ))}
          </div>
          <div className="testi__col testi__col--right">
            {right.map((t) => (
              <TestimonialCard key={t.testID} name={t.name} role={t.job} text={t.quote} pfp={t.img || pfpPink} side="right" className="appearPop" />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
