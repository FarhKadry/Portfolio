import './../styles/general.css';
import './../styles/root.css';
import './../styles/animations.css';
import '../components/common/headings.css';
import Sidebar from './../components/layout/Sidebar';
import './home.css';
import Header from '../components/layout/header';
import ShowcaseShelf from '../components/sections/showcaseShelf';
import IntroStatement from '../components/sections/introStatement';
import Sec3Landing from '../components/sections/sec3Landing';
import Sec4Process from '../components/sections/sec4Process';

export default function Home() {
  return (

    <>
    <Header />
    <main className="page">
      <Sidebar />
      <div className="home__hero">
      <h1 className="home__title floatIn text_extraBold font_mainBg text_strokeEm text_shadowEm text_alignCenter lineHeight1">
        Designed to be <br></br> <span className="font_pacifico font_pink2 text_medium">remembered</span>
      </h1>
      <ShowcaseShelf />

      </div>
      <IntroStatement />
      <Sec3Landing />
      <Sec4Process />
    </main>
    </>

  );
}