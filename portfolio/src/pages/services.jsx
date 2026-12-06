import React, { useEffect } from 'react';
import Header from '../components/layout/header';
import Sidebar from '../components/layout/Sidebar';
import Sec1Services from '../components/sections/servicesSec1';
import Sec2Services from '../components/sections/servicesSec2';
import './../styles/general.css';

// when the section's intro finishes (panel: 750ms delay + 900ms scale)
const SCROLL_AFTER = 1650;

const Services = () => {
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

    return ( <>
    <Header />
    <main>
        <Sidebar />
        <Sec1Services />
        <Sec2Services />
    </main>
    </> );
}

export default Services;
