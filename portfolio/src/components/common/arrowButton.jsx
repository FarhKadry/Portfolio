import arrow from '../../assets/arrow.svg';
import './arrowButton.css';

// The small arrow button. Goes active (pink, pressed, arrow tilts) on its own hover,
// when `active` is true, or when a parent with the class arrowBtn_trigger is hovered.
// Size it with font-size; it's a span by default so it can sit inside a link.
const ArrowButton = ({ as: Tag = 'span', active = false, className = '', ...rest }) => {
  return (
    <Tag className={`arrowBtn ${active ? 'arrowBtn--active' : ''} ${className}`} {...rest}>
      <img className="arrowBtn__icon" src={arrow} alt="" />
    </Tag>
  );
};

export default ArrowButton;
