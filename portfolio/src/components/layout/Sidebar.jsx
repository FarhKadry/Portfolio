import { useEffect, useRef, useState } from 'react';
import { supabase } from './../../utils/supabase';
import { playSound } from './../../utils/sounds';
import './sidebar.css';

const PLACEHOLDER = [
  { id: 'slot-1', label: 'Social link 1' },
  { id: 'slot-2', label: 'Social link 2' },
  { id: 'slot-3', label: 'Social link 3' },
  { id: 'slot-4', label: 'Social link 4' },
];
const PHONE = '(max-width: 600px)';

// startClosed: begin tucked away (it still slides out when you scroll up or click it)
export default function Sidebar({ delay = 0, startClosed = false }) {
  const [items, setItems] = useState(PLACEHOLDER);
  const [open, setOpen] = useState(() => !startClosed && !window.matchMedia(PHONE).matches);
  const lastY = useRef(window.scrollY);

  useEffect(() => {
    let alive = true;
    supabase
      .from('socials')
      .select('socialID, title, link, icon')
      .order('socialID')
      .then(({ data, error }) => {
        if (error) return console.error('socials:', error.message);
        if (!alive) return;
        setItems(
          data.map((row) => ({
            id: row.socialID,
            label: row.title,
            url: row.link,
            icon: row.icon,
          }))
        );
      });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const dy = y - lastY.current;
      if (Math.abs(dy) < 8) return;
      if (dy > 0 && y > 120) setOpen(false); 
      else if (dy < 0 && !window.matchMedia(PHONE).matches) setOpen(true); 
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const onBarClick = (e) => {
    const onLink = e.target.closest('a');
    if (open && onLink) return;
    e.preventDefault();
    playSound('button');
    setOpen((o) => !o);
  };

  return (
    <aside
      className="sidebar"
      data-open={open}
      style={{ '--delay': `${delay}ms` }}
      aria-label="Social links"
      onClick={onBarClick}
      onFocus={() => setOpen(true)} // tabbing into a link slides it out
    >
      <div className="sidebar__panel">
        <ul className="sidebar__list">
          {items.map((item) => {
            const content = item.icon ? (
              <img className="sidebar__icon" src={item.icon} alt="" />
            ) : (
              <span className="sidebar__slot" aria-hidden="true" />
            );
            const isMail = item.url?.startsWith('mailto:');
            return (
              <li key={item.id}>
                {item.url ? (
                  <a
                    className="sidebar__link"
                    href={item.url}
                    target={isMail ? undefined : '_blank'}
                    rel={isMail ? undefined : 'noopener noreferrer'}
                    aria-label={item.label}
                    title={item.label}
                  >
                    {content}
                  </a>
                ) : (
                  <span className="sidebar__link">{content}</span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}