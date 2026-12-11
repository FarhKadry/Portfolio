import Header from '../components/layout/header';
import Button from '../components/common/button';
import err from '../assets/err.svg';
import arrow from '../assets/arrow.svg';
import './error.css';

const STROKE = 'M -160 600 C 140 470 420 600 700 560 C 980 520 1080 380 1440 300';

export default function ErrorPage() {
  return (
    <>
      <Header />
      <main className="errorPage">
        <svg className="errorPage__stroke" viewBox="0 0 1280 666" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <path d={STROKE} />
        </svg>

        <img className="errorPage__art springIn" src={err} alt="" width="342" height="360" />

        <div className="errorPage__text">
          <h1 className="heading errorPage__title">
            <span className="riseWord" style={{ '--i': 0, '--delay': '200ms' }}>That’s</span>{' '}
            <span className="riseWord" style={{ '--i': 1, '--delay': '200ms' }}>an</span>
            <br />
            <span className="errorPage__word springIn" style={{ '--delay': '450ms' }}>
              <span className="accent font_pink2">E</span>
              <span className="font_teal1">rro</span>
              <span className="accent font_pink2">r.</span>
            </span>
          </h1>
          <Button container="springIn" cta="Try again" link="/home" icon={arrow} />
        </div>
      </main>
    </>
  );
}
