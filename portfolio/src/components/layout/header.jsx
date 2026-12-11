import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './header.css';
import Navigation from './nav';
import QuoteButton from '../common/quoteButton';
import SiteSearch from '../common/siteSearch';
import Button from '../common/button';
import arrow from './../../assets/arrow.svg';
import logo from './../../assets/logo (2).svg';

const Header = (props) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [hidden, setHidden] = useState(false);
    const { pathname } = useLocation();

    const headerRef = useRef(null);
    const burgerRef = useRef(null);
    const lastY = useRef(window.scrollY);
    const lockRef = useRef(false);
    const openRef = useRef(false);

    const closeMenu = () => setIsOpen(false);

    useEffect(() => {
        closeMenu();
    }, [pathname]);

    useEffect(() => {
        const onKey = (e) => {
            if (e.key !== 'Escape' || !openRef.current) return;
            closeMenu();
            burgerRef.current?.focus();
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

    useEffect(() => {
        if (!isOpen) return;
        const root = document.documentElement;
        const prev = root.style.overflow;
        root.style.overflow = 'hidden';
        document.body.classList.add('menuLocked');
        return () => {
            root.style.overflow = prev;
            document.body.classList.remove('menuLocked');
        };
    }, [isOpen]);

    useEffect(() => {
        openRef.current = isOpen;
        lockRef.current = isOpen || searchOpen;
        if (lockRef.current) setHidden(false);
    }, [isOpen, searchOpen]);

    useEffect(() => {
        const onScroll = () => {
            const y = window.scrollY;
            const dy = y - lastY.current;
            if (Math.abs(dy) < 8) return;

            const headerH = headerRef.current ? headerRef.current.offsetHeight : 80;

            if (lockRef.current || y <= headerH) setHidden(false);
            else setHidden(dy > 0);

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
            onFocus={() => setHidden(false)}
        >
            <header>
                {props.crumbs ? (
                    <nav className="crumbsNav" aria-label="Breadcrumb">
                        <Button container="headerBackCont" style1="btn1 btn_back" cta="Projects" link="/projects" icon={arrow} />
                        <ol className="crumbs">
                            <li className="text_medium font_mediumBlack">{props.crumbs.title}</li>
                            <li className="text_extraBold font_mediumBlack" aria-current="page">{props.crumbs.kind}</li>
                        </ol>
                    </nav>
                ) : (
                    <>
                        <Link to="/home" className="logo" aria-label="Farh Kadry home">
                            <img src={logo} alt="" width="48" height="44" />
                        </Link>

                        <div className="navCont">
                            <Navigation />
                        </div>
                    </>
                )}

                <div className="actionsCont">
                    <QuoteButton link="/services" title="FARH KADRY" cta="Contact Me!" active={pathname === '/contact'} />
                    <SiteSearch onOpenChange={handleSearchOpen} />

                    <button
                        ref={burgerRef}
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

            <div className="mobileMenu" id="mobile-menu" inert={!isOpen}>
                <Navigation style1="mobile" label="Mobile navigation" onItemClick={closeMenu} numbered />
                <p className="mobileMenu__foot text_medium">Designed to be <span className="font_pacifico font_pink2">remembered</span></p>
            </div>
        </div>
    );
};

export default Header;
