import { embedSrc } from '../../utils/embed';
import './embedWindow.css';

const WalkBody = () => (
  <svg className="walk__bg" viewBox="0 0 1124 587" preserveAspectRatio="none" fill="none" aria-hidden="true"><path transform="translate(-4.4244 28.0212)" fill="#231F20" d="M47.4765 557.053H1080.48C1103.67 557.053 1122.48 538.249 1122.48 515.053V43.053C1122.48 19.857 1103.67 1.05298 1080.48 1.05298H47.4766C24.2806 1.05298 5.47656 19.857 5.47656 43.053V515.053C5.47656 538.249 24.2806 557.053 47.4765 557.053Z"/><path fill="#F3F5D7" stroke="#4B4848" strokeWidth="2.106" d="M47.4765 557.053H1080.48C1103.67 557.053 1122.48 538.249 1122.48 515.053V43.053C1122.48 19.857 1103.67 1.05298 1080.48 1.05298H47.4766C24.2806 1.05298 5.47656 19.857 5.47656 43.053V515.053C5.47656 538.249 24.2806 557.053 47.4765 557.053Z"/><line x1="5.477" y1="512.05" x2="1122.48" y2="512.05" stroke="#4B4848" strokeWidth="1.053"/><circle cx="1058.48" cy="512.05" r="18" fill="#C30344"/></svg>
);

const Frame = ({ src, title }) => (
  <iframe
    src={src}
    title={title}
    loading="lazy"
    allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
    referrerPolicy="strict-origin-when-cross-origin"
    allowFullScreen
  />
);

// Figma "Walkthough" window: the video autoplays muted inside its screen
export function WalkthroughWindow({ url }) {
  const src = embedSrc(url, true);
  if (!src) return null;
  return (
    <div className="walk reveal">
      <WalkBody />
      <div className="walk__screen">
        <Frame src={src} title="Walkthrough video" />
      </div>
    </div>
  );
}

// Figma board embed with a 2px stroke
export function FlowWindow({ embed, title }) {
  const src = embedSrc(embed);
  if (!src) return null;
  return (
    <div className="flow reveal">
      <Frame src={src} title={title} />
    </div>
  );
}
