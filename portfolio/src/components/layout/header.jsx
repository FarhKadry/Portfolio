import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import './header.css';
import Navigation from './nav';
import QuoteButton from '../common/quoteButton';
import SearchBar from '../common/searchBar';
import logo from './../../assets/logo (2).svg';

const Header = (props) => {
    const [isOpen, setIsOpen] = useState(false); // burger menu
    const [searchOpen, setSearchOpen] = useState(false);
    const [hidden, setHidden] = useState(false); // tucked away while scrolling down

    const headerRef = useRef(null);
    const lastY = useRef(window.scrollY);
    const lockRef = useRef(false); // true while menu/search is open → never hide

    const closeMenu = () => setIsOpen(false);

    // Escape closes the burger menu, and so does going back to desktop width
    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'Escape') closeMenu();
        };
        const mq = window.matchMedia('(min-width: 901px)');
        const onResize = (e) => {
            if (e.matches) closeMenu();
        };

        window.addEventListener('keydown', onKey);
        mq.addEventListener('change', onResize);
        return () => {
            window.removeEventListener('keydown', onKey);
            mq.removeEventListener('change', onResize);
        };
    }, []);

    // keep the header visible while the menu or search is open
    useEffect(() => {
        lockRef.current = isOpen || searchOpen;
        if (lockRef.current) setHidden(false);
    }, [isOpen, searchOpen]);

    // hide on scroll down, show on scroll up
    useEffect(() => {
        const onScroll = () => {
            const y = window.scrollY;
            const dy = y - lastY.current;
            if (Math.abs(dy) < 8) return; // ignore tiny jitters

            const headerH = headerRef.current ? headerRef.current.offsetHeight : 80;

            if (lockRef.current || y <= headerH) setHidden(false); // near the top: always show
            else setHidden(dy > 0); // down → hide, up → show

            lastY.current = y;
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const handleSearchOpen = (open) => {
        setSearchOpen(open);
        if (open) closeMenu();
    };

    return (
        <div
            ref={headerRef}
            className={`headerCont ${isOpen ? 'menuOpen' : ''} ${searchOpen ? 'searchOpen' : ''} ${hidden ? 'isHidden' : ''}`}
            onFocus={() => setHidden(false)} /* tabbing into a hidden header brings it back */
        >
            <header>
                <Link to="/home" className="logo" aria-label="Farh Kadry home">
                    <img src={logo} alt="" width="48" height="44" />
                </Link>

                <div className="navCont">
                    <Navigation />
                </div>

                <div className="actionsCont">
                    <QuoteButton link="/services" title="FARH KADRY" cta="Contact Me!" />
                    <SearchBar onSearch={props.onSearch} onOpenChange={handleSearchOpen} />

                    <button
                        type="button"
                        className="burgermenu"
                        aria-label={isOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={isOpen}
                        aria-controls="mobile-menu"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        <span /><span /><span />
                    </button>
                </div>
            </header>

            {/* MOBILE MENU */}
            <div className="mobileMenu" id="mobile-menu" inert={!isOpen}>
                <div className="mobileMenuInner">
                    <Navigation style1="mobile" label="Mobile navigation" onItemClick={closeMenu} />
                </div>
            </div>
        </div>
    );
};

export default Header;