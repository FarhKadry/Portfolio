import React, { useRef } from 'react';
import Header from '../components/layout/header';
import Button from '../components/common/button';
import img02 from '../assets/thankuimg02.jpg';
import img03 from '../assets/thankuimg03.jpg';
import img04 from '../assets/thankuimg04.jpg';
import img05 from '../assets/thankuimg05.jpg';
import img06 from '../assets/thankuimg06.jpg';
import img08 from '../assets/thankuimg08.png';
import img09 from '../assets/thankuimg09.png';
import img10 from '../assets/thankuimg10.png';
import img11 from '../assets/thankuimg11.png';
import img12 from '../assets/thankuimg12.png';
import img13 from '../assets/thankuimg13.png';
import img14 from '../assets/thankuimg14.png';
import img15 from '../assets/thankuimg15.png';
import smiley from '../assets/icon09.svg';
import arrow from '../assets/arrow.svg';
import './thanks.css';

const TILES = [
    { img: img03, x: -32, y: 0, w: 172, h: 367, d: 30, clip: true },
    { img: img02, x: 1170, y: 0, w: 312, h: 735, d: 34, clip: true },
    { img: img04, x: 8, y: 383, w: 156, h: 355, d: 26, clip: true },
    { img: img08, x: 153.5, y: 0, w: 283.7, h: 203.6, d: 18, delay: 0 },
    { img: img09, x: 450.1, y: 0, w: 104.2, h: 203.6, d: 12, delay: 90 },
    { img: img10, x: 567.2, y: 0, w: 104.2, h: 203.6, d: 14, delay: 180 },
    { img: img11, x: 684.3, y: 0, w: 104.2, h: 203.6, d: 12, delay: 270 },
    { img: img12, x: 801.4, y: 0, w: 337.3, h: 203.6, d: 20, delay: 360 },
    { img: img13, x: 142.2, y: 217, w: 362, h: 154, d: 24, delay: 450 },
    { img: img15, x: 799, y: 235.2, w: 340, h: 258.9, d: 22, delay: 540 },
    { img: img14, x: 175.2, y: 383.9, w: 324, h: 129, d: 16, delay: 630 },
    { img: img06, x: 187.6, y: 528.6, w: 579.8, h: 206.1, d: 10, delay: 720, clip: true },
    { img: img05, x: 799, y: 519, w: 340, h: 216, d: 14, delay: 810, clip: true },
];

export default function Thanks() {
    const root = useRef(null);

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
        <>
            <Header />
            <main ref={root} className="thankYou" onPointerMove={move} onPointerLeave={reset}>
                <div className="thankYou__stage">
                    {TILES.map((t) => (
                        <div
                            key={t.img}
                            className={`thankYou__tile ${t.clip ? 'thankYou__tile--clip' : ''} ${t.delay === undefined ? '' : 'thankYou__tile--in'}`}
                            style={{
                                '--x': t.x,
                                '--y': t.y,
                                '--w': t.w,
                                '--h': t.h,
                                '--d': `${t.d}px`,
                                '--delay': `${t.delay || 0}ms`,
                            }}
                            aria-hidden="true"
                        >
                            <img src={t.img} alt="" />
                        </div>
                    ))}

                    <div className="thankYou__overlay" aria-hidden="true" />

                    <div className="thankYou__center">
                        <h1 className="thankYou__title springIn">
                            <span className="thankYou__line">
                                <span className="thankYou__script accent font_pink2 text_shadow3">T</span>
                                <span className="thankYou__script accent font_pink2 text_shadow3">h</span>
                                <span className="thankYou__bold text_bold font_thirdBg text_shadow3">ank</span>
                            </span>
                            <span className="thankYou__line">
                                <span className="thankYou__script accent font_pink2 text_shadow3">Y</span>
                                <span className="thankYou__bold text_bold font_thirdBg text_shadow3">ou</span>
                                <span className="thankYou__script accent font_pink2 text_shadow3"> !</span>
                            </span>
                            <img className="thankYou__smiley" src={smiley} alt="" />
                        </h1>
                        <Button
                            container="thankYou__btn springIn"
                            style1="btn1 btn_size1"
                            cta="Return home"
                            link="/home"
                            icon={arrow}
                        />
                    </div>
                </div>
            </main>
        </>
    );
}
