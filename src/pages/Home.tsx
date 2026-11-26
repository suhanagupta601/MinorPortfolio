export default function Home() {
  return (
    <section id="top" className="home">
      <div className="home__stage">
        <h1 className="home__name home__name--first">Suhana</h1>

        <div className="home__arch-wrap">
          <div className="home__arch-frame">
            {/* The text rides an invisible arc that mirrors the photo's curve. */}
            <svg className="home__greeting" viewBox="0 0 290 170" role="img">
              <title>Welcome! My name is</title>
              <defs>
                <path id="arch-curve" fill="none" d="M 0 165 A 145 145 0 0 1 290 165" />
              </defs>
              <text textAnchor="middle">
                <textPath href="#arch-curve" startOffset="50%">
                  Welcome! My name is
                </textPath>
              </text>
            </svg>

            <img className="home__arch" src="/home_page_picture.jpg" alt="home_page_picture" />
          </div>
        </div>

        <p className="home__name home__name--last">Gupta</p>
      </div>

      <p className="home__intro">
        Third year Computer science and Mathematics with a minor in Global Fashion at Northeastern University
      </p>

      <div className="home__actions">
        <a href="#projects" className="button">View projects</a>
        <a href="#contact" className="text-link">Get in touch</a>
      </div>
    </section>
  );
}