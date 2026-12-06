import star2 from "../../assets/star2.svg";
import "./serviceCard.css";

// "Web design & front-end" → ["Web design", "&front-end"], "System Design" → ["System", "Design"]
const splitName = (name) => {
  if (name.includes("&")) {
    const [a, b] = name.split("&");
    return [a.trim(), `&${b.trim()}`];
  }
  const words = name.trim().split(" ");
  return words.length > 1 ? [words.slice(0, -1).join(" "), words.at(-1)] : [name, ""];
};

// Tilted cards straighten on hover; a near-straight card tilts the other way
const hoverTilt = (tilt) => (Math.abs(tilt) >= 1 ? 0 : tilt <= 0 ? 4 : -4);

export default function ServiceCard({ name, image, bg, tilt = 0 }) {
  const [line1, line2] = splitName(name);

  return (
    <div
      className="serviceCard"
      style={{ "--tilt": `${tilt}deg`, "--hover-tilt": `${hoverTilt(tilt)}deg` }}
    >
      <h5 className="serviceCardTitle h5_3">
        <span className="font_bricolage text_bold">{line1}</span>
        {line2 && <span className="accent text_regular">{line2}</span>}
      </h5>
      <img src={bg} alt="" className="serviceCardBg" />
      {image && (
        <div className="serviceCardImgWrap">
          <img src={image} alt={name} className="serviceCardImg" loading="lazy" />
        </div>
      )}
      <img src={star2} alt="" className="serviceCardStar" />
    </div>
  );
}
