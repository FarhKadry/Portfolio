import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SearchBar from './searchBar';
import { supabase } from '../../utils/supabase';
import './siteSearch.css';

const PAGES = [
    { title: 'Home', link: '/home' },
    { title: 'Projects', link: '/projects' },
    { title: 'Services', link: '/services' },
    { title: 'About me', link: '/about' },
    { title: 'FAQ', link: '/faq' },
    { title: 'Request a service', link: '/contact' },
    { title: 'Send me a message', link: '/message' },
    { title: 'Resume', link: '/cv' },
    { title: 'Sitemap', link: '/sitemap' },
];

let siteIndex = null;

const loadIndex = () => {
    if (!siteIndex) {
        siteIndex = Promise.all([
            supabase.from('project').select('projectID, title, description').eq('visibility', true).order('sortOrder'),
            supabase.from('service').select('serviceID, name').order('serviceID'),
        ]).then(([projects, services]) => {
            if (projects.error || services.error) siteIndex = null;
            return { projects: projects.data || [], services: services.data || [] };
        });
    }
    return siteIndex;
};

const highlight = (text, q) => {
    const i = text.toLowerCase().indexOf(q);
    if (i < 0) return text;
    return (
        <>
            {text.slice(0, i)}
            <mark>{text.slice(i, i + q.length)}</mark>
            {text.slice(i + q.length)}
        </>
    );
};

export default function SiteSearch({ onOpenChange }) {
    const [query, setQuery] = useState('');
    const [show, setShow] = useState(false);
    const [data, setData] = useState({ projects: [], services: [] });
    const root = useRef(null);
    const navigate = useNavigate();

    useEffect(() => {
        if (!show) return;
        const onDown = (e) => {
            if (!root.current.contains(e.target)) setShow(false);
        };
        document.addEventListener('pointerdown', onDown);
        return () => document.removeEventListener('pointerdown', onDown);
    }, [show]);

    const openChange = (open) => {
        onOpenChange?.(open);
        setShow(open);
        if (open) loadIndex().then(setData);
    };

    const changeQuery = (value) => {
        setQuery(value);
        setShow(true);
    };

    const q = query.trim().toLowerCase();
    const has = (...texts) => texts.some((t) => t && t.toLowerCase().includes(q));

    const groups = q
        ? [
              {
                  label: 'Pages',
                  items: PAGES.filter((p) => has(p.title)).map((p) => ({ key: p.link, title: p.title, link: p.link })),
              },
              {
                  label: 'Projects',
                  items: data.projects
                      .filter((p) => has(p.title, p.description))
                      .map((p) => ({ key: `p${p.projectID}`, title: p.title, link: `/projects/${p.projectID}` })),
              },
              {
                  label: 'Services',
                  items: data.services
                      .filter((s) => has(s.name))
                      .map((s) => ({ key: `s${s.serviceID}`, title: s.name, link: `/contact?service=${s.serviceID}` })),
              },
          ].filter((g) => g.items.length)
        : [];

    const goFirst = () => {
        const first = groups[0]?.items[0];
        if (!first) return;
        setShow(false);
        navigate(first.link);
    };

    return (
        <div className="siteSearch" ref={root}>
            <SearchBar
                placeholder="Search the site..."
                onOpenChange={openChange}
                onQueryChange={changeQuery}
                onSearch={goFirst}
            />

            {show && q && (
                <div className="siteSearch__panel" role="region" aria-label="Search results" aria-live="polite">
                    {groups.length ? (
                        groups.map((g) => (
                            <div key={g.label} className="siteSearch__group">
                                <p className="siteSearch__label text_bold">{g.label}</p>
                                <ul>
                                    {g.items.slice(0, 5).map((item) => (
                                        <li key={item.key}>
                                            <Link className="siteSearch__item font_mediumBlack text_medium" to={item.link} onClick={() => setShow(false)}>
                                                {highlight(item.title, q)}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))
                    ) : (
                        <p className="siteSearch__empty font_lightBlack">Nothing matches “{query.trim()}” yet.</p>
                    )}
                </div>
            )}
        </div>
    );
}
