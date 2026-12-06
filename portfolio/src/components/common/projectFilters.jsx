import RetroWindow from './RetroWindow';
import SearchBar from './searchBar';
import star from '../../assets/sticker-star.svg';
import './projectFilters.css';

// The "Projects" window: title, search, grid/list toggle and category chips.
// No state of its own — the page passes values + setters down.
export default function ProjectFilters({ categories, active, onCategory, onSearch, view, onView }) {
  const chips = [{ categoryID: 'all', name: 'All Projects' }, ...categories];

  return (
    <RetroWindow className="pfilters">
      <div className="pfilters__top">
        <h1 className="pfilters__title subheading">
          <img className="pfilters__star" src={star} alt="" />
          <span className="accent font_teal1">P</span>rojects
        </h1>

        <div className="pfilters__tools">
          <SearchBar startOpen onQueryChange={onSearch} onSearch={onSearch} />

          <div className="pfilters__views" role="group" aria-label="Layout">
            <button
              type="button"
              className="pfilters__view"
              aria-pressed={view === 'grid'}
              aria-label="Grid view"
              onClick={() => onView('grid')}
            >
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <rect x="2" y="2" width="7" height="7" rx="1.5" />
                <rect x="11" y="2" width="7" height="7" rx="1.5" />
                <rect x="2" y="11" width="7" height="7" rx="1.5" />
                <rect x="11" y="11" width="7" height="7" rx="1.5" />
              </svg>
            </button>
            <button
              type="button"
              className="pfilters__view"
              aria-pressed={view === 'list'}
              aria-label="List view"
              onClick={() => onView('list')}
            >
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M3 4.5h14M3 10h14M3 15.5h14" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <ul className="pfilters__chips" aria-label="Filter by category">
        {chips.map((cat) => {
          const isActive = active === cat.categoryID;
          return (
            <li key={cat.categoryID}>
              <button
                type="button"
                className={`pfilters__chip font_mediumBlack ${isActive ? 'text_bold' : 'text_medium'}`}
                aria-pressed={isActive}
                onClick={() => onCategory(cat.categoryID)}
              >
                {cat.name}
                {isActive && (
                  <svg className="pfilters__check" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="m3 8.5 3.2 3L13 4.5" />
                  </svg>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </RetroWindow>
  );
}
