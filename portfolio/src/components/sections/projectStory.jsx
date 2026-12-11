import { useState } from 'react';
import DetailsHeading from '../common/detailsHeading';
import RichText from '../common/richText';
import PhoneMockup from '../common/phoneMockup';
import CompareSlider from '../common/compareSlider';
import ScreensCarousel from '../common/screensCarousel';
import { WalkthroughWindow, FlowWindow } from '../common/embedWindow';
import './projectStory.css';

const SIDE = ['LImg', 'Rimg', 'comparison'];
const isCutout = (src) => /\.png(\?|$)/i.test(src);
const withSrc = (m) => (m.images || []).filter((im) => im.src);

const Caption = ({ text }) =>
  text ? <p className="mcaption text_light font_lightBlack appearRise">{text}</p> : null;

const hasAlpha = (img) => {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 8;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(img, 0, 0, 8, 8);
  try {
    const { data } = ctx.getImageData(0, 0, 8, 8);
    for (let i = 3; i < data.length; i += 4) if (data[i] < 250) return true;
  } catch {}
  return false;
};

function Img({ im, className = '' }) {
  const [cutout, setCutout] = useState(isCutout(im.src) || null);
  return (
    <div className={`mimg reveal ${className}${cutout === false ? ' isFramed' : ''}`}>
      <img
        src={im.src}
        alt={im.alt || ''}
        loading="lazy"
        draggable="false"
        crossOrigin="anonymous"
        onLoad={(e) => cutout === null && setCutout(hasAlpha(e.currentTarget))}
      />
    </div>
  );
}

function Media({ m, ux }) {
  const images = withSrc(m);

  if (m.type === 'comparison') {
    return <CompareSlider before={m.images?.[0]} after={m.images?.[1]} caption={m.caption} />;
  }
  if (!images.length) return null;

  if (m.type === 'wideImg') {
    return (
      <>
        <div className={`wide${images.length > 1 ? ' wide--two' : ''}`}>
          {images.map((im, i) => <Img key={im.src + i} im={im} className="wide__img" />)}
        </div>
        <Caption text={m.caption} />
      </>
    );
  }

  return (
    <>
      {m.frame === 'phone' && ux ? (
        <PhoneMockup images={images} />
      ) : (
        images.map((im, i) => <Img key={im.src + i} im={im} />)
      )}
      <Caption text={m.caption} />
    </>
  );
}

const Body = ({ text }) =>
  text ? <RichText text={text} className="pblock__body p1 text_regular font_lightBlack appearRise shift2" /> : null;

function ContentBlock({ b, ux }) {
  const media = b.media || [];
  const side = media.find((m) => SIDE.includes(m.type) && (m.type === 'comparison' || withSrc(m).length));
  const inline = media.filter((m) => m !== side);

  const text = (
    <>
      <DetailsHeading label={b.subtitle} title={b.title} />
      <Body text={b.body} />
      {inline.map((m, i) => <Media key={i} m={m} ux={ux} />)}
    </>
  );

  if (!side) return <article className="pblock">{text}</article>;

  const sideClass =
    side.type === 'comparison' ? `pblock--compare${side.side === 'left' ? ' isLeft' : ''}` : side.type === 'LImg' ? 'isLeft' : '';

  return (
    <article className={`pblock pblock--side ${sideClass}`}>
      <div className="pblock__text">{text}</div>
      <div className="pblock__media">
        <Media m={side} ux={ux} />
      </div>
    </article>
  );
}

export default function ProjectStory({ project }) {
  const ux = project.type === 'UX';
  const blocks = (project.content?.blocks || []).filter(
    (b) => ['content', 'text', 'flow'].includes(b.block) && b.visible !== false
  );
  const carousel = project.gallery?.type === 'carousel' && (project.gallery.images || []).some((im) => im.src);

  const items = blocks.map((b, i) => ({ key: `b${i}`, b }));
  if (project.walkthrough) items.splice(Math.min(1, items.length), 0, { key: 'walk', walk: true });

  if (!items.length && !carousel) return null;

  return (
    <section className={project.type === 'simple' ? 'pstory pstory--simple' : 'pstory'} aria-label="Project story">
      {carousel && <ScreensCarousel gallery={project.gallery} />}

      {items.map(({ key, b, walk }) => {
        if (walk) {
          return (
            <article key={key} className="pblock pblock--embed">
              <DetailsHeading title="Walkthrough" />
              <WalkthroughWindow url={project.walkthrough} />
            </article>
          );
        }
        if (b.block === 'flow') {
          return (
            <article key={key} className="pblock pblock--embed">
              <DetailsHeading label={b.subtitle} title={b.title} />
              <Body text={b.body} />
              {b.embed && <FlowWindow embed={b.embed} title={b.title || 'User flow'} />}
            </article>
          );
        }
        if (b.block === 'text') {
          return (
            <article key={key} className="pblock">
              <DetailsHeading label={b.subtitle} title={b.title} />
              <Body text={b.body} />
            </article>
          );
        }
        return <ContentBlock key={key} b={b} ux={ux} />;
      })}
    </section>
  );
}
