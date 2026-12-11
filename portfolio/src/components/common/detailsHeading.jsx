import './detailsHeading.css';

export default function DetailsHeading({ label, title, as: Tag = 'h2', id }) {
  if (!label && !title) return null;
  return (
    <div className="dheading">
      {label && <p className="dheading__label accent appearRise">{label}</p>}
      {title && (
        <Tag id={id} className="dheading__title text_extraBold font_pitchBlack appearRise shift1">
          {title}
        </Tag>
      )}
    </div>
  );
}
