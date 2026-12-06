import ArrowButton from './arrowButton';
import './faqItem.css';

export default function FaqItem({ id, question, answer, open, onToggle, className = '' }) {
  return (
    <div id={`faq-${id}`} className={`faqItem ${open ? 'faqItem--open' : ''} ${className}`}>
      <button
        type="button"
        className="faqItem__head arrowBtn_trigger"
        aria-expanded={open}
        aria-controls={`faq-${id}-answer`}
        onClick={onToggle}
      >
        <span className="faqItem__q p1 font_bricolage text_medium font_lightBlack">{question}</span>
        <ArrowButton className="arrowBtn--alt faqItem__btn" active={open} aria-hidden="true" />
      </button>

      <div id={`faq-${id}-answer`} className="faqItem__body" role="region">
        <div className="faqItem__inner">
          <p className="faqItem__a p2 font_bricolage text_regular font_mediumBlack">{answer}</p>
        </div>
      </div>
    </div>
  );
}
