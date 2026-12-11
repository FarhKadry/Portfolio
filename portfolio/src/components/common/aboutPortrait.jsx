import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import bgArt from '../../assets/aboutimgbg.png';
import meArt from '../../assets/aboutimg.png';
import shadowArt from '../../assets/aboutimgshadow.png';
import smiley from '../../assets/sticker-smiley.svg';
import camera from '../../assets/icon11.svg';
import './aboutPortrait.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const TAGS = ['Frontend Developer', 'Brand Designer', 'UI/UX Designer', 'Web Designer'];

export default function AboutPortrait() {
    const root = useRef(null);

    useGSAP(
        () => {
            gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
                const scroll = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true };
                gsap.to('.aboutPortrait__bg', { yPercent: 10, ease: 'none', scrollTrigger: scroll });
                gsap.to('.aboutPortrait__tags', { yPercent: -18, ease: 'none', scrollTrigger: scroll });
            });
        },
        { scope: root }
    );

    const move = (e) => {
        if (e.pointerType !== 'mouse') return;
        const box = root.current.getBoundingClientRect();
        root.current.style.setProperty('--px', ((e.clientX - box.left) / box.width - 0.5) * 2);
        root.current.style.setProperty('--py', ((e.clientY - box.top) / box.height - 0.5) * 2);
    };

    const reset = () => {
        root.current.style.setProperty('--px', 0);
        root.current.style.setProperty('--py', 0);
    };

    return (
        <div ref={root} className="aboutPortrait" onPointerMove={move} onPointerLeave={reset}>
            <div className="aboutPortrait__frame" aria-hidden="true">
                <div className="pink__cont">
                    <div className="aboutPortrait__pink" />
                <img className="aboutPortrait__bg" src={bgArt} alt="" />

                </div>
            </div>

            

            <div className="aboutPortrait__cut">
                <ul className="aboutPortrait__tags" aria-label="Roles">
                {TAGS.map((tag, i) => (
                    <li key={tag} className={`aboutPortrait__tag aboutPortrait__tag--${i + 1}`} style={{ '--i': i }}>
                        <span className="aboutPortrait__tagInner text_bold font_mediumBlack">{tag}</span>
                    </li>
                ))}
            </ul>
                <img className="aboutPortrait__shadow" src={shadowArt} alt="" />
                <img className="aboutPortrait__me" src={meArt} alt="Farh Kadry portrait" />
            </div>

            <div className="aboutPortrait__outline" aria-hidden="true" />

            <img className="aboutPortrait__sticker aboutPortrait__sticker--smiley" src={smiley} alt="" />
            <img className="aboutPortrait__sticker aboutPortrait__sticker--camera" src={camera} alt="" />
        </div>
    );
}
