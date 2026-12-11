import { Link } from 'react-router-dom';
import Heading from '../common/heading';
import Subheading from '../common/subheading';
import Button from '../common/button';
import ArrowButton from '../common/arrowButton';
import arrow from '../../assets/arrow.svg';
import star from '../../assets/sticker-star.svg';
import fanous from '../../assets/phonescreen01.jpg';
import bubblefly from '../../assets/phonescreen02.jpg';
import inkd from '../../assets/phonescreen03.jpg';
import './sec3Landing.css';

// ---------- Phone ----------
// Frame paths from phonebg.svg, split in two layers so the screen sits between them:
// the body + outline go under the screen, the inner rim + notch go on top of it.
const VIEWBOX = '0 0 291.05 573';

function FrameUnder() {
  return (
    <svg className="phone__frame" viewBox={VIEWBOX} preserveAspectRatio="none" aria-hidden="true">
      <path d="M246.007 1.72559H45.0821C22.4945 1.72559 4.18359 19.8941 4.18359 42.3061V530.694C4.18359 553.106 22.4945 571.274 45.0821 571.274H246.007C268.595 571.274 286.906 553.106 286.906 530.694V42.3061C286.906 19.8941 268.595 1.72559 246.007 1.72559Z" fill="#F3F5D7" />
      <path d="M1.73613 117.731H3.46V138.898H1.73613C0.777735 138.898 0 138.126 0 137.175V119.457C0 118.506 0.777735 117.734 1.73613 117.734V117.731Z" fill="black" />
      <path d="M1.73613 160.062H3.46V201.28H1.73613C0.777735 201.28 0 200.508 0 199.557V161.787C0 160.836 0.777735 160.065 1.73613 160.065V160.062Z" fill="black" />
      <path d="M287.211 173.198H289.657C290.423 173.198 291.048 173.815 291.048 174.578V237.51C291.048 238.269 290.426 238.889 289.657 238.889H287.211V173.202V173.198Z" fill="black" />
      <path d="M244.343 4.10453C266.664 4.10453 284.76 22.06 284.76 44.208V528.792C284.76 550.94 266.664 568.896 244.343 568.896H46.7428C24.4212 568.896 6.32504 550.94 6.32504 528.792V44.208C6.32504 22.06 24.4212 4.10453 46.7428 4.10453H244.34M244.343 0H46.7428C34.841 0 23.6526 4.59975 15.2384 12.9486C6.82414 21.2974 2.19141 32.3988 2.19141 44.208V528.792C2.19141 540.601 6.8272 551.703 15.2414 560.052C23.6557 568.4 34.844 573 46.7458 573H244.343C256.245 573 267.433 568.4 275.847 560.052C284.261 551.703 288.897 540.601 288.897 528.792V44.208C288.897 32.3988 284.261 21.2974 275.847 12.9486C267.433 4.59975 256.241 0 244.343 0Z" fill="black" />
    </svg>
  );
}

function FrameOver() {
  return (
    <svg className="phone__frame phone__frame--over" viewBox={VIEWBOX} preserveAspectRatio="none" aria-hidden="true">
      <path d="M245.244 566.577H45.8434C25.3406 566.577 8.66211 550.026 8.66211 529.685V43.3148C8.66211 22.9714 25.3406 6.42261 45.8434 6.42261H245.244C265.747 6.42261 282.425 22.9744 282.425 43.3148V529.685C282.425 550.029 265.747 566.577 245.244 566.577ZM45.8434 8.47335C26.4827 8.47335 10.7289 24.1046 10.7289 43.3148V529.685C10.7289 548.898 26.4827 564.527 45.8434 564.527H245.244C264.604 564.527 280.358 548.895 280.358 529.685V43.3148C280.358 24.1046 264.604 8.47335 245.244 8.47335H45.8434Z" fill="black" />
      <path d="M245.468 562.123H45.6232C27.72 562.123 13.1543 547.671 13.1543 529.907V43.0929C13.1543 25.3289 27.72 10.8765 45.6232 10.8765H245.468C263.371 10.8765 277.937 25.3289 277.937 43.0929V529.904C277.937 547.668 263.371 562.12 245.468 562.12V562.123ZM45.6232 12.9272C28.859 12.9272 15.2211 26.4591 15.2211 43.0929V529.904C15.2211 546.538 28.859 560.07 45.6232 560.07H245.468C262.232 560.07 275.87 546.538 275.87 529.904V43.0929C275.87 26.4591 262.232 12.9272 245.468 12.9272H45.6232Z" fill="black" />
      <path d="M172.155 43.7219H118.932C112.282 43.7219 106.871 38.3535 106.871 31.7546C106.871 25.1558 112.282 19.7874 118.932 19.7874H172.155C178.806 19.7874 184.216 25.1558 184.216 31.7546C184.216 38.3535 178.806 43.7219 172.155 43.7219ZM118.932 21.8411C113.424 21.8411 108.941 26.289 108.941 31.7546C108.941 37.2202 113.424 41.6681 118.932 41.6681H172.155C177.663 41.6681 182.146 37.2202 182.146 31.7546C182.146 26.289 177.663 21.8411 172.155 21.8411H118.932Z" fill="black" />
      <path d="M170.067 36.6917C172.871 36.6917 175.144 34.4364 175.144 31.6544C175.144 28.8724 172.871 26.6172 170.067 26.6172C167.263 26.6172 164.99 28.8724 164.99 31.6544C164.99 34.4364 167.263 36.6917 170.067 36.6917Z" fill="black" />
    </svg>
  );
}

// One phone: the screenshot on the screen, and on hover a curved cream panel rises
// from the bottom, then the arrow, title and tags fade in.
function Phone({ screen, alt, title, tags, link, featured = false, className = '' }) {
  return (
    <Link to={link} className={`phone arrowBtn_trigger ${featured ? 'phone--featured' : ''} ${className}`}>
      <FrameUnder />

      <div className="phone__screen">
        <img className="phone__shot" src={screen} alt={alt} draggable="false" />
        <span className="phone__panel" aria-hidden="true" />

        <span className="phone__info">
          <ArrowButton className="phone__go" aria-hidden="true" />
          <span className="phone__title font_bricolage text_semiBold font_mediumBlack">{title}</span>
          <span className="phone__tags font_bricolage text_light font_mediumBlack">{tags}</span>
        </span>
      </div>

      <FrameOver />
    </Link>
  );
}

// ---------- Section ----------
// left → right like Figma; the middle one is the bigger featured phone
const PHONES = [
  {
    screen: fanous,
    alt: 'Fanous Farida game start screen',
    title: 'Fanous Farida',
    tags: 'Game . UI/UX . Illustration . React',
    link: '/projects',
  },
  {
    screen: inkd,
    alt: "INK'D app onboarding screen",
    title: "INK'D",
    tags: 'Mobile App . UX/UI . E-commerce',
    link: '/projects',
    featured: true,
  },
  {
    screen: bubblefly,
    alt: 'Bubblefly game start screen',
    title: 'Bubblefly',
    tags: 'Game . GUI . Character Design . Interaction Design',
    link: '/projects',
  },
];

export default function Sec3Landing() {
  return (
    <section className="sec3">
      <div className="sec3__titles">
        <Subheading as="p" className="appearPop">
          <span className="accent font_pink2">J</span>ust Say The <span className="accent font_pink2">W</span>ord
        </Subheading>
        <Heading className="sec3__heading appearRise shift1">
          What can I provide you <span className="accent font_pink2">with?</span>
          <img className="sec3__star appearPop shift3" src={star} alt="" />
        </Heading>
      </div>

      <div className="sec3__phones">
        <div className="sec3__track">
          {[...PHONES, ...PHONES].map((phone, i) => {
            const copy = i >= PHONES.length;
            return (
              <div
                key={i}
                className={`sec3__phone appearRise ${phone.featured ? 'sec3__phone--featured' : 'shift1'}`}
                aria-hidden={copy || undefined}
                inert={copy || undefined}
              >
                <Phone {...phone} />
              </div>
            );
          })}
        </div>
      </div>

      <div className="sec3__buttons appearPop">
        <Button cta="Go to Projects" link="/projects" icon={arrow} />
        <Button style1="btn1 btn_size1 btn_pink" cta="View Services" link="/services" icon={arrow} />
      </div>
    </section>
  );
}