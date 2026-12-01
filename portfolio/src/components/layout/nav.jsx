import React from 'react';
import Navitem from '../common/navitem';
import './nav.css';

// same shape as a supabase row, so it's easy to swap later if you ever want to
const navItems = [
    { id: 1, name: 'Home', link: '/home' },
    { id: 2, name: 'Projects', link: '/projects' },
    { id: 3, name: 'Services', link: '/services' },
    { id: 4, name: 'About', link: '/about' },
];

const Navigation = (props) => {
    return (
        <nav className={`mainNav ${props.style1 || ''}`} aria-label={props.label || 'Main navigation'}>
            <ul>
                {navItems.map((item) => (
                    <Navitem
                        key={item.id}
                        style1="headerNav"
                        title={item.name}
                        link={item.link}
                        onClick={props.onItemClick}
                    />
                ))}
            </ul>
        </nav>
    );
};

export default Navigation;
