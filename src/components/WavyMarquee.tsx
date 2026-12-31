export const WavyMarquee = () => {
  const text =
    "AI & COMPUTER VISION  *  AUTOMATION & N8N  *  EMBEDDED AI & IOT  *  REACT & NEXT.JS  *  FULL STACK SYSTEMS  *  DIGITAL TWINS  *  ";
  const repeated = `${text}${text}${text}`;

  return (
    <div className="wavy-marquee" aria-hidden="true">
      <svg viewBox="0 0 1800 120" preserveAspectRatio="xMidYMid slice" className="wavy-svg">
        <defs>
          <path
            id="wavy-track-path"
            d="M -200 62 Q 100 18 400 62 T 1000 62 T 1600 62 T 2200 62"
          />
        </defs>
        <text className="wavy-text">
          <textPath href="#wavy-track-path" startOffset="0%">
            <animate
              attributeName="startOffset"
              from="0%"
              to="-50%"
              dur="28s"
              repeatCount="indefinite"
            />
            {repeated}
          </textPath>
        </text>
      </svg>
    </div>
  );
};
