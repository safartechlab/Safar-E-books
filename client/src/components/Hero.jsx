import { useNavigate } from "react-router-dom";
import "../styles/Hero.css";
import heroImg from "../assets/images/hero-book.jpg";

const FEATURES = [
  {
    title: "AUTHOR OBSESSED",
    text: "We treat writers like humans, not content machines. Every step of the way.",
    icon: (
      <>
        <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" />
        <line x1="16" y1="8" x2="2" y2="22" />
        <line x1="17.5" y1="15" x2="9" y2="15" />
      </>
    ),
  },
  {
    title: "QUALITY PUBLISHING",
    text: "Sharp editing, covers you won’t hide in public, and production that respects your eyes.",
    icon: (
      <>
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </>
    ),
  },
  {
    title: "BOOKS THAT MATTER",
    text: "Stories that make you laugh on page four and stare at the ceiling on page forty.",
    icon: (
      <>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
  },
  {
    title: "GLOBAL REACH",
    text: "Available anywhere Wi-Fi exists—and especially useful where small talk doesn’t.",
    icon: (
      <>
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </>
    ),
  },
];

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="editorial-hero-root">
      {/* Curve used to cut the left side of the photo */}
      <svg className="svg-wave-defs" aria-hidden="true">
        <defs>
          <clipPath id="heroOrganicWave" clipPathUnits="objectBoundingBox">
            <path d="M 0.18,0 C 0.04,0.18 0.18,0.38 0.05,0.58 C -0.04,0.74 0.12,0.88 0,1 L 1,1 L 1,0 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="editorial-hero-container">
        <div className="editorial-text-col">
          <div className="editorial-tagline">
            <span className="tagline-brand">SAFAR EBOOKS</span>
            <span className="tagline-text">
              Cheaper than therapy, longer-lasting than coffee.
            </span>
          </div>

          <h1 className="editorial-headline">
            We don’t just publish books. We start{" "}
            <span className="headline-accent">arguments in your head</span>.
          </h1>

          <p className="editorial-subtext">
            SAFAR EBOOKS is home to sharp ideas, honest observations, and stories
            that refuse to behave. No recycled advice. No filler pages. Just a
            journey within.
          </p>

          <button type="button" className="editorial-btn" onClick={() => navigate("/library")}>
            START THE SAFAR &nbsp;&rarr;
          </button>
        </div>

        <div className="editorial-visual-col">
          <div className="editorial-wave-wrapper">
            <img src={heroImg} alt="Curated Book Collection" className="editorial-wave-image" />
          </div>
        </div>
      </div>

      <div className="editorial-footer-strip">
        <div className="editorial-footer-inner">
          {FEATURES.map(({ title, text, icon }) => (
            <div className="footer-feature-item" key={title}>
              <div className="f-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {icon}
                </svg>
              </div>
              <div className="f-text">
                <h6>{title}</h6>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;