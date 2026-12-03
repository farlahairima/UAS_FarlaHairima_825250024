import React from 'react';
import './aboutTwo.css';

function AboutTwo() {
  return (
    <section className="about-two-section" id="about-two">
      <div className="container">
        
        {/* baris atas  */}
        <div className="row align-items-center g-5">
          
          {/* baris kiri */}
          <div className="col-lg-7">
            <div className="row align-items-center g-4 mb-4">
              <div className="col-md-6">
                <div className="about-two-img-box">
                  <img 
                    src="/images/about-thumb2.png" 
                    alt="Sailing Agency" 
                    className="about-two-img"
                  />
                </div>
              </div>

              {/* subtitle, title n button play */}
              <div className="col-md-6 text-start">
                <div className="about-two-subtitle">
                  <span>Who We Are</span>
                  <span className="subtitle-line"></span>
                </div>
                
                <h2 className="about-two-title">
                  Welcome to Sailing! Best Water Sports Agency in Thailand.
                </h2>

                {/* button play yg putus2 */}
                <div className="about-two-play-wrapper">
                  <a href="#video" className="about-two-play-btn">
                    <span className="play-inner-circle">Play</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="about-two-bottom-text text-start">
              <p className="dropcap-paragraph">
                <span className="dropcap-letter">E</span>
                Yachts are places of entertainment, discovery and relaxation. Yacht rentals here adventure of a lifetime awaits you on control tomorrow with Floaty stablished in 1999 power choiceand when nothing prevents being able nkinG.
              </p>

              <a href="#about" className="more-about-link">
                More About Us <i className="bi bi-arrow-right"></i>
              </a>
            </div>
          </div>

          {/* bagian kanan book activities */}
          <div className="col-lg-5">
            <div className="book-activities-outer">
              <div className="book-activities-card">
                <h3 className="book-activities-title">Book For Activities</h3>
                
                <form onSubmit={(e) => e.preventDefault()}>
                  <div className="mb-4">
                    <select className="form-select activities-select" defaultValue="boat-meters">
                      <option value="boat-meters">Boat Meters</option>
                      <option value="saab">Saab</option>
                      <option value="opel">Opel</option>
                      <option value="audi">Audi</option>
                    </select>
                  </div>

                  <button type="submit" className="btn-start-booking">
                    Start Booking
                  </button>
                </form>
              </div>
            </div>
          </div>

        </div>

        {/* baris bawah book for activities */}
        <div className="three-cards-container">
          <div className="row g-4">
            {[1, 2, 3].map((item) => (
              <div className="col-lg-4 col-md-6" key={item}>
                <div className="book-activities-card grid-booking-card">
                  <h3 className="book-activities-title">Book For Activities</h3>
                  
                  <form onSubmit={(e) => e.preventDefault()}>
                    <div className="mb-4">
                      <select className="form-select activities-select" defaultValue="boat-meters">
                        <option value="boat-meters">Boat Meters</option>
                        <option value="saab">Saab</option>
                        <option value="opel">Opel</option>
                        <option value="audi">Audi</option>
                      </select>
                    </div>

                    <button type="submit" className="btn-start-booking">
                      Start Booking
                    </button>
                  </form>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

export default AboutTwo;