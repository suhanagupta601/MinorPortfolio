import { NAV_LINKS } from "../data/navLinks";

export default function Home() {
  return (
    <section id="top" className="home">
      <div className="home__stage">
        <h1 className="home__name home__name--first">Suhana</h1>

        <div className="home__arch-wrap">
          <div className="home__arch-frame">
            {/* The text rides an invisible arc that mirrors the photo's curve. */}
            <svg className="home__greeting" viewBox="0 0 270 170" role="img">
              <title>Welcome! My name is</title>
              <defs>
                <path id="arch-curve" fill="none" d="M 0 165 A 135 135 0 0 1 270 165" />
              </defs>
              <text textAnchor="middle">
                <textPath href="#arch-curve" startOffset="50%">
                  Welcome! My name is
                </textPath>
              </text>
            </svg>

            <img className="home__arch" src="/pfp.jpg" alt="Portrait of Suhana Gupta" />
          </div>
        </div>

        <p className="home__name home__name--last">Gupta</p>
      </div>

      <p className="home__intro">
        A third year Computer Science and Mathematics major, minoring in Global Fashion at Northeastern University
      </p>

      {/* The section links live here instead of in the navbar. */}
      <nav className="home__links" aria-label="Sections">
        <ul>
          {NAV_LINKS.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`}>
                <span className="home__links-num">{link.num}</span>
                <span className="home__links-word">{link.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}