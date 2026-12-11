import React from 'react';
import { Link, useMatch } from 'react-router-dom';
import './navitem.css';

const Navitem = (props) => {
    const isActive = useMatch(props.link);

    return (
        <li className={`${props.style1} ${isActive ? 'active' : ''}`} style={{ '--i': props.index }}>
            <Link to={props.link} className="navLink" onClick={props.onClick} aria-current={isActive ? 'page' : undefined}>
                {props.num && <span className="navNum" aria-hidden="true">{props.num}</span>}
                <span className="navLabel">{props.title}</span>
            </Link>
        </li>
    );
};

export default Navitem;
