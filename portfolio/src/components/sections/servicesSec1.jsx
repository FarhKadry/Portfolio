import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { supabase } from "../../utils/supabase";
import Heading from "../common/heading";
import Subheading from "../common/subheading";
import Button from "../common/button";
import ServiceCard from "../common/serviceCard";
import arrow from "../../assets/arrow.svg";
import serviceBg0 from "../../assets/serviceBg.png";
import serviceBg1 from "../../assets/serviceBg-1.png";
import serviceBg2 from "../../assets/serviceBg-2.png";
import serviceBg3 from "../../assets/serviceBg-3.png";
import servicesDiv from "../../assets/servicesDiv.png";
import star2 from "../../assets/star2.svg";
import "./../../pages/services.css";

const CARD_BGS = [serviceBg0, serviceBg1, serviceBg2, serviceBg3];
const TILTS = [-1.67, 1.32, -0.2, 1.17];

// Order: stroke draws (GSAP) → panel scales in (CSS, services.css) → titles → cards → button
const CARDS_DELAY = 2300; // ms, first card; the rest follow 120ms apart

// Figma "Vector 42" split into its dashes (107 on / 107 off), in Figma frame coordinates,
// in draw order starting under the header at the top right
const STROKE_SEGMENTS = [
  "M 1245.7 125.3 L 1234.4 132.4 L 1222.9 139.1 L 1211.1 145.5 L 1199.1 151.5 L 1187.0 157.1 L 1174.7 162.4 L 1162.3 167.4 L 1149.8 172.0",
  "M 1046.5 199.8 L 1033.4 202.2 L 1020.2 204.5 L 1007.0 206.7 L 993.8 208.6 L 980.5 210.4 L 967.3 212.1 L 954.0 213.7 L 940.7 215.1",
  "M 834.0 223.3 L 820.7 224.0 L 807.3 224.7 L 793.9 225.4 L 780.6 226.0 L 767.2 226.6 L 753.8 227.1 L 740.5 227.6 L 727.1 228.2",
  "M 620.2 232.7 L 606.9 233.3 L 593.5 234.0 L 580.1 234.8 L 566.8 235.6 L 553.5 236.5 L 540.1 237.4 L 526.8 238.4 L 513.4 239.5",
  "M 407.1 251.4 L 393.9 253.5 L 380.7 255.6 L 367.5 257.9 L 354.4 260.4 L 341.3 263.0 L 328.2 265.8 L 315.1 268.8 L 302.1 271.9",
  "M 200.4 304.7 L 188.0 309.8 L 175.8 315.3 L 163.7 320.9 L 151.7 326.9 L 139.9 333.2 L 128.2 339.7 L 116.7 346.5 L 105.4 353.6",
  "M 22.4 420.8 L 15.6 427.8 L 9.0 434.9 L 2.4 442.2 L -3.9 449.6 L -10.1 457.1 L -16.2 464.8 L -22.1 472.6 L -27.9 480.4",
];
const DASH_STEP = 214;

export default function Sec1Services() {
  const [services, setServices] = useState([]);
  const stroke = useRef(null);

  useEffect(() => {
    supabase
      .from("service")
      .select("serviceID, name, image")
      .not("image", "is", null)
      .order("serviceID")
      .then(({ data, error }) => {
        if (error) console.error("services:", error.message);
        else setServices(data);
      });
  }, []);

  // Stroke: trim each dash on in turn, driven by one eased progress value
  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const dashes = gsap.utils.toArray(".strokeSeg", stroke.current).map((el, i) => {
        const len = el.getTotalLength();
        gsap.set(el, { strokeDasharray: len, strokeDashoffset: len, autoAlpha: 0 });
        return { el, len, start: i * DASH_STEP };
      });
      const last = dashes.at(-1);
      const draw = { at: 0 };

      gsap.to(draw, {
        at: last.start + last.len,
        duration: 1.3,
        ease: "power2.inOut",
        onUpdate: () => {
          dashes.forEach(({ el, len, start }) => {
            const shown = gsap.utils.clamp(0, len, draw.at - start);
            gsap.set(el, { strokeDashoffset: len - shown, autoAlpha: shown > 0 ? 1 : 0 });
          });
        },
      });
    },
    { scope: stroke }
  );

  return (
    <section className="sec1Services">
      <div className="servicesCont">
        <svg ref={stroke} className="servicesStroke" viewBox="-7 97 1300 440" aria-hidden="true">
          {STROKE_SEGMENTS.map((d, i) => (
            <path key={i} className="strokeSeg" d={d} />
          ))}
        </svg>

        <div className="servicesClip">
          <div className="servicesPanel">
            <div className="servicesTitles">
              <Subheading as="p" className="servicesSub springIn">
                <img className="servicesSubStar" src={star2} alt="" />
                <span className="accent font_teal1">S</span>ervices
              </Subheading>
              <Heading as="h1" className="servicesHeading springIn">
                What can I
                <span className="servicesHeadingStarAnchor">
                  <img className="servicesHeadingStar springIn" src={star2} alt="" />
                </span>
                <br />
                provide you <span className="accent font_teal1">with?</span>
              </Heading>
            </div>

            <div className="servicesCards">
              <img className="servicesDiv" src={servicesDiv} alt="" />
              <div className="servicesGrid">
                {services.map((s, i) => (
                  <div
                    key={s.serviceID}
                    className="servicesCardItem springIn"
                    style={{ "--delay": `${CARDS_DELAY + i * 120}ms` }}
                  >
                    <ServiceCard
                      name={s.name}
                      image={s.image}
                      bg={CARD_BGS[i % CARD_BGS.length]}
                      tilt={TILTS[i % TILTS.length]}
                    />
                  </div>
                ))}
              </div>
            </div>

            <Button container="servicesBtn springIn" cta="Request a Service" link="/request" icon={arrow} />
          </div>
        </div>
      </div>
    </section>
  );
}
