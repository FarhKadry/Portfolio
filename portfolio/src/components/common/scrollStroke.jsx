import { useId } from 'react';
import './scrollStroke.css';

// "Vector 41" from the Figma home frame, baked into section coordinates
// (x = the 1280 frame, y = 0 is the top of the intro text)
const PATH =
  'M 648.3 -310.7 C 648.3 -310.7 1497.0 -471.7 1329.5 299.7 C 1162.0 1071.0 -255.9 112.3 -237.2 1456.7';

// Just the drawing — the section that uses it animates `revealRef` (the solid path inside the mask).
// The visible stroke is dashed (that's the bumpy look), so a solid copy draws in the mask
// and reveals the dashed one through it.
export default function ScrollStroke({ svgRef, revealRef }) {
  const maskId = `strokeMask${useId().replace(/[^\w-]/g, '')}`;

  return (
    <svg ref={svgRef} className="scrollStroke beneath" viewBox="0 -420 1280 1960" aria-hidden="true">
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="-400" y="-700" width="2100" height="2500">
          <path ref={revealRef} d={PATH} fill="none" stroke="white" strokeWidth="180" strokeLinecap="round" />
        </mask>
      </defs>

      <path
        className="scrollStroke__path"
        d={PATH}
        fill="none"
        strokeWidth="163.89"
        strokeLinecap="round"
        strokeDasharray="107 107"
        mask={`url(#${maskId})`}
      />
    </svg>
  );
}