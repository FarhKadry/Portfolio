import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/layout/header';
import Footer from '../components/layout/footer';
import Sidebar from '../components/layout/Sidebar';
import Heading from '../components/common/heading';
import ArrowButton from '../components/common/arrowButton';
import { supabase } from '../utils/supabase';
import './sitemap.css';

const NAVIGATION = [
  { name: 'Home', link: '/home' },
  { name: 'Projects', link: '/projects' },
  { name: 'Services', link: '/services' },
  { name: 'About', link: '/about' },
];

const ABOUT = [
  { name: 'About Me', link: '/about' },
  { name: 'Services', link: '/services' },
  { name: 'FAQ', link: '/faq' },
  { name: 'Request a service', link: '/contact' },
  { name: 'Message me', link: '/message' },
];

export default function Sitemap() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    let alive = true;
    supabase
      .from('project')
      .select('projectID, title')
      .eq('visibility', true)
      .order('sortOrder')
      .then(({ data, error }) => {
        if (error) return console.error('project:', error.message);
        if (alive) setProjects(data.map((p) => ({ name: p.title, link: `/projects/${p.projectID}` })));
      });
    return () => {
      alive = false;
    };
  }, []);

  const groups = [
    { title: 'Navigation', links: NAVIGATION },
    { title: 'Projects', links: projects },
    { title: 'About', links: ABOUT },
  ];

  return (
    <>
      <Header />
      <main className="sitemap">
        <Sidebar />

        <div className="sitemap__band">
          <Heading as="h1" className="sitemap__title springIn">Sitemap</Heading>
        </div>

        <div className="sitemap__groups">
          {groups.map((group, i) => (
            <section key={group.title} className="sitemap__group appearRise" aria-labelledby={`sitemap-${i}`}>
              <p className="sitemap__num font_pacifico font_mediumBlack">{`0${i + 1}`}</p>
              <h2 id={`sitemap-${i}`} className="sitemap__heading text_bold font_lightBlack">{group.title}</h2>
              <ul className="sitemap__list">
                {group.links.map((item) => (
                  <li key={item.link}>
                    <Link to={item.link} className="sitemap__link arrowBtn_trigger text_bold font_lightBlack">
                      {item.name}
                      <ArrowButton className="arrowBtn--alt sitemap__btn" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
