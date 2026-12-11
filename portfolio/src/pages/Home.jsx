import './../styles/general.css';
import './../styles/root.css';
import './../styles/animations.css';
import '../components/common/headings.css';
import Sidebar from './../components/layout/Sidebar';
import './home.css';
import Header from '../components/layout/header';
import Footer from '../components/layout/footer';
import ShowcaseShelf from '../components/sections/showcaseShelf';
import IntroStatement from '../components/sections/introStatement';
import Sec3Landing from '../components/sections/sec3Landing';
import Sec4Process from '../components/sections/sec4Process';
import ProjectPopup from '../components/common/projectPopup';

// Splits a line into words, and each word into letters that animate in one after another
// (.charIn in animations.css).
function Letters({ text }) {
  let i = 0;
  return text.split(' ').map((word, w) => (
    <span key={w}>
      {w > 0 && ' '}
      <span className="charWord">
        {[...word].map((ch) => (
          <span key={i} className="charIn" style={{ '--i': i++ }}>
            {ch}
          </span>
        ))}
      </span>
    </span>
  ));
}

export default function Home() {
  return (

    <>
    <Header />
    <main className="page">
      <Sidebar />
      <div className="home__hero">
      <h1 className="home__title text_extraBold font_mainBg text_strokeEm text_shadowEm text_alignCenter lineHeight1">
        {/* read as one line by screen readers; the animated letters are hidden from them */}
        <span className="srOnly">Designed to be remembered</span>
        <span aria-hidden="true">
          <Letters text="Designed to be" />
          <br />
          {/* one piece, so it keeps its Pacifico joins; springs in like the services titles as the last letters land */}
          <span className="charWord springIn font_pacifico font_pink2 text_medium" style={{ '--delay': '350ms' }}>
            remembered
          </span>
        </span>
      </h1>
      <ShowcaseShelf />

      </div>
      <IntroStatement />
      <Sec3Landing />
      <Sec4Process />
    </main>
    <Footer />
    <ProjectPopup />
    </>

  );
}
