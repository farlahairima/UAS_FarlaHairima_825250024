import './about.css';

function About() {
  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="row align-items-center">

          {/* About Image */}
          <div className="col-lg-6 about-image-column">
            <div className="about-image-wrapper">
              <div className="about-image-accent"></div>
              <img
                src="/images/about-thumb.png"
                alt="Yacht Captain"
                className="about-image"
              />
            </div>
          </div>

          {/* About Content */}
          <div className="col-lg-6 about-content-column">
            <div className="about-subtitle">
              <span className="about-line">
                <i className="dash"></i>
                <i className="solid"></i>
              </span>
              <span className="about-script">About Us</span>
              <span className="about-line about-line-right">
                <i className="solid"></i>
                <i className="dash"></i>
              </span>
            </div>

            <h2 className="about-title">
              Welcome to Amanus, the best yachting platform
            </h2>

            <p className="about-description">
              Dimply dummy text of the printing and typesetting industry.
              Lorem Ipsum has been the industry's standard dummy text ever
              since thewhen printer took this galleywhen an unknown printer took.
            </p>

            <div className="about-features">

              {/* Feature 1 */}
              <div className="about-feature-item">
                <div className="feature-icon">
                  <i className="bi bi-arrow-right"></i>
                </div>
                <div className="feature-text">
                  <h4>Exciting Places</h4>
                  <p>
                    Lorem ipsum scelerisque molestie id molestie magna etiam
                    sollicitudin tempus consectetur conubia, the nunc.
                  </p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="about-feature-item">
                <div className="feature-icon">
                  <i className="bi bi-arrow-right"></i>
                </div>
                <div className="feature-text">
                  <h4>Different Yachts</h4>
                  <p>
                    Lorem ipsum scelerisque molestie id molestie magna etiam
                    sollicitudin tempus consectetur conubia, the nunc.
                  </p>
                </div>
              </div>

            </div>

            <a href="#fleet" className="about-button">
              View More
              <i className="bi bi-arrow-right"></i>
            </a>

          </div>
        </div>
      </div>
    </section>
  );
}

export default About;