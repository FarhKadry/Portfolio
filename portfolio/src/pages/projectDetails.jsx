import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import './../styles/general.css';
import './../styles/root.css';
import './../styles/animations.css';
import { supabase } from '../utils/supabase';
import { trackClick } from '../utils/track';
import Header from '../components/layout/header';
import Footer from '../components/layout/footer';
import Sidebar from '../components/layout/Sidebar';
import ProjectSlider from '../components/common/projectSlider';
import InfoBar from '../components/common/infoBar';
import ProjectGallery from '../components/sections/projectGallery';
import ProjectStory from '../components/sections/projectStory';
import ProjectEnd from '../components/sections/projectEnd';
import './projectDetails.css';

const FIELDS = 'projectID, title, type, description, tags, info, slider, gallery, content, walkthrough';

const slidesOf = (slider) =>
  Array.isArray(slider)
    ? [...new Set(slider.flat(Infinity).filter((src) => typeof src === 'string' && src.trim() !== ''))]
    : [];

const setMeta = (name, content) => {
  let tag = document.querySelector(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.name = name;
    document.head.appendChild(tag);
  }
  tag.content = content;
};

export default function ProjectDetails() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [next, setNext] = useState(null);
  const [status, setStatus] = useState('loading');
  const mainRef = useRef(null);

  useEffect(() => {
    let alive = true;
    setStatus('loading');
    window.scrollTo(0, 0);

    const byId = /^\d+$/.test(id);
    const one = supabase.from('project').select(FIELDS).eq('visibility', true);
    const query = byId ? one.eq('projectID', Number(id)) : one.eq('content->>slug', id);

    Promise.all([
      query.maybeSingle(),
      supabase.from('project').select('projectID, title').eq('visibility', true).order('sortOrder'),
    ]).then(([single, list]) => {
      if (!alive) return;
      if (single.error) {
        console.error(single.error);
        setStatus('error');
        return;
      }
      if (!single.data) {
        setStatus('missing');
        return;
      }
      const p = single.data;
      const all = list.data || [];
      const at = all.findIndex((r) => r.projectID === p.projectID);
      setProject({ ...p, tags: p.tags ?? [], info: Array.isArray(p.info) ? p.info : [], slides: slidesOf(p.slider) });
      setNext(all.length > 1 ? all[(at + 1) % all.length] : null);
      setStatus('ready');
      trackClick(p.projectID);
    });

    return () => {
      alive = false;
    };
  }, [id]);

  useEffect(() => {
    if (!project) return;
    const meta = project.content?.meta || {};
    document.title = meta.title || `${project.title} | Farh Kadry`;
    setMeta('description', meta.description || project.description || '');
  }, [project]);

  useEffect(() => {
    const main = mainRef.current;
    if (status !== 'ready' || !main) return;

    main.classList.add('isIntro');
    const t = setTimeout(() => main.classList.remove('isIntro'), 800);

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add('isIn');
          io.unobserve(e.target);
        }),
      { rootMargin: '0px 0px -10% 0px' }
    );
    main.querySelectorAll('.reveal').forEach((el) => io.observe(el));

    return () => {
      clearTimeout(t);
      io.disconnect();
    };
  }, [status, project]);

  const kind = project?.type === 'simple' ? 'PROJECT DETAILS' : 'CASE STUDY';
  const galleryBeside = project && project.gallery?.type !== 'carousel';

  return (
    <>
      <Header crumbs={project ? { title: project.title, kind } : { title: '', kind: 'PROJECT DETAILS' }} />
      <main ref={mainRef} className="page projectDetails">
        <Sidebar />

        {status !== 'ready' && (
          <p className="projectDetails__note h5_3 text_medium font_lightBlack">
            {status === 'loading' && 'Loading project…'}
            {status === 'error' && 'Couldn’t load this project. Try refreshing.'}
            {status === 'missing' && 'This project doesn’t exist, or it’s hidden for now.'}
          </p>
        )}

        {status === 'ready' && (
          <>
            <div className="pdetails">
              <section className="pdetails__hero" aria-labelledby="projectTitle">
                <h1 id="projectTitle" className="pdetails__title font_mainBg text_extraBold text_strokeEm text_shadowEm">
                  {project.title}
                </h1>
                {project.tags.length > 0 && (
                  <ul className="pdetails__tags">
                    {project.tags.map((tag) => (
                      <li key={tag} className="pdetails__tag text_medium font_mediumBlack">{tag}</li>
                    ))}
                  </ul>
                )}
                {project.description && (
                  <p className="pdetails__desc p1 font_dm font_lightBlack">{project.description}</p>
                )}
                <ProjectSlider images={project.slides} title={project.title} />
              </section>

              <InfoBar info={project.info} />

              {galleryBeside && <ProjectGallery gallery={project.gallery} />}
            </div>

            <ProjectStory project={project} />
            <ProjectEnd next={next} />
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
