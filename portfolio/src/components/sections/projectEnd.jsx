import { Link } from 'react-router-dom';
import QuoteButton from '../common/quoteButton';
import ArrowButton from '../common/arrowButton';
import './projectEnd.css';

export default function ProjectEnd({ next }) {
  return (
    <section className="pend" aria-label="Next project">
      <div className="pend__top">
        <p className="thanks text_extraBold font_thirdBg appearRise">
          <span className="accent font_pink2 thanks__big">Th</span>ank <span className="accent font_pink2">Y</span>ou
          <span className="accent font_pink2">!</span>
        </p>
        <QuoteButton link="/services" title="FARH KADRY" cta="Get a Quote" />
      </div>

      {next && (
        <div className="appearRise shift1">
          <Link to={`/projects/${next.projectID}`} className="nextp arrowBtn_trigger" aria-label={`Next project: ${next.title}`}>
            <span>
              <span className="nextp__small text_bold">Next project</span>
              <span className="nextp__title text_bold">{next.title}</span>
            </span>
            <ArrowButton />
          </Link>
        </div>
      )}
    </section>
  );
}
