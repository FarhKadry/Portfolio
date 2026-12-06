import './skillCard.css';

export default function SkillCard({ name, icon, color }) {
  return (
    <div className={`skillCard skillCard--${color}`}>
      <img className="skillCard__icon" src={icon} alt="" draggable={false} />
      <p className="skillCard__name font_bricolage text_light">{name}</p>
    </div>
  );
}
