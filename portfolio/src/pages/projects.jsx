import React from 'react';
import { useEffect, useMemo, useState } from 'react';
import './../styles/general.css';
import './../styles/root.css';
import './../styles/animations.css';
import { supabase } from '../utils/supabase';
import Header from '../components/layout/header';
import Footer from '../components/layout/footer';
import Sidebar from './../components/layout/Sidebar';
import ProjectFilters from '../components/common/projectFilters';
import ProjectCard from '../components/common/projectCard';
import Pagination from '../components/common/pagination';
import './projects.css';

const PER_PAGE = 10;

const PATTERN = ['big', 'small', 'small', 'big'];
function sizeFor(i, count) {
  if (i === 0) return 'wide';
  const k = (i - 1) % 4;
  const opensRow = k === 0 || k === 2;
  return opensRow && i === count - 1 ? 'wide' : PATTERN[k];
}

// Slider images for the hover
function slidesOf(slider) {
  if (!Array.isArray(slider)) return [];
  return [...new Set(slider.flat(Infinity).filter((src) => typeof src === 'string' && src.trim() !== ''))];
}

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState('loading');
  const [selected, setSelected] = useState([]);
  const [search, setSearch] = useState('');
  const [view, setView] = useState('grid');
  const [page, setPage] = useState(1);

  useEffect(() => {
    supabase
      .from('project')
      .select('projectID, title, description, thumbnail, tags, slider, projectCategory(category(categoryID, name))')
      .eq('visibility', true) // hidden projects stay out of the page
      .order('sortOrder')
      .then(({ data, error }) => {
        if (error) {
          console.error(error);
          setStatus('error');
          return;
        }
        setProjects(
          data.map((p) => ({
            ...p,
            tags: p.tags ?? [],
            slides: slidesOf(p.slider),
            categories: p.projectCategory.map((pc) => pc.category).filter(Boolean),
          }))
        );
        setStatus('ready');
      });
  }, []);

  const categories = useMemo(() => {
    const map = new Map();
    projects.forEach((p) => p.categories.forEach((c) => map.set(c.categoryID, c)));
    return [...map.values()].sort((a, b) => a.categoryID - b.categoryID);
  }, [projects]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      const inCategory = !selected.length || p.categories.some((c) => selected.includes(c.categoryID));
      const text = [p.title, p.description, ...p.tags].join(' ').toLowerCase();
      return inCategory && (!q || text.includes(q));
    });
  }, [projects, selected, search]);

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const visible = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const changeCategory = (id) => {
    setSelected((s) => (id === 'all' ? [] : s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
    setPage(1);
  };
  const changeSearch = (value) => { setSearch(value); setPage(1); };
  const changePage = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Header />
      <main className="page projects">
        <Sidebar />

        <ProjectFilters
          categories={categories}
          active={selected}
          onCategory={changeCategory}
          onSearch={changeSearch}
          view={view}
          onView={setView}
        />

        {status === 'loading' && <p className="projects__note h5_3 text_medium font_lightBlack">Loading projects…</p>}
        {status === 'error' && <p className="projects__note h5_3 text_medium font_lightBlack">Couldn’t load projects. Try refreshing.</p>}
        {status === 'ready' && filtered.length === 0 && (
          <p className="projects__note h5_3 text_medium font_lightBlack">No projects match that yet.</p>
        )}

        {visible.length > 0 && (
          <section className={`projects__grid projects__grid--${view}`} aria-label="Projects">
            {visible.map((project, i) => (
              <ProjectCard
                key={project.projectID}
                project={project}
                size={view === 'list' ? 'wide' : sizeFor(i, visible.length)}
                order={view === 'list' || i === 0 ? 0 : (i - 1) % 2}
              />
            ))}
          </section>
        )}

        <Pagination page={page} total={totalPages} onChange={changePage} />
      </main>
      <Footer />
    </>
  );
}