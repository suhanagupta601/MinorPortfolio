/* Edit the text in each <dd> below. */
export default function About() {
  return (
    <section id="about" className="page">
      <h2 className="page__title">About me</h2>

      <div className="about__body">
        <div className="about__side">
          <dl className="facts">
            <div className="facts__item">
              <dt className="facts__label">Field of Study</dt>
              <dd className="facts__value">
                Computer Science &amp; Mathematics, minor in Global Fashion
              </dd>
            </div>

            <div className="facts__item">
              <dt className="facts__label">Involved in</dt>
              <dd className="facts__value">
                Association for Computing Machinery (ACM) <span className="facts__dot" /> 
                Artistry <span className="facts__dot" /> The Fashion Society (TFS) <span className="facts__dot" /> Phi Sigma Rho
              </dd>
            </div>

            <div className="facts__item">
              <dt className="facts__label">Work in Progress</dt>
              <dd className="facts__value">An application that keeps track of the contents in your closet, including clothes, 
                accessories, seasonal items, and more. </dd>
            </div>

            <div className="facts__item">
              <dt className="facts__label">Offline Hobbies</dt>
              <dd className="facts__value">
                playing guitar & piano <span className="facts__dot" /> staying active <span className="facts__dot" /> reading
                goals <span className="facts__dot" /> traveling <span className="facts__dot" /> socializing
              </dd>
            </div>
          </dl>
        </div>

        <div className="about__letter">
          <p className="about__salutation">Dear viewer,</p>
          <p>
            Hi there! My name is Suhana Gupta, and I am a current 3rd year undergraduate student
            at Northeastern University studying Computer Science and Mathematics. I am also pursuing 
            a minor in Global Fashion.
          </p>
          <p>
            My passion is rooted in the knot between creativity and technology, taking 
            everyday tasks or items and understanding/thinking about how to optimize functionality
            and solve new problems within our community. Using what I have and continue to learn through various experiences,
            I build projects that are as interesting to looks at as they are to use as well.
          </p>
          <p>
            More so, I am drawn to collaborative environments where diverse perspectives always lead to radical
            or niche ideas. Feel free to get in touch with me to work and learn from each other!
          </p>        
          <p className="sign__off">
            - Suhana
          </p>
          </div>
      </div>
    </section>
  );
}
