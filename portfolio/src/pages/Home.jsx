import './../styles/general.css';
import './../styles/root.css';
import './../styles/animations.css';
import '../components/common/headings.css';
import Sidebar from './../components/layout/Sidebar';
import './home.css';

export default function Home() {
  return (
    <main className="home">
      <Sidebar />
      <h1 className="home__title text_extraBold font_mainBg text_strokeEm text_shadowEm text_alignCenter lineHeight1">
        Designed to be <br></br> <span className="font_pacifico font_pink2 text_medium">remembered</span>
      </h1>
      <p className="home__note font_bricolage font_lightBlack text_medium">Coming soon. Scroll to see the side menu tuck away.</p>
    </main>
  );
}