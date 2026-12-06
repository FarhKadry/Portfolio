import './cvSection.css';

// One block of the CV sheet: the small uppercase label, then its content.
// Pass `entries` (title / meta / text) for Experience & Education,
// or plain children for Profile, Skills and Languages.
export default function CvSection({ label, entries, children }) {
  return (
    <section className="cvSection">
      <h2 className="cvSection__label font_mediumBlack text_extraBold">{label}</h2>

      <div className="cvSection__body">
        {children}

        {entries?.map((e) => (
          <div className="cvEntry" key={e.title}>
            <h3 className="cvEntry__title font_mediumBlack text_regular">{e.title}</h3>
            <p className="cvEntry__meta font_teal2 text_bold">{e.meta}</p>
            <p className="cvEntry__text font_mediumBlack text_light">{e.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
