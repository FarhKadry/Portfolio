import { useState } from 'react';
import { playSound } from '../../utils/sounds';
import './faqKeyboard.css';

// Layers exported from the Figma FAQ frame ("image 109 [Vectorized]").
import base from '../../assets/faqKeyboard/base.svg';
import capF from '../../assets/faqKeyboard/cap-f.svg';
import capQ from '../../assets/faqKeyboard/cap-q.svg';
import capA from '../../assets/faqKeyboard/cap-a.svg';
import capSmile from '../../assets/faqKeyboard/cap-smile.svg';
import bodyF from '../../assets/faqKeyboard/body-f.svg';
import bodyQ from '../../assets/faqKeyboard/body-q.svg';
import bodyA from '../../assets/faqKeyboard/body-a.svg';
import bodySmile from '../../assets/faqKeyboard/body-smile.svg';
import shadeL from '../../assets/faqKeyboard/shade-l.svg';
import shadeR from '../../assets/faqKeyboard/shade-r.svg';
import letterF from '../../assets/faqKeyboard/letter-f.svg';
import letterQ from '../../assets/faqKeyboard/letter-q.svg';
import letterA from '../../assets/faqKeyboard/letter-a.svg';
import smiley from '../../assets/faqKeyboard/smiley.svg';
import rimBottom from '../../assets/faqKeyboard/rim-bottom.svg';
import rimTop from '../../assets/faqKeyboard/rim-top.svg';

// Every layer is placed in % of the 800 × 497 illustration, so the whole thing
// scales from the wrapper's width. [left, top, width, height]
const box = ([l, t, w, h]) => ({ left: `${l}%`, top: `${t}%`, width: `${w}%`, height: `${h}%` });

// Figma stacking order; the smiley key is pulled out below so it can move
const LAYERS = [
  [base, [3.45, 0.53, 93.01, 99.37]],
  [capF, [32.59, 0.87, 34.53, 31.87]],
  [capQ, [9.66, 22.3, 34.55, 31.92]],
  [capA, [55.72, 22.29, 34.44, 31.94]],
  [bodyQ, [7.63, 39.02, 38.48, 30.43]],
  [bodyA, [53.82, 39.03, 38.5, 30.43]],
  [bodyF, [30.76, 17.65, 38.21, 27.75]],
  [shadeL, [28.52, 19.48, 3.03, 4.01]],
  [shadeR, [68.18, 19.47, 2.95, 4.16]],
  [letterF, [38.58, 5.04, 23.52, 17.29]],
  [letterQ, [16.58, 26.12, 17.73, 21.89]],
  [letterA, [64.02, 28.93, 15.89, 19.41]],
];

const RIMS = [
  [rimBottom, [3.67, 50.29, 92.51, 49.37]],
  [rimTop, [3.71, 40.86, 92.42, 50.31]],
];

const Layer = ({ src, pos }) => (
  <img className="faqKb__layer" src={src} style={box(pos)} alt="" draggable="false" />
);

export default function FaqKeyboard({ onPress, className = '' }) {
  const [hover, setHover] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [pops, setPops] = useState(0); // bumps on each press to replay the face pop

  const press = () => {
    setPressed(true);
    playSound('click', { vary: true });
  };

  const release = () => {
    if (!pressed) return;
    setPressed(false);
    setPops((p) => p + 1);
  };

  return (
    <div className={`faqKb ${hover ? 'faqKb--hover' : ''} ${pressed ? 'faqKb--pressed' : ''} ${className}`}>
      {LAYERS.map(([src, pos], i) => (
        <Layer key={i} src={src} pos={pos} />
      ))}

      {/* smiley key: cap + body + face move together */}
      <div className="faqKb__smileKey">
        <div className="faqKb__nudge">
          <Layer src={capSmile} pos={[32.8, 43.97, 34.45, 31.87]} />
          <Layer src={bodySmile} pos={[30.26, 60.63, 39.49, 25.91]} />
          <div className="faqKb__face" style={box([36.69, 45.49, 26.2, 27.44])}>
            <img
              key={pops}
              className={`faqKb__faceImg ${pops ? 'faqKb__faceImg--pop' : ''}`}
              src={smiley}
              alt=""
              draggable="false"
            />
          </div>
        </div>
      </div>

      {RIMS.map(([src, pos], i) => (
        <Layer key={i} src={src} pos={pos} />
      ))}

      {/* invisible hit area over the smiley key */}
      <button
        type="button"
        className="faqKb__hit"
        style={box([30.26, 43.97, 39.49, 42.57])}
        aria-label="Surprise me with a question"
        onPointerEnter={() => {
          setHover(true);
          playSound('click', { volume: 0.4, vary: true });
        }}
        onPointerLeave={() => {
          setHover(false);
          setPressed(false);
        }}
        onPointerDown={press}
        onPointerUp={release}
        onKeyDown={(e) => {
          if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) press();
        }}
        onKeyUp={release}
        onClick={() => onPress?.()}
      />
    </div>
  );
}
