import React, { useEffect, useRef, useState } from 'react';
import './searchBar.css';

const SearchBar = (props) => {
    const [isOpen, setIsOpen] = useState(!!props.startOpen);
    const [query, setQuery] = useState('');
    const formRef = useRef(null);
    const inputRef = useRef(null);

    const changeOpen = (next) => {
        setIsOpen(next);
        if (props.onOpenChange) props.onOpenChange(next);
        if (!next && inputRef.current) inputRef.current.blur();
    };

    useEffect(() => {
        if (!isOpen || props.startOpen) return;

        const onKey = (e) => {
            if (e.key === 'Escape') changeOpen(false);
        };
        const onDown = (e) => {
            if (!formRef.current.contains(e.target) && !query) changeOpen(false);
        };

        window.addEventListener('keydown', onKey);
        document.addEventListener('pointerdown', onDown);
        return () => {
            window.removeEventListener('keydown', onKey);
            document.removeEventListener('pointerdown', onDown);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isOpen, query, props.startOpen]);

    const expand = () => {
        if (isOpen) return;
        changeOpen(true);
        requestAnimationFrame(() => inputRef.current && inputRef.current.focus({ preventScroll: true }));
    };

    const onIconClick = (e) => {
        if (isOpen && !query && !props.startOpen) {
            e.preventDefault();
            e.stopPropagation();
            changeOpen(false);
        }
    };

    const submit = (e) => {
        e.preventDefault();
        const q = query.trim();
        if (q && props.onSearch) props.onSearch(q);
    };

    return (
        <form
            ref={formRef}
            role="search"
            className={`searchBar ${isOpen ? 'open' : ''} ${props.style1 || ''}`}
            onSubmit={submit}
            onClick={expand}
        >
            <button
                type={isOpen ? 'submit' : 'button'}
                className="searchIcon"
                aria-label={isOpen ? 'Search' : 'Open search'}
                aria-expanded={isOpen}
                onClick={onIconClick}
            >
                <svg width="16" height="17" viewBox="20 12 17 17" fill="none" aria-hidden="true">
                    <path
                        d="M36.0001 28.0001L32.3835 24.3835M34.3333 19.6667C34.3333 23.3486 31.3486 26.3333 27.6667 26.3333C23.9848 26.3333 21 23.3486 21 19.6667C21 15.9848 23.9848 13 27.6667 13C31.3486 13 34.3333 15.9848 34.3333 19.6667Z"
                        strokeWidth="2"
                        strokeLinecap="round"
                        stroke="currentColor"
                    />
                </svg>
            </button>
            <input
                ref={inputRef}
                className="searchInput"
                type="text"
                inputMode="search"
                enterKeyHint="search"
                autoComplete="off"
                placeholder={props.placeholder || 'Search projects...'}
                aria-label={props.placeholder || 'Search projects'}
                value={query}
                onChange={(e) => {
                    setQuery(e.target.value);
                    if (props.onQueryChange) props.onQueryChange(e.target.value);
                }}
                tabIndex={isOpen ? 0 : -1}
            />
        </form>
    );
};

export default SearchBar;
