import Toolbox from "./components/Toolbox";
import { tools } from "./tools-data";

export default function Home() {
  return (
    <div className="tool-container">
      <section className="intro">
        <div>
          <p className="eyebrow">{tools.length} FREE TOOLS / NO ACCOUNT</p>
          <h1>
            Small tools. <em>Big time saver.</em>
          </h1>
          <p>Split a PDF, shrink an image or fix messy JSON. Your files stay on your device.</p>
        </div>
        <svg viewBox="0 0 340 190" aria-hidden="true" className="papers">
          <g stroke="#192f28" strokeWidth="2.5" strokeLinejoin="round">
            <g transform="translate(48 49) rotate(-15)">
              <rect width="103" height="127" rx="9" fill="#ffab89" />
              <path d="M20 24h63M20 36h40M20 48h50" />
              <text x="10" y="103" stroke="none" fill="#192f28" fontSize="19" fontWeight="800">
                PDF
              </text>
            </g>
            <g transform="translate(196 22) rotate(14)">
              <rect width="105" height="128" rx="9" fill="#c4b5fa" />
              <circle cx="73" cy="34" r="12" fill="#fffbea" />
              <path d="m12 104 31-51 20 28 13-15 18 38Z" fill="#fffbea" />
            </g>
            <g transform="translate(116 34) rotate(-3)">
              <rect x="5" y="6" width="111" height="137" rx="9" fill="#192f28" />
              <rect width="111" height="137" rx="9" fill="#def68f" />
              <path
                d="M0 25H111M14 13h4m6 0h4m6 0h4M36 62 18 80l18 18m38-36 18 18-18 18M62 54l-15 52"
                fill="none"
                strokeWidth="5"
              />
            </g>
            <path
              d="M26 74q0 20 18 20-18 0-18 20 0-20-18-20 18 0 18-20ZM309 104q0 23 20 23-20 0-20 23 0-23-20-23 20 0 20-23Z"
              fill="#ffda6a"
            />
          </g>
        </svg>
      </section>
      <Toolbox />
    </div>
  );
}
