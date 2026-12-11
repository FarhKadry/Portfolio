import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import CharacterHover from './CharacterHover';
import './quoteButton.css';

const QuoteButton = (props) => {
    const btnRef = useRef(null);

    return (
        <Link
            ref={btnRef}
            to={props.link || '/services'}
            className={`quoteBtn ${props.active ? 'isActive' : ''} ${props.style1 || ''}`}
            aria-current={props.active ? 'page' : undefined}
        >
            <CharacterHover
                size={58}
                className="quoteAvatar"
                triggerRef={btnRef}
                label="Farh Kadry's avatar"
            />
            <span className="quoteLabel">
                <span className="quoteName">{props.title || 'FARH KADRY'}</span>
                <span className="quoteCta">{props.cta || 'Get a Quote'}</span>
            </span>
        </Link>
    );
};

export default QuoteButton;