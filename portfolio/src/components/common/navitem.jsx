import React from 'react';
import { Link, useMatch } from 'react-router-dom';
import './navitem.css';

/*
  Menu item with the accent fill hover:
  fills left → right on enter, retracts right → left on leave.
  The active route keeps the fill.
*/
const Navitem = (props) => {
    const isActive = useMatch(props.link);

    return (
        <li className={`${props.style1} ${isActive ? 'active' : ''}`}>
            <Link to={props.link} className="navLink" onClick={props.onClick}>
                {props.title}
            </Link>
        </li>
    );
};

export default Navitem;
