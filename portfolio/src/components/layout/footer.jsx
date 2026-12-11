import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import QuoteButton from '../common/quoteButton';
import Sticker from '../../launch/Sticker';
import { SCENES, useLayout } from '../../launch/scale';
import smiley from '../../assets/sticker-smiley.svg';
import headphones from '../../assets/sticker-headphones.svg';
import star from '../../assets/sticker-star.svg';
import './footer.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const NAV = [
  { name: 'Home', link: '/home' },
  { name: 'Projects', link: '/projects' },
  { name: 'Services', link: '/services' },
  { name: 'About', link: '/about' },
];
const QUICK = [
  { name: 'Sitemap', link: '/sitemap' },
  { name: 'FAQ', link: '/faq' },
  { name: 'Message', link: '/message' },
];

// Same stickers as the launch screen. x / y in design px of that layout's frame width.
// Two ride the ellipse (stuck on the stroke), the star sits in the open space by the links.
// bottom: placed from the footer's bottom edge instead of y, so it stays near the content.
const STICKERS = {
  desktop: [
    { id: 'headphones', label: 'Headphones', src: headphones, x: 250, y: 70, width: 121, height: 121, peel: 170 },
    { id: 'smiley', label: 'Smiley', src: smiley, x: 934, y: 80, width: 92, height: 97, peel: 150, peeled: true },
    { id: 'star', label: 'Star', src: star, x: 1060, bottom: 120, width: 110, height: 119, peel: 182 },
  ],
  tablet: [
    { id: 'smiley', label: 'Smiley', src: smiley, x: 470, y: 60, width: 78, height: 82, peel: 129, peeled: true },
    { id: 'headphones', label: 'Headphones', src: headphones, x: 60, y: 220, width: 90, height: 90, peel: 126 },
    { id: 'star', label: 'Star', src: star, x: 420, y: 270, width: 82, height: 89, peel: 136 },
  ],
  phone: [
    { id: 'smiley', label: 'Smiley', src: smiley, x: 290, y: 40, width: 60.3, height: 63.5, peel: 99, peeled: true },
    { id: 'headphones', label: 'Headphones', src: headphones, x: 30, y: 210, width: 69, height: 69, peel: 97 },
    { id: 'star', label: 'Star', src: star, x: 285, y: 235, width: 64, height: 69, peel: 106 },
  ],
};

// "Ellipse 26" from the Figma footer, in the footer frame's coordinates (1280 wide, y = 0 is
// the frame's top): centre (642.5, 706), radii 934.5 × 760. Written as a path that starts at the
// left and goes over the top first, so the part you can see is what gets drawn first.
const CX = 642.5;
const CY = 706;
const RX = 934.5;
const RY = 760;
const ELLIPSE = `M ${CX - RX} ${CY} A ${RX} ${RY} 0 0 1 ${CX + RX} ${CY} A ${RX} ${RY} 0 0 1 ${CX - RX} ${CY}`;

// The footer sticks once it reaches the top and fills the screen. While it's stuck, the
// scroll draws the ellipse in over the top; once it's drawn its bumps keep running around it
// and the stickers pop in.
export default function Footer({ className = '' }) {
  const layout = useLayout();
  const wrap = useRef(null);
  const footer = useRef(null);
  const reveal = useRef(null);
  const [drawn, setDrawn] = useState(false);
  const [sceneH, setSceneH] = useState(800);
  const sceneW = SCENES[layout].w;

  // stickers stay inside the footer: its height in design px
  useEffect(() => {
    const el = footer.current;
    const measure = () => setSceneH((el.clientHeight * sceneW) / el.clientWidth);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [sceneW]);

  useGSAP(
    () => {
      const path = reveal.current;
      const len = path.getTotalLength();
      const mm = gsap.matchMedia();

      mm.add(
        { motion: '(prefers-reduced-motion: no-preference)', reduce: '(prefers-reduced-motion: reduce)' },
        ({ conditions }) => {
          if (conditions.reduce) {
            gsap.set(path, { strokeDasharray: 'none', strokeDashoffset: 0 });
            setDrawn(true);
            return;
          }
          // title: same word pop as the home page headings (sec4Process)
          gsap
            .timeline({ scrollTrigger: { trigger: wrap.current, start: 'top 75%', end: 'top 20%', scrub: 0.6 } })
            .from('.footer__title .w', { opacity: 0, yPercent: 70, rotation: () => gsap.utils.random(-12, 12), ease: 'back.out(1.8)', duration: 1, stagger: 0.25 });

          gsap.fromTo(
            path,
            { strokeDasharray: len, strokeDashoffset: len },
            {
              strokeDashoffset: len / 2, // the top half is all that's on screen
              ease: 'none',
              scrollTrigger: {
                trigger: wrap.current,
                start: 'top 50%',
                end: 'bottom bottom',
                scrub: 0.6,
                onLeave: () => setDrawn(true),
              },
            }
          );
        }
      );
    },
    { scope: wrap }
  );

  return (
    <div className={`footerWrap ${className}`} ref={wrap}>
      <footer ref={footer} className={`footer ${drawn ? 'is-drawn' : ''}`}>
        <svg className="footer__art" viewBox="0 -134 1280 734" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
          <defs>
            <mask id="footerDraw" maskUnits="userSpaceOnUse" x="-400" y="-200" width="2100" height="1800">
              <path ref={reveal} d={ELLIPSE} fill="none" stroke="white" strokeWidth="190" strokeLinecap="round" />
            </mask>
          </defs>
          <rect className="footer__dome" x="-184" y="0" width="1648" height="846" rx="423" />
          <path className="footer__stroke" d={ELLIPSE} mask="url(#footerDraw)" />
        </svg>

        <div className="footer__content">
          <div className="footer__row">
            <div className="footer__brand">
              <p className="footer__title text_extraBold font_mainBg text_strokeEm text_shadowEm lineHeight1">
                <span className="w">Designed</span> <span className="w">to</span> <span className="w">be</span>
                <br />
                <span className="w font_pacifico font_pink2 text_medium">remembered</span>
              </p>
              <QuoteButton link="/services" title="FARH KADRY" cta="Contact Me!" />
            </div>

            <nav className="footer__links" aria-label="Footer">
              <div className="footer__col">
                <h2 className="footer__heading">Navigation</h2>
                <ul>
                  {NAV.map((l) => (
                    <li key={l.name}>
                      <Link to={l.link}>{l.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="footer__col">
                <h2 className="footer__heading">Quick Links</h2>
                <ul>
                  {QUICK.map((l) => (
                    <li key={l.name}>
                      <Link to={l.link}>{l.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>
          </div>

          <p className="footer__copy">© {new Date().getFullYear()} Farh Kadry</p>
        </div>

        <div className="footer__stickers" data-scene key={layout}>
          {drawn &&
            STICKERS[layout].map((s, i) => (
              <Sticker
                key={s.id}
                {...s}
                y={s.bottom != null ? sceneH - s.bottom - s.height : s.y}
                layout={layout}
                bounds={{ w: sceneW, h: sceneH }}
                delay={i * 120}
              />
            ))}
        </div>
      </footer>
    </div>
  );
}
