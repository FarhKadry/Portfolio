import './pagination.css';

// 1 2 3 4 5 … 12 — every page when there are 7 or fewer,
// otherwise the current page's neighbours plus the first and last.
function pageList(page, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const start = Math.max(1, Math.min(page - 2, total - 4));
  const pages = Array.from({ length: 5 }, (_, i) => start + i);
  if (start > 1) pages.unshift(1, start > 2 ? '…start' : null);
  if (start + 4 < total) pages.push(start + 4 < total - 1 ? '…end' : null, total);
  return pages.filter(Boolean);
}

export default function Pagination({ page, total, onChange }) {
  if (total <= 1) return null;

  return (
    <nav className="pagination" aria-label="Projects pages">
      {pageList(page, total).map((p) =>
        typeof p === 'string' ? (
          <span key={p} className="pagination__dots text_medium font_mediumBlack">…</span>
        ) : (
          <button
            key={p}
            type="button"
            className={`pagination__page font_mediumBlack ${p === page ? 'text_bold' : 'text_medium'}`}
            aria-current={p === page ? 'page' : undefined}
            onClick={() => onChange(p)}
          >
            {p}
          </button>
        )
      )}
    </nav>
  );
}
