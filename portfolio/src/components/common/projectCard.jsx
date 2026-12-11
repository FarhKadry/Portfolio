import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ArrowButton from './arrowButton';
import './projectCard.css';

export default function ProjectCard({ project, size = 'wide', order = 0 }) {
  const { projectID, title, description, thumbnail, tags = [], slides = [] } = project;
  const cardRef = useRef(null);
  const titlesRef = useRef(null);
  const [imgOk, setImgOk] = useState(Boolean(thumbnail));
  const [wantSlides, setWantSlides] = useState(false);
  const [isIn, setIsIn] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsIn(true);
        io.disconnect();
      },
      { threshold: 0.15 }
    );
    io.observe(cardRef.current);
    return () => io.disconnect();
  }, []);

  useLayoutEffect(() => {
    const card = cardRef.current;
    const titles = titlesRef.current;
    const measure = () => {
      card.style.setProperty('--bar-w', `${titles.offsetWidth}px`);
      card.style.setProperty('--bar-h', `${titles.offsetHeight}px`);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(titles);
    return () => ro.disconnect();
  }, []);

  const loadSlides = () => setWantSlides(true);

  return (
    <Link
      ref={cardRef}
      to={`/projects/${projectID}`}
      className={`pcard pcard--${size} arrowBtn_trigger ${isIn ? 'isIn' : ''}`}
      style={{ '--order': order }}
      aria-label={`${title}: ${description || 'view project'}`}
      onPointerEnter={loadSlides}
      onFocus={loadSlides}
    >
      {imgOk ? (
        <img className="pcard__img" src={thumbnail} alt="" loading="lazy" onError={() => setImgOk(false)} />
      ) : (
        <span className="pcard__img pcard__img--empty" aria-hidden="true" />
      )}

      <div className="pcard__bar">
        <div className="pcard__titles" ref={titlesRef}>
          <h3 className="pcard__title text_extraBold font_lightBlack">{title}</h3>
          {description && <p className="pcard__desc text_medium font_mediumBlack">{description}</p>}
        </div>
        <span className="pcard__arrow">
          <ArrowButton />
        </span>

        {tags.length > 0 && (
          <ul className="pcard__tags" aria-hidden="true">
            {tags.map((tag) => (
              <li key={tag} className="pcard__tag text_medium font_mediumBlack">{tag}</li>
            ))}
          </ul>
        )}

        {slides.length > 0 && (
          <div className="pcard__slides" aria-hidden="true">
            {slides.slice(0, 3).map((src, i) => (
              <span key={src} className="pcard__slide" style={{ '--i': i }}>
                {wantSlides && <img src={src} alt="" decoding="async" />}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}