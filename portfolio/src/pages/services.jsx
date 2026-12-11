import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { supabase } from '../utils/supabase';
import Header from '../components/layout/header';
import Footer from '../components/layout/footer';
import Sidebar from '../components/layout/Sidebar';
import Sec1Services from '../components/sections/servicesSec1';
import Sec2Services from '../components/sections/servicesSec2';
import Heading from '../components/common/heading';
import TestimonialFace from '../components/common/testimonialFace';
import TestimonialCard from '../components/common/testimonialCard';
import pfpPink from '../assets/testimonialPfp1.svg';
import pfpYellow from '../assets/testimonialPfp2.svg';
import './../styles/general.css';
import './services.css';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// when the section's intro finishes (panel: 750ms delay + 900ms scale)
const SCROLL_AFTER = 1650;

const Services = () => {
    const testi = useRef(null);
    const testiHead = useRef(null);
    const [testimonials, setTestimonials] = useState([]);

    // Nudge the page down 10px once the intro is done. The browser restores the old scroll
    // position on refresh after the page mounts, which undid the scroll; "manual" stops that.
    useEffect(() => {
        window.history.scrollRestoration = 'manual';
        window.scrollTo(0, 0);
        const timer = setTimeout(() => {
            window.scrollTo({ top: 80, behavior: 'smooth' });
        }, SCROLL_AFTER);
        return () => {
            clearTimeout(timer);
            window.history.scrollRestoration = 'auto';
        };
    }, []);

    useEffect(() => {
        let alive = true;
        supabase
            .from('testimonials')
            .select('testID, name, job, quote, img')
            .order('testID')
            .then(({ data, error }) => {
                if (error) return console.error('testimonials:', error.message);
                if (alive) setTestimonials(data);
            });
        return () => {
            alive = false;
        };
    }, []);

    // alternate between the columns: 1st, 3rd, 5th… on the left (yellow), the rest on the right (pink)
    const left = testimonials.filter((_, i) => i % 2 === 0);
    const right = testimonials.filter((_, i) => i % 2 === 1);

    // same title animation as the home page headings (sec4Process)
    useGSAP(
        () => {
            const mm = gsap.matchMedia();
            mm.add('(prefers-reduced-motion: no-preference)', () => {
                gsap
                    .timeline({ scrollTrigger: { trigger: '.testi__head', start: 'top 90%', end: 'top 45%', scrub: 0.6 } })
                    .from('.testi__title .w', { opacity: 0, yPercent: 70, rotation: () => gsap.utils.random(-12, 12), ease: 'back.out(1.8)', duration: 1, stagger: 0.25 });
            });
        },
        { scope: testi }
    );

    return ( <>
    <Header />
    <main>
        <Sidebar />
        <Sec1Services />
        <Sec2Services />

        {/* TESTIMONIALS */}
        <section className="testi" ref={testi} aria-labelledby="testi-title">
            <div className="testi__head" ref={testiHead}>
                <TestimonialFace hoverRef={testiHead} />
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

            {testimonials.length > 0 && (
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
    </main>
    <Footer className="footerWrap--teal" />
    </> );
}

export default Services;
