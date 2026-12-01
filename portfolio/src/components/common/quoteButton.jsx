import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import CharacterAvatar from './characterAvatar';
import './quoteButton.css';

const QuoteButton = (props) => {
    const btnRef = useRef(null);

    return (
        <Link ref={btnRef} to={props.link || '/services'} className={`quoteBtn ${props.style1 || ''}`}>
            <CharacterAvatar className="quoteAvatar" trackRef={btnRef} />
            <span className="quoteLabel">
                <span className="quoteName">{props.title || 'FARH KADRY'}</span>
                <span className="quoteCta">{props.cta || 'Get a Quote'}</span>
            </span>
        </Link>
    );
};

export default QuoteButton;
