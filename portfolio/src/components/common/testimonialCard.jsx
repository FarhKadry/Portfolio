import './testimonialCard.css';

export default function TestimonialCard({ name, role, text, pfp, side = 'left', className = '' }) {
  return (
    <article className={`testiCard testiCard--${side} ${className}`}>
      <div className="testiCard__top">
        <div className="testiCard__person">
          <img className="testiCard__pfp" src={pfp} alt="" />
          <div>
            <p className="testiCard__name text_bold font_pitchBlack">{name}</p>
            <p className="testiCard__role text_light font_pitchBlack">{role}</p>
          </div>
        </div>
        <span className="testiCard__quote text_regular font_pink2" aria-hidden="true">”</span>
      </div>
      <p className="testiCard__text text_light font_pitchBlack">{text}</p>
    </article>
  );
}
