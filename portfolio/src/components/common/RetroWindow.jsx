import './retroWindow.css';

// The retro browser window used across the site (preloader, launch screen,
// message popup). Sizes come from CSS variables on the window, so every use
// can set its own scale (see retroWindow.css). head={false} hides the title bar.
export default function RetroWindow({ className = '', head = true, headSlot, children, ...rest }) {
  return (
    <div className={`window ${className}`} {...rest}>
      {head && (
        <div className="window__head">
          <span className="window__dot window__dot--pink" aria-hidden="true" />
          <span className="window__dot window__dot--green" aria-hidden="true" />
          <span className="window__dot window__dot--yellow" aria-hidden="true" />
          {headSlot && <div className="window__slot">{headSlot}</div>}
        </div>
      )}
      <div className="window__body">{children}</div>
    </div>
  );
}
