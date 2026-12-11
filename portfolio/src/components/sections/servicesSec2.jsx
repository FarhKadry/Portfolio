import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Draggable } from 'gsap/Draggable';
import { useGSAP } from '@gsap/react';
import Heading from '../common/heading';
import Subheading from '../common/subheading';
import SkillCard from '../common/skillCard';
import star from '../../assets/sticker-star.svg';
import folderBack from '../../assets/folder back.svg';
import folderFront from '../../assets/folder front.svg';
import iconFilm from '../../assets/skillicon01.svg';
import iconHand from '../../assets/skillicon03.svg';
import iconEye from '../../assets/skillicon04.svg';
import iconPhone from '../../assets/skillicon05.svg';
import iconNotes from '../../assets/skillicon06.svg';
import iconCursor from '../../assets/skillicon07.svg';
import iconCode from '../../assets/skillicon08.svg';
import './servicesSec2.css';

gsap.registerPlugin(ScrollTrigger, Draggable, useGSAP);

const SKILLS = [
  { name: 'Brand Identity Design', color: 'teal', icon: iconEye, x: 426, y: 645, r: -21.85, px: 210, py: 640, pr: -10 },
  { name: 'User Research', color: 'cream', icon: iconNotes, x: 556, y: 404, r: -21.85, px: 20, py: 440, pr: -6 },
  { name: 'Interaction Design', color: 'yellow', icon: iconCursor, x: 783, y: 524, r: -10.07, px: 440, py: 440, pr: -10 },
  { name: 'Game UI/UX Design', color: 'teal', icon: iconPhone, x: 807, y: 205, r: -16.95, px: 440, py: 230, pr: -12 },
  { name: 'XR Interaction Design', color: 'yellow', icon: iconHand, x: 132, y: 551, r: -39.85, px: 20, py: 240, pr: -14 },
  { name: 'Coding & Development', color: 'pink', icon: iconCode, x: 308, y: 355, r: -22.99, px: 230, py: 220, pr: -8 },
  { name: 'Micro-Animation', color: 'pink', icon: iconFilm, x: 979, y: 363, r: -16.65, px: 230, py: 430, pr: -12 },
];

const STROKE_SEGMENTS = [
  'M -153.0 -241.3 L -152.0 -228.0 L -150.9 -214.6 L -149.6 -201.3 L -148.3 -188.0 L -146.9 -174.7 L -145.4 -161.4 L -143.8 -148.1 L -142.1 -134.9',
  'M -124.8 -29.3 L -122.1 -16.2 L -119.4 -3.1 L -116.6 10.0 L -113.6 23.0 L -110.6 36.0 L -107.4 49.0 L -104.2 62.0 L -100.8 75.0',
  'M -70.2 177.5 L -65.9 190.1 L -61.5 202.8 L -57.0 215.4 L -52.4 227.9 L -47.7 240.4 L -42.9 252.9 L -38.0 265.4 L -33.0 277.8',
  'M 10.7 375.4 L 16.6 387.4 L 22.6 399.4 L 28.7 411.3 L 34.9 423.1 L 41.2 434.9 L 47.5 446.7 L 54.0 458.4 L 60.6 470.1',
  'M 116.4 561.3 L 123.7 572.5 L 131.2 583.6 L 138.7 594.7 L 146.3 605.6 L 154.1 616.6 L 161.8 627.5 L 169.7 638.3 L 177.7 649.0',
  'M 244.1 732.9 L 252.7 743.1 L 261.4 753.3 L 270.2 763.4 L 279.0 773.4 L 287.9 783.4 L 296.9 793.3 L 306.0 803.1 L 315.1 812.9',
  'M 390.4 888.9 L 400.1 898.1 L 409.8 907.3 L 419.7 916.4 L 429.5 925.4 L 439.4 934.4 L 449.4 943.3 L 459.4 952.1 L 469.5 960.9',
  'M 552.1 1029.0 L 562.6 1037.2 L 573.2 1045.4 L 583.9 1053.5 L 594.6 1061.5 L 605.3 1069.5 L 616.1 1077.4 L 626.9 1085.3 L 637.7 1093.1',
  'M 726.2 1153.3 L 737.4 1160.6 L 748.7 1167.8 L 760.0 1174.9 L 771.3 1182.0 L 782.7 1189.0 L 794.1 1196.0 L 805.6 1202.9 L 817.1 1209.7',
  'M 910.3 1262.3 L 922.1 1268.6 L 933.9 1274.8 L 945.8 1281.0 L 957.7 1287.1 L 969.6 1293.2 L 981.5 1299.2 L 993.5 1305.1 L 1005.5 1311.0',
  'M 1102.7 1355.7 L 1115.0 1361.0 L 1127.3 1366.3 L 1139.7 1371.4 L 1152.0 1376.5 L 1164.4 1381.5 L 1176.9 1386.5 L 1189.3 1391.3 L 1201.8 1396.1',
];
const DASH_STEP = 214;
const VB_H = 1341;

export default function Sec2Services() {
  const root = useRef(null);

  useGSAP(
    () => {
      const section = root.current;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const dashes = gsap.utils.toArray('.skillsSeg', section).map((el, i) => ({ el, len: el.getTotalLength(), start: i * DASH_STEP }));
      const last = dashes[dashes.length - 1];
      const total = last.start + last.len;
      const tip = { at: reduce ? total : 0 };
      const paint = () =>
        dashes.forEach(({ el, len, start }) => {
          const shown = gsap.utils.clamp(0, len, tip.at - start);
          el.style.strokeDasharray = len;
          el.style.strokeDashoffset = len - shown;
          el.style.visibility = shown > 0 ? 'visible' : 'hidden';
        });
      paint();

      let topZ = 2;
      Draggable.create('.skillsDrag', {
        bounds: section,
        onPress() {
          this.target.style.zIndex = ++topZ;
          gsap.to(this.target.querySelector('.skillCard'), { scale: 1.06, duration: 0.2 });
        },
        onDrag() {
          gsap.to(this.target.querySelector('.skillCard'), { rotation: gsap.utils.clamp(-12, 12, this.deltaX * 1.5), duration: 0.3 });
        },
        onRelease() {
          gsap.to(this.target.querySelector('.skillCard'), { scale: 1, rotation: 0, duration: 0.5, ease: 'back.out(3)' });
        },
      });

      if (reduce) return;

      const svg = section.querySelector('.skillsStroke');
      const MAP = dashes.map(({ el, start }) => [el.getPointAtLength(0).y, start]);
      const lengthAt = (y) => {
        if (y <= MAP[0][0]) return 0;
        for (let i = 1; i < MAP.length; i++) {
          const [y0, l0] = MAP[i - 1];
          const [y1, l1] = MAP[i];
          if (y <= y1) return l0 + ((y - y0) / (y1 - y0)) * (l1 - l0);
        }
        return total;
      };
      const toTip = gsap.quickTo(tip, 'at', { duration: 0.6, ease: 'power3.out', onUpdate: paint });
      const follow = () => {
        const box = svg.getBoundingClientRect();
        toTip(lengthAt(((window.innerHeight * 0.7 - box.top) / box.height) * VB_H));
      };
      ScrollTrigger.create({ trigger: section, start: 'top bottom', end: 'bottom top', onUpdate: follow, onRefresh: follow });

      gsap
        .timeline({ scrollTrigger: { trigger: '.skillsHead', start: 'top 90%', end: 'top 45%', scrub: 0.6 } })
        .from('.skillsHead .subheading', { opacity: 0, scale: 0.5, rotation: -6, transformOrigin: '0% 100%', ease: 'back.out(2)', duration: 1 })
        .from('.skillsHeading .w', { opacity: 0, yPercent: 70, rotation: () => gsap.utils.random(-12, 12), ease: 'back.out(1.8)', duration: 1, stagger: 0.25 }, '-=0.5')
        .from('.skillsStar', { opacity: 0, scale: 0, rotation: -120, ease: 'back.out(3)', duration: 0.8 }, '-=0.3');

      const isPhone = () => window.matchMedia('(max-width: 560px)').matches;
      const mouth = () => (isPhone() ? { x: 360, y: 980 } : { x: 860, y: 850 });
      const tilt = (n) => parseFloat(getComputedStyle(n).getPropertyValue('--r')) || 0;
      const front = section.querySelector('.skillsFront');
      const notes = gsap.utils.toArray('.skillsPos', section);
      const lid = { s: 1.27, k: 15.2 };
      const setLid = () => {
        front.style.setProperty('--s', lid.s);
        front.style.setProperty('--k', `${lid.k}deg`);
      };
      setLid();

      gsap.to(lid, {
        keyframes: [
          { s: 1, k: 0, duration: 0.6 },
          { s: 0.82, k: -7, duration: 0.4 },
        ],
        ease: 'none',
        onUpdate: setLid,
        scrollTrigger: { trigger: section.querySelector('.skillsBack'), start: 'top 70%', end: 'top 10%', scrub: 1.2 },
      });

      const tl = gsap.timeline({
        scrollTrigger: { trigger: section.querySelector('.skillsArea'), start: 'top 90%', end: 'top 5%', scrub: 1.2, invalidateOnRefresh: true },
      });
      notes.forEach((n, i) => {
        tl.fromTo(
          n,
          {
            x: () => mouth().x - n.parentElement.offsetLeft - 95,
            y: () => mouth().y - n.parentElement.offsetTop - 78,
            rotation: -16.2,
            scale: 0.4,
          },
          { x: 0, y: 0, rotation: () => tilt(n), scale: 1, ease: 'power2.out', duration: 1.2 },
          0.35 + i * 0.09
        );
      });
    },
    { scope: root }
  );

  return (
    <section className="sec2Services" ref={root}>
      <div className="skillsHead">
        <Subheading as="p">
          <img className="skillsStar" src={star} alt="" />
          <span className="accent font_pink2">S</span>k<span className="accent font_pink2">ill</span>s
        </Subheading>
        <Heading className="skillsHeading" as="h2">
          <span className="w">More</span> <span className="w">of</span>
          <br />
          <span className="w">everything</span>
          <span className="w">.</span>
        </Heading>
      </div>

      <div className="skillsArea">
        <div className="skillsStage">
          <div className="skillsLayer">
            <svg className="skillsStroke" viewBox="0 0 1280 1341" aria-hidden="true">
              {STROKE_SEGMENTS.map((d, i) => (
                <path key={i} className="skillsSeg" d={d} />
              ))}
            </svg>

            <img className="skillsBack" src={folderBack} alt="" draggable={false} />

            {SKILLS.map((s) => (
              <div
                key={s.name}
                className="skillsDrag"
                style={{ '--x': `${s.x}px`, '--y': `${s.y}px`, '--px': `${s.px}px`, '--py': `${s.py}px`, '--rd': `${s.r}deg`, '--pr': `${s.pr}deg` }}
              >
                <div className="skillsPos">
                  <SkillCard name={s.name} icon={s.icon} color={s.color} />
                </div>
              </div>
            ))}

            <div className="skillsFrontPos">
              <img className="skillsFront" src={folderFront} alt="" draggable={false} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
