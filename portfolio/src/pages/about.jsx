import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import { useGSAP } from '@gsap/react';
import { supabase } from '../utils/supabase';
import Header from '../components/layout/header';
import Footer from '../components/layout/footer';
import Sidebar from '../components/layout/Sidebar';
import Heading from '../components/common/heading';
import Button from '../components/common/button';
import TestimonialFace from '../components/common/testimonialFace';
import AboutPortrait from '../components/common/aboutPortrait';
import {
  Note1Paper, Note1Shadow, Note1Pin, SmileySticker,
  Note3Under, Note3Fold, PencilSticker, Paperclip,
  Badge, SeeAlsoCoin, Star,
} from '../components/common/achievementArt';
import achievement1 from '../assets/achievement1.png';
import achievement2 from '../assets/achievement2.png';
import achievement3 from '../assets/achievement3.png';
import arrow from '../assets/arrow.svg';
import './../styles/general.css';
import './../styles/animations.css';
import './about.css';

gsap.registerPlugin(ScrollTrigger, useGSAP, CustomEase);

// STROKE VARIABLES
const STROKE_AT = 'matrix(0.977214 0.212254 -0.212254 0.977214 351.85 18.927)';
const HERO_STROKE = 'M 24.404 0 C 410.4775 276.1205 916.4402 879.2954 1079.4388 326.1067';
const MID_STROKE = 'M 0 2118.5068 C 287.625 2500.5396 643.4822 2553.3461 851.562 2387.5244 C 1225.7889 2089.2979 1497.5788 2162.7838 1638.2985 2245.2954';
const MID_FILL = 'M 52 5.689 C 77.6 18.489 392.5 194.189 581 194.189 C 769.5 194.189 1044.5 32.689 1209.5 45.689 C 1374.5 58.689 1461.5 111.689 1461.5 111.689 L 1461.5 460 L 0 460 L 0 5.689 C 0 5.689 26.4 -7.111 52 5.689 Z';

const ACHIEVEMENTS = [
  { title: 'Massar Award', sub: 'Egypt Post', count: 3 },
  { title: 'Top Achiever', sub: 'EUI (UXD Program)', count: 3 },
  { title: 'Top Trainee', sub: 'National Telecommunications Institute (NTI), UI/UX Program' },
];

const SEE_ALSO = [
  { title: '3rd Rank Nationwide', sub: 'Thanawyya Amma (Egypt)' },
  { title: 'Exhibition Participation', sub: 'Faculty of DA&D, EUI' },
  { title: 'Plaque of Honour', sub: 'Govt. of Alexandria' },
];

// "Graphic Design / Marketing intern · Valu Egypt" → title + subtitle
const splitDetails = (details = '') => {
  const [title, ...rest] = details.split(/\s+[·.]\s+/);
  return { title, sub: rest.join(' · ') };
};

// UNIT FOR STICKY NOTES
const at = (x, y, w, h) => ({
  left: `calc(${x} * var(--u))`,
  top: `calc(${y} * var(--u))`,
  width: `calc(${w} * var(--u))`,
  ...(h != null && { height: `calc(${h} * var(--u))` }),
});

function BumpyStroke({ id, d, revealRef }) {
  return (
    <>
      <defs>
        <mask
          id={id}
          maskUnits="userSpaceOnUse"
          x="-600"
          y="-600"
          width="2800"
          height="3600"
        >
          <path
            ref={revealRef}
            d={d}
            fill="none"
            stroke="white"
            strokeWidth="190"
            strokeLinecap="round"
          />
        </mask>
      </defs>
      <g transform={STROKE_AT}>
        <path className="aboutStroke" d={d} mask={`url(#${id})`} />
      </g>
    </>
  );
}

const LABEL = at(17, 345, 266, 94);

function NoteBack() {
  return (
    <>
      <div className="note__back" style={at(13, 77.5, 267, 269)} />
      <Note1Shadow className="note__part" style={at(103.2, 243, 177)} />
      <Note1Paper className="note__part note__paper" style={at(3.4, 65.4, 298)} />
    </>
  );
}

function Label({ title, sub, count, color, style }) {
  return (
    <div className="note__label" style={style}>
      <div className="note__labelBody">
        <p className="note__labelTitle">{title}</p>
        <p className="note__labelSub">{sub}</p>
      </div>
      {count && (
        <span className={`note__badge note__badge--${color}`} aria-label={`${count} times`}>
          <Badge />
        </span>
      )}
    </div>
  );
}

const About = () => {
  const page = useRef(null);
  const heroStroke = useRef(null);
  const midStroke = useRef(null);
  const curiousHead = useRef(null);
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    let alive = true;
    supabase
      .from('workExperience')
      .select('jobID, details, companyLogo, link')
      .order('jobID')
      .then(({ data, error }) => {
        if (error) return console.error('workExperience:', error.message);
        if (alive) setJobs(data);
      });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (jobs.length) ScrollTrigger.refresh();
  }, [jobs]);

  useGSAP(
    () => {
      const draw = (path) => {
        const len = path.getTotalLength();
        return { from: { strokeDasharray: len, strokeDashoffset: len }, len };
      };

      const mm = gsap.matchMedia();
      mm.add(
        {
          motion: '(prefers-reduced-motion: no-preference)',
          reduce: '(prefers-reduced-motion: reduce)',
        },
        ({ conditions }) => {
          if (conditions.reduce) return;

          // Draw the hero stroke into the page on open with a Bézier ease.
          const hero = heroStroke.current;
          const heroLength = hero.getTotalLength();

          gsap.fromTo(
            hero,
            {
              strokeDasharray: `${heroLength} ${heroLength}`,
              strokeDashoffset: heroLength,
            },
            {
              strokeDashoffset: 0,
              duration: 2.2,
              delay: 0.15,
              ease: CustomEase.create(
                'heroStrokeEase',
                'M0,0 C0.22,1 0.36,1 1,1'
              ),
            }
          );

          // Middle stroke: drawn by the scroll.
          const m = draw(midStroke.current);
          gsap.fromTo(midStroke.current, m.from, {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: '.aboutCurious',
              start: 'top 95%',
              end: 'top 25%',
              scrub: 0.6,
            },
          });

          // Section title animations.
          gsap.utils.toArray('.aboutPop').forEach((title) => {
            gsap
              .timeline({
                scrollTrigger: {
                  trigger: title,
                  start: 'top 90%',
                  end: 'top 50%',
                  scrub: 0.6,
                },
              })
              .from(title.querySelectorAll('.w'), {
                opacity: 0,
                yPercent: 70,
                rotation: () => gsap.utils.random(-12, 12),
                ease: 'back.out(1.8)',
                duration: 1,
                stagger: 0.25,
              });
          });
        }
      );
    },
    { scope: page }
  );

  return (
    <>
      <Header />
      <main className="page about" ref={page}>
        <Sidebar />

        {/* ---------- HERO ---------- */}
        <section className="aboutHero">
          <svg className="aboutHero__art" viewBox="0 0 1280 800" aria-hidden="true">
            <BumpyStroke id="aboutHeroDraw" d={HERO_STROKE} revealRef={heroStroke} />
          </svg>

          <div className="aboutHero__text">
            <p className="subheading aboutHero__kicker springIn">
              <Star className="aboutHero__kickerStar" />
              <span className="font_mainBg">A</span>
              <span className="accent font_pink2">b</span>
              <span className="font_mainBg">out </span>
              <span className="font_thirdBg text_extraBold">M</span>
              <span className="accent font_pink2">e</span>
            </p>

            <Heading as="h1" className="aboutHero__title">
              {'A passion for standing out.'.split(' ').map((word, i) => (
                <span key={word} className="riseWord" style={{ '--i': i, '--delay': '150ms' }}>
                  {word}&nbsp;
                </span>
              ))}
            </Heading>

            <p className="aboutHero__bio fadeIn">
              I’m <span className="accent font_pink2">Farh</span>, a designer based in Alexandria, Egypt, hybrid between
              Giza/New Cairo. Since childhood, I’ve loved digital design. Currently a Senior{' '}
              <strong>Digital Arts &amp; Design student</strong> studying{' '}
              <strong>User Experience Design</strong>, I’ve grown passionate about creating designs that are
              culturally relevant, and stand out from the rest of the scene, while still suiting the user's needs.
            </p>

            <div className="aboutHero__actions springIn" style={{ '--delay': '600ms' }}>
              <Button style1="btn1 aboutBtn" cta="Send me a message!" link="/contact" icon={arrow} />
              <Link className="aboutHero__resume" to="/cv">
                Download Resume
              </Link>
            </div>
          </div>

          <div className="aboutHero__portrait">
            <AboutPortrait />
          </div>
        </section>

        {/* ---------- EXPERIENCE ---------- */}
        <section className="aboutExp" aria-labelledby="about-exp">
          <h2 id="about-exp" className="srOnly">Experience</h2>
          <div className="aboutExp__band" aria-hidden="true">
            <div className="aboutExp__marquee">
              {Array.from({ length: 20 }, (_, i) => (
                <span key={i}>EXPERIENCE</span>
              ))}
            </div>
          </div>
          <ul className="aboutExp__cards">
            {jobs.map((job, i) => {
              const { title, sub } = splitDetails(job.details);
              const Tag = job.link ? 'a' : 'div';
              return (
                <li key={job.jobID} className={`appearPop ${i ? `shift${Math.min(i, 3)}` : ''}`}>
                  <Tag
                    className="aboutCard"
                    {...(job.link && { href: job.link, target: '_blank', rel: 'noopener noreferrer' })}
                  >
                    <span className="aboutCard__body">
                      <span className="aboutCard__title">{title}</span>
                      {sub && <span className="aboutCard__sub">{sub}</span>}
                    </span>
                    {job.companyLogo && (
                      <span className="aboutCard__badge">
                        <img src={job.companyLogo} alt="" />
                      </span>
                    )}
                  </Tag>
                </li>
              );
            })}
          </ul>
        </section>

        {/* ---------- ACHIEVEMENTS ---------- */}
        <section className="aboutAch" aria-labelledby="about-ach">
          <Heading as="h2" className="aboutAch__title aboutPop">
            <span id="about-ach">
              <span className="w">A</span>
              <span className="w accent font_pink2">ch</span>
              <span className="w">ieve</span>
              <span className="w accent font_pink2">ment</span>
              <span className="w">s</span>
            </span>
            <Star className="aboutAch__star" />
          </Heading>

          {/* BOARD */}
          <div className="board">
            <div className="board__inner">
              <div className="board__frame" aria-hidden="true" />

              <div className="board__notes">
                <figure className="note note--1 appearRise" style={at(70, 80, 300, 445)}>
                  <div className="note__paperGroup">
                    <NoteBack />
                    <img className="note__part note__img" src={achievement1} alt="Massar Award trophy from Egypt Post" style={at(63, 122, 185)} />
                    <SmileySticker className="note__part note__sticker" style={at(17, 91, 61)} />
                  </div>
                  <Note1Pin className="note__part note__pinSvg" style={at(105.5, 1, 89)} />
                  <figcaption>
                    <Label {...ACHIEVEMENTS[0]} color="pink" style={LABEL} />
                  </figcaption>
                </figure>

                <figure className="note note--2 appearRise shift1" style={at(409, 80, 300, 445)}>
                  <div className="note__paperGroup">
                    <NoteBack />
                    <img className="note__part note__img" src={achievement2} alt="Top Achiever medal from EUI" style={at(58, 84, 188)} />
                  </div>
                  <Note1Pin className="note__part note__pinSvg" style={at(105.5, 1, 89)} />
                  <figcaption>
                    <Label {...ACHIEVEMENTS[1]} color="teal" style={LABEL} />
                  </figcaption>
                </figure>

                <figure className="note note--3 appearRise shift2" style={at(748, 80, 300, 445)}>
                  <div className="note__paperGroup">
                    <NoteBack />
                    <Note3Under className="note__part" style={at(39.4, 146.4, 240)} />
                    <img className="note__part note__img" src={achievement3} alt="NTI and ITIDA certificate" style={at(24.4, 102.4, 267)} />
                    <Note3Fold className="note__part" style={at(24.4, 185.4, 246)} />
                    <PencilSticker className="note__part note__sticker" style={at(256.4, 84.4, 50)} />
                    <Paperclip className="note__part note__clip" style={at(25.9, 40.9, 26)} />
                  </div>
                  <Note1Pin className="note__part note__pinSvg" style={at(105.5, 1, 89)} />
                  <figcaption>
                    <Label {...ACHIEVEMENTS[2]} style={LABEL} />
                  </figcaption>
                </figure>
              </div>

              <div className="board__seeAlso appearRise shift3">
                <p className="board__seeAlsoTitle">
                  <SeeAlsoCoin className="board__coin" />
                  See also:
                </p>
                <ul>
                  {SEE_ALSO.map((item) => (
                    <li key={item.title}>
                      <span className="board__seeTitle">{item.title}</span>
                      <span className="board__seeSub">{item.sub}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- STILL CURIOUS ---------- */}
        <section className="aboutCurious" aria-labelledby="about-curious">
          <svg className="aboutCurious__art" viewBox="0 2040 1280 1400" aria-hidden="true">
            <path className="aboutCurious__fill" d={MID_FILL} transform="translate(-29 2378.311)" />
            <BumpyStroke id="aboutMidDraw" d={MID_STROKE} revealRef={midStroke} />
          </svg>

          <div className="aboutCurious__head aboutPop" ref={curiousHead}>
            <p className="subheading aboutCurious__kicker">
              <Star className="aboutCurious__star" />
              <span className="w accent font_teal1">Q</span>
              <span className="w font_mainBg">ues</span>
              <span className="w accent font_teal1">ti</span>
              <span className="w font_mainBg">ons</span>
            </p>

            <Heading as="h2" className="aboutCurious__title">
              <span id="about-curious">
                <span className="w">Still</span> <span className="w">Curious?</span>
              </span>
            </Heading>
          </div>

          <div className="aboutCurious__actions appearPop">
            <Button style1="btn1 aboutBtn aboutBtn--light" cta="Learn more about me!" link="/faq" icon={arrow} />
            <Button style1="btn1 btn_pink aboutBtn" cta="Send me a message" link="/contact" icon={arrow} />
          </div>

          <div className="aboutCurious__dome">
            <TestimonialFace className="aboutFace" hoverRef={curiousHead} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default About;