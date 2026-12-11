const LETTERS = ['o', 'a', 'd', 'i', 'n', 'g'];

// "Loading" in the Welcome! style: a Pacifico L, then Bricolage letters popping in one by one.
// Plays when `playing` turns true (fonts ready).
export default function LoadingText({ playing = false, className = '' }) {
  return (
    <p className={`loadingWord ${playing ? 'is-playing' : ''} ${className}`} aria-label="Loading">
      <span aria-hidden="true" className="loadingWord__inner">
        <span className="popLetter loadingWord__L font_pacifico font_pink2" style={{ '--i': 0 }}>
          L
        </span>
        {LETTERS.map((ch, i) => (
          <span key={i} className="popLetter font_bricolage text_bold font_teal1" style={{ '--i': i + 1 }}>
            {ch}
          </span>
        ))}
      </span>
    </p>
  );
}
