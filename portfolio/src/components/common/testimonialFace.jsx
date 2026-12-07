import { useId, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import './testimonialFace.css';

// Face parts exported from Figma, inlined (CRA's svg loader can't read the .svg files once saved)
const BrowLeft = () => (
  <svg className="face__brow face__brow--left" width="49" height="23" viewBox="0 0 49 23" fill="none">
    <path d="M29.7991 0.138494C34.8282 -0.472792 42.1306 0.909499 45.5039 4.88334C46.8669 6.48898 47.4156 8.0982 48.2161 10.0343C47.0459 12.8395 45.5412 14.7964 42.4906 15.6002C34.1004 17.8103 25.1455 18.5891 16.6514 20.4641C11.972 21.4637 9.19345 22.1451 4.3621 22.1094C3.42604 21.55 1.97864 20.7615 1.16493 20.0947C-1.81682 17.6522 1.66114 12.2055 3.41831 10.2479C9.68482 3.26764 20.9376 0.792307 29.7991 0.138494Z" fill="#191919" />
  </svg>
);

const BrowRight = () => (
  <svg className="face__brow face__brow--right" width="49" height="21" viewBox="0 0 49 21" fill="none">
    <path d="M17.8621 0.0414322C12.8076 -0.30058 5.58936 1.46947 2.43294 5.61769C1.15754 7.29379 0.695506 8.92999 -0.000520845 10.9061C1.31769 13.6448 2.9247 15.5186 6.01392 16.1584C14.51 17.9176 23.4938 18.2173 32.0759 19.6364C36.8019 20.3848 39.6129 20.9169 44.4354 20.6234C45.3403 20.0149 46.7436 19.1503 47.5205 18.441C50.3677 15.8428 46.604 10.5895 44.7448 8.72849C38.1147 2.09261 26.7459 0.221369 17.8621 0.0414322Z" fill="#191919" />
  </svg>
);

const EyeLeft = () => (
  <svg className="face__eye face__eye--left" width="77" height="55" viewBox="0 0 77 55" fill="none">
    <path d="M8.62988 15.3594C21.6662 0.877126 43.88 -4.84634 61.3828 4.69336C71.0924 9.98591 78.2542 22.4298 75.3623 33.6592C69.1037 57.4019 41.6949 56.1006 22.6543 52.5557C18.1134 51.6798 12.5695 49.3472 9.06445 46.4258C5.4802 44.9219 -0.508537 46.3122 0.376953 41.374C0.465936 40.877 0.206337 40.5584 0 40.0859C0.150735 38.8196 -0.0646092 38.2327 0.0732422 37.333C-0.0642894 38.2322 0.150677 38.8191 0 40.085C0.206342 40.5574 0.465967 40.876 0.376953 41.373C-0.508539 46.3113 5.48021 44.9209 9.06445 46.4248C3.43547 41.056 1.1705 38.2412 1.56152 30.2812C3.10195 23.6446 4.02087 20.4794 8.62988 15.3594Z" fill="#191919" />
    <path d="M32.3972 7.96851L32.593 8.01103L32.6912 8.3032C24.7135 15.6451 21.9549 24.9228 24.3999 35.7883C26.236 43.9483 31.3101 48.9367 38.2422 53.1705C34.5939 52.3878 27.4747 51.7792 23.4712 51.2104C1.03982 44.9024 2.61378 25.6718 19.2356 13.8869C23.7131 10.7123 27.2918 9.65985 32.3972 7.96851Z" fill="#F3F5D7" />
    <path d="M58.6882 17.3305C59.3004 15.1676 62.3661 15.1676 62.9783 17.3305L63.3288 18.5686C63.6575 19.7296 64.8502 20.4184 66.0201 20.1228L67.283 19.8036C69.4551 19.2547 70.989 21.8932 69.4372 23.5092L68.4877 24.498C67.6592 25.3608 67.6592 26.7236 68.4877 27.5863L69.4372 28.5751C70.989 30.1911 69.4551 32.8296 67.283 32.2807L66.0201 31.9615C64.8502 31.6659 63.6575 32.3547 63.3288 33.5157L62.9784 34.7538C62.3661 36.9167 59.3004 36.9167 58.6882 34.7538L58.3377 33.5157C58.0091 32.3547 56.8163 31.6659 55.6464 31.9615L54.3835 32.2807C52.2115 32.8296 50.6776 30.1911 52.2293 28.5751L53.1789 27.5863C54.0073 26.7236 54.0073 25.3608 53.1789 24.498L52.2293 23.5092C50.6776 21.8932 52.2115 19.2547 54.3835 19.8036L55.6464 20.1228C56.8163 20.4184 58.0091 19.7296 58.3377 18.5686L58.6882 17.3305Z" fill="#F3F5D7" />
  </svg>
);

const EyeRight = () => {
  const mask = `eyeMask${useId().replace(/[^\w-]/g, '')}`;
  return (
    <svg className="face__eye face__eye--right" width="77" height="55" viewBox="0 0 77 55" fill="none">
      <mask id={mask} style={{ maskType: 'alpha' }} maskUnits="userSpaceOnUse" x="0" y="0" width="77" height="55">
        <path d="M74.4492 30.2814C72.9087 23.6446 71.9901 20.4791 67.3809 15.359C54.3446 0.87672 32.1309 -4.84625 14.628 4.69344C4.91832 9.98595 -2.24369 22.4295 0.648224 33.6589C6.90669 57.402 34.3156 56.1002 53.3564 52.5552C57.8973 51.6793 63.4409 49.3472 66.9459 46.4258C70.5301 44.9218 76.5187 46.3128 75.6332 41.3745C75.544 40.8772 75.8042 40.5583 76.0106 40.0857C75.8103 38.4031 76.2569 37.9204 75.6616 36.3089C74.9618 34.4147 75.6471 32.9713 74.9738 30.2584L74.4492 30.2814Z" fill="#13100D" />
      </mask>
      <g mask={`url(#${mask})`}>
        <path d="M51.493 50.4966C58.2239 48.8426 59.7969 47.109 64.7171 42.5635C65.7237 45.4319 67.3392 43.7588 69.8972 44.1734C64.7113 49.8652 59.7344 51.8454 52.5537 54.0312C53.2515 52.8183 53.1485 53.3387 53.066 52.0529C52.4838 51.1806 52.357 51.0942 51.493 50.4966Z" fill="#3B2D26" />
        <path d="M67.3821 15.359C54.3458 0.876707 32.1313 -4.84625 14.6285 4.69345C4.91918 9.98608 -2.24269 22.4291 0.648973 33.6583C6.9074 57.4012 34.3162 56.0993 53.3569 52.5544C57.7558 51.7059 63.096 49.491 66.612 46.6975L66.9472 46.4255C72.5763 41.0565 74.8415 38.2415 74.4502 30.2809C72.9098 23.6443 71.991 20.4789 67.3821 15.359Z" fill="#FFD4B6" />
        <path d="M67.3827 15.3584C54.3464 0.876149 32.1326 -4.84731 14.6297 4.69238C4.92011 9.98494 -2.24165 22.4288 0.650253 33.6582C6.90884 57.4009 34.3176 56.0997 53.3583 52.5547C57.8992 51.6788 63.4431 49.3462 66.9481 46.4248C70.5324 44.9209 76.5211 46.3113 75.6356 41.373C75.5466 40.876 75.8062 40.5574 76.0126 40.085C75.8618 38.8187 76.0772 38.2318 75.9393 37.332C76.0768 38.2312 75.8619 38.8182 76.0126 40.084C75.8062 40.5564 75.5466 40.875 75.6356 41.3721C76.5211 46.3103 70.5324 44.9199 66.9481 46.4238C72.5771 41.055 74.8421 38.2402 74.451 30.2803C72.9106 23.6436 71.9917 20.4784 67.3827 15.3584Z" fill="#191919" />
        <path d="M43.6076 7.96973L43.4118 8.01225L43.3136 8.30442C51.2912 15.6463 54.0498 24.9241 51.6048 35.7896C49.7688 43.9496 44.6946 48.9379 37.7626 53.1717C41.4109 52.3891 48.53 51.7804 52.5335 51.2116C74.9649 44.9037 73.391 25.673 56.7691 13.8881C52.2917 10.7135 48.7129 9.66107 43.6076 7.96973Z" fill="#F3F5D7" />
        <path d="M33.4787 20.61C32.8664 18.4472 29.8008 18.4472 29.1885 20.61L28.838 21.8481C28.5094 23.0091 27.3166 23.698 26.1467 23.4023L24.8839 23.0832C22.7118 22.5343 21.1779 25.1728 22.7296 26.7887L23.6792 27.7776C24.5076 28.6403 24.5076 30.0031 23.6792 30.8658L22.7296 31.8547C21.1779 33.4706 22.7118 36.1091 24.8839 35.5602L26.1467 35.2411C27.3166 34.9454 28.5094 35.6343 28.838 36.7953L29.1885 38.0334C29.8008 40.1962 32.8664 40.1962 33.4787 38.0334L33.8291 36.7953C34.1578 35.6343 35.3506 34.9454 36.5204 35.2411L37.7833 35.5602C39.9554 36.1091 41.4893 33.4706 39.9375 31.8547L38.988 30.8658C38.1595 30.0031 38.1595 28.6403 38.988 27.7776L39.9375 26.7887C41.4893 25.1728 39.9554 22.5343 37.7833 23.0832L36.5204 23.4023C35.3506 23.698 34.1578 23.0091 33.8291 21.8481L33.4787 20.61Z" fill="#F3F5D7" />
      </g>
    </svg>
  );
};

const Nose = () => (
  <svg className="face__nose" width="31" height="53" viewBox="0 0 31 53" fill="none">
    <path d="M14.4616 0.881534C16.1457 5.99135 17.644 11.1681 19.3407 16.2379C22.4576 25.55 27.9873 38.4348 29.4393 47.837C22.792 52.3949 13.368 51.8251 6.19976 52.5234C5.14331 51.8692 4.12781 51.4076 3.61252 50.2928C3.39374 49.1205 3.54496 48.6992 3.78521 47.5382C4.42653 42.6265 5.3169 34.8261 6.53268 30.0639C7.04182 25.9557 9.30637 3.45568 11.1298 1.9363C11.9711 1.23578 13.4136 1.12924 14.4616 0.881534Z" fill="#191919" />
    <path d="M13.2764 10.5192C15.015 12.5288 18.3721 28.299 19.8743 31.9301C20.5547 33.5752 24.4299 44.7373 24.1791 46.203C23.3094 47.0954 23.6247 46.8371 22.1501 46.937C17.6381 47.1752 12.9551 47.2653 8.42711 47.4077C9.59895 36.2145 11.3996 25.0731 12.661 13.8862C12.7856 12.7796 13.0315 11.6044 13.2764 10.5192Z" fill="#F3F5D7" />
  </svg>
);

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Figma timeline (3s): brows lift then drop, eyes widen then squint, then it holds.
// Moves are in Figma px of the 191.78px-wide face, scaled to the face's real width.
const FIGMA_W = 191.78;
const RAISE = 0.2192; // 0 → 21.92%: brows up, eyes open wide
const DROP = 0.3041; // 21.92% → 52.33%: brows down, eyes squint
const HOLD = 0.4767; // rest of the timeline

// Scroll sets how far through the expression the face is. Hovering (the face, or hoverRef if
// given) replays it on the spot: brows jump up and the eyes widen, then they squint. Leaving
// hands it back to the scroll position.
export default function TestimonialFace({ className = '', hoverRef }) {
  const root = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        { motion: '(prefers-reduced-motion: no-preference)', hover: '(hover: hover)' },
        ({ conditions }) => {
          if (!conditions.motion) return;

          const face = root.current;
          const px = (v) => () => (face.offsetWidth / FIGMA_W) * v;
          const brows = face.querySelectorAll('.face__brow');
          const eyes = face.querySelectorAll('.face__eye');

          const tl = gsap
            .timeline({ paused: true, defaults: { ease: 'none' } })
            .fromTo(brows, { y: 0 }, { y: px(-6.116), duration: RAISE })
            .to(brows, { y: px(8.509), duration: DROP })
            .fromTo(eyes, { scaleY: 0.99 }, { scaleY: 1.1, ease: 'sine.inOut', duration: RAISE }, 0)
            .to(eyes, { scaleY: 0.93, ease: 'sine.inOut', duration: DROP }, RAISE)
            .to({}, { duration: HOLD });

          let scrollP = 0;
          let hovering = false;
          let hoverTl;
          const settle = () => gsap.to(tl, { progress: scrollP, duration: 0.6, ease: 'power3.out', overwrite: true });

          ScrollTrigger.create({
            trigger: face,
            start: 'top 85%',
            end: 'top 20%',
            onUpdate: (self) => {
              scrollP = self.progress;
              if (!hovering) settle();
            },
            onRefresh: (self) => {
              scrollP = self.progress;
              tl.invalidate();
              if (!hovering) tl.progress(scrollP);
            },
          });

          if (!conditions.hover) return;

          const target = hoverRef?.current || face;
          const enter = () => {
            hovering = true;
            gsap.killTweensOf(tl);
            hoverTl?.kill();
            hoverTl = gsap
              .timeline()
              .to(tl, { progress: RAISE, duration: 0.35, ease: 'power2.out' })
              .to(tl, { progress: RAISE + DROP, duration: 0.55, ease: 'sine.inOut' });
          };
          const leave = () => {
            hovering = false;
            hoverTl?.kill();
            settle();
          };

          target.addEventListener('mouseenter', enter);
          target.addEventListener('mouseleave', leave);
          return () => {
            target.removeEventListener('mouseenter', enter);
            target.removeEventListener('mouseleave', leave);
          };
        }
      );
    },
    { scope: root }
  );

  return (
    <div ref={root} className={`face ${className}`} aria-hidden="true">
      <BrowLeft />
      <BrowRight />
      <EyeLeft />
      <EyeRight />
      <Nose />
    </div>
  );
}
