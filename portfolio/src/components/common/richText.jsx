import { Fragment } from 'react';
import './richText.css';

const inline = (text) =>
  text.split(/(\*\*.+?\*\*)/g).map((part, i) =>
    part.length > 4 && part.startsWith('**') && part.endsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : part
  );

// Dashboard text: blank line = new paragraph, "- " lines = a list, **bold**
export default function RichText({ text = '', className = '' }) {
  return (
    <div className={`richText ${className}`}>
      {text.split(/\n{2,}/).map((chunk, i) => {
        const lines = chunk.split('\n');
        if (lines.every((l) => l.trim().startsWith('- '))) {
          return (
            <ul key={i}>
              {lines.map((l, j) => <li key={j}>{inline(l.trim().slice(2))}</li>)}
            </ul>
          );
        }
        return (
          <p key={i}>
            {lines.map((l, j) => (
              <Fragment key={j}>
                {j > 0 && <br />}
                {inline(l)}
              </Fragment>
            ))}
          </p>
        );
      })}
    </div>
  );
}
