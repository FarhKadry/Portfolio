import { useEffect, useState } from 'react';
import DetailsHeading from '../common/detailsHeading';
import './projectGallery.css';

const BENTO = [
  { c: '1', r: (b) => b + 1, ratio: '528 / 240' },
  { c: '1', r: (b) => b + 2, ratio: '528 / 289' },
  { c: '2', r: (b) => `${b + 1} / span 2`, tall: true, ratio: '528 / 558' },
  { c: '1', r: (b) => b + 3, ratio: '528 / 379' },
  { c: '2', r: (b) => b + 3, ratio: '528 / 375' },
  { c: '1 / -1', r: (b) => b + 4, ratio: '1080 / 384' },
];

// Grid 3 × 2, Bento 6 × 4
function tiles(type, images) {
  if (type === 'bento') {
    return images.map((im, i) => {
      const slot = BENTO[i % 6];
      const base = Math.floor(i / 6) * 4;

      return {
        ...im,
        tall: slot.tall,
        style: {
          '--c': slot.c,
          '--r': slot.r(base),
          '--ratio': slot.ratio,
          '--col': i % 2,
        },
      };
    });
  }

  const out = [];

  for (let start = 0, row = 0; start < images.length; row++) {
    const size = row % 2 === 0 ? 3 : 2;
    const group = images.slice(start, start + size);

    group.forEach((im, col) => {
      out.push({
        ...im,
        style: {
          '--span': 6 / group.length,
          '--ratio': size === 3 ? '352 / 281' : '4 / 3',
          '--col': col,
        },
      });
    });

    start += size;
  }

  return out;
}

export default function ProjectGallery({ gallery }) {
  const images = (gallery?.images || []).filter((im) => im.src);
  const [activeIndex, setActiveIndex] = useState(null);
  const lightboxOpen = activeIndex !== null;
  const activeImage = lightboxOpen ? images[activeIndex] : null;

  useEffect(() => {
    if (!lightboxOpen) return;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((index) => (index + 1) % images.length);
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((index) => (index - 1 + images.length) % images.length);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightboxOpen, images.length]);

  if (!images.length) return null;

  return (
    <section
      className={`pgallery${gallery.type === 'bento' ? ' pgallery--bento' : ''}`}
      aria-labelledby="galleryHeading"
    >
      <DetailsHeading
        label="Project Gallery"
        title="Showcase"
        id="galleryHeading"
      />

      <ul className="pgallery__grid">
        {tiles(gallery.type, images).map((im, i) => (
          <li
            key={im.src + i}
            className={`pgallery__item reveal${im.tall ? ' pgallery__item--tall' : ''}`}
            style={im.style}
          >
            <img
              src={im.src}
              alt={im.alt || ''}
              loading="lazy"
              onClick={() => setActiveIndex(i)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  setActiveIndex(i);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`Open image ${i + 1} of ${images.length}`}
            />
          </li>
        ))}
      </ul>

      {lightboxOpen && activeImage && (
        <div
          className="pgallery__lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
          onClick={() => setActiveIndex(null)}
        >
          <button
            className="pgallery__close"
            type="button"
            aria-label="Close image preview"
            onClick={() => setActiveIndex(null)}
          >
            ×
          </button>

          {images.length > 1 && (
            <>
              <button
                className="pgallery__nav pgallery__nav--prev"
                type="button"
                aria-label="Previous image"
                onClick={(event) => {
                  event.stopPropagation();
                  setActiveIndex(
                    (index) => (index - 1 + images.length) % images.length
                  );
                }}
              >
                ‹
              </button>

              <button
                className="pgallery__nav pgallery__nav--next"
                type="button"
                aria-label="Next image"
                onClick={(event) => {
                  event.stopPropagation();
                  setActiveIndex((index) => (index + 1) % images.length);
                }}
              >
                ›
              </button>
            </>
          )}

          <img
            className="pgallery__lightbox-image"
            src={activeImage.src}
            alt={activeImage.alt || ''}
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
}