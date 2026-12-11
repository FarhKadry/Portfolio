import RetroWindow from './RetroWindow';
import youtube from '../../assets/socialicon02.svg';
import website from '../../assets/socialicon03.svg';
import pinterest from '../../assets/socialicon04.svg';
import behance from '../../assets/socialicon06.svg';
import './infoBar.css';

const FIELDS = ['Context', 'Company/Organization', 'Duration', 'Year Created', 'Role', 'Tools'];
const SOCIALS = { YouTube: youtube, Behance: behance, Pinterest: pinterest, Website: website };

const filled = (v) => v !== null && v !== undefined && v !== '' && !(Array.isArray(v) && v.length === 0);

export default function InfoBar({ info = [] }) {
  const valueOf = (label) => info.find((r) => r.label === label)?.value;
  const fields = FIELDS.filter((l) => filled(valueOf(l)));
  const socials = Object.keys(SOCIALS).filter((l) => filled(valueOf(l)));
  const steps = fields.length + (socials.length ? 1 : 0);
  const step = `${Math.min(60, 200 / Math.max(steps - 1, 1))}ms`;

  if (!steps) return null;

  return (
    <RetroWindow className="infobar" role="complementary" aria-label="Project info">
      {fields.length > 0 && (
        <dl className="infobar__list">
          {fields.map((label, i) => {
            const value = valueOf(label);
            const tools = Array.isArray(value);
            return (
              <div key={label} className={`infobar__row${tools ? ' infobar__row--tools' : ''}`} style={{ '--i': i, '--step': step }}>
                <dt className="infobar__label text_extraBold font_lightBlack">{label.replace('/', '/​')}</dt>
                {tools ? (
                  <dd>
                    <ul className="infobar__chips">
                      {value.map((t) => (
                        <li key={t.name} className="infobar__chip font_dm text_bold font_lightBlack">{t.name}</li>
                      ))}
                    </ul>
                  </dd>
                ) : (
                  <dd className="infobar__value font_dm text_light font_lightBlack">{value}</dd>
                )}
              </div>
            );
          })}
        </dl>
      )}

      {socials.length > 0 && (
        <div className="infobar__find" style={{ '--i': fields.length, '--step': step }}>
          <h2 className="infobar__findTitle h5_2 text_bold font_lightBlack">Find it here</h2>
          <ul className="infobar__socials">
            {socials.map((label) => (
              <li key={label}>
                <a className="infobar__social" href={valueOf(label)} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}>
                  <img src={SOCIALS[label]} alt="" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </RetroWindow>
  );
}
