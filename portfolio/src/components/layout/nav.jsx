import React from 'react';
import Navitem from '../common/navitem';
import './nav.css';

const navItems = [
    { id: 1, name: 'Home', link: '/home' },
    { id: 2, name: 'Projects', link: '/projects' },
    { id: 3, name: 'Services', link: '/services' },
    { id: 4, name: 'About', link: '/about' },
];

const menuItems = [
    ...navItems,
    { id: 5, name: 'Request a service', link: '/contact' },
    { id: 6, name: 'Send me a message', link: '/message' },
];

const Navigation = (props) => {
    const items = props.numbered ? menuItems : navItems;

    return (
        <nav className={`mainNav ${props.style1 || ''}`} aria-label={props.label || 'Main navigation'}>
            <ul>
                {items.map((item, i) => (
                    <Navitem
                        key={item.id}
                        style1="headerNav"
                        title={item.name}
                        link={item.link}
                        index={i}
                        num={props.numbered ? String(i + 1).padStart(2, '0') : undefined}
                        onClick={props.onItemClick}
                    />
                ))}
            </ul>
        </nav>
    );
};

export default Navigation;
