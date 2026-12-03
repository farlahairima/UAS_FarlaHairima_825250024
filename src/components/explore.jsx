import React from 'react';
import './explore.css';

function Explore({ variant = 'home' }) {
  // data Home
  const services = [
    {
      id: 1,
      title: 'Yacht',
      iconClass: 'bi bi-compass',
    },
    {
      id: 2,
      title: 'Yacht Charters',
      iconClass: 'bi bi-snow',
    },
    {
      id: 3,
      title: 'Management',
      iconClass: 'bi bi-shuffle',
    },
  ];

  // data Home Two 2 foto di atas
  const galleryTop = [
    {
      id: 1,
      image: '/images/gallery-thumb1.png',
      alt: 'Relaxing on Yacht Deck',
    },
    {
      id: 2,
      image: '/images/gallery-thumb2.png',
      alt: 'Sailing Crew Rope',
    },
  ];

  // data Home Two 3 foto di bawah
  const galleryBottom = [
    {
      id: 3,
      image: '/images/gallery-thumb3.png',
      alt: 'Couple on Sailboat',
    },
    {
      id: 4,
      image: '/images/gallery-thumb4.png',
      alt: 'Boat Winch Rope',
    },
    {
      id: 5,
      image: '/images/gallery-thumb5.png',
      alt: 'Family Yacht Trip',
    },
  ];

  // tampilan home 2
  if (variant === 'home-two') {
    return (
      <section className="explore-two-section" id="explore">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              {/* header rata kiri */}
              <div className="explore-two-header text-start">
                <div className="explore-two-subtitle">
                  <span>Latest Model</span>
                  <span className="subtitle-line"></span>
                </div>
                <h2 className="explore-two-title">
                  Explore the beauty of our <br />
                  exhibition.
                </h2>
              </div>

              {/* 2 foto di baris atas */}
              <div className="row g-4 mb-4">
                {galleryTop.map((item) => (
                  <div className="col-md-6" key={item.id}>
                    <div className="exhibition-img-card exhibition-card-top">
                      <img
                        src={item.image}
                        alt={item.alt}
                        className="exhibition-img"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* baris bawah 3 foto */}
              <div className="row g-4">
                {galleryBottom.map((item) => (
                  <div className="col-md-4" key={item.id}>
                    <div className="exhibition-img-card exhibition-card-bottom">
                      <img
                        src={item.image}
                        alt={item.alt}
                        className="exhibition-img"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // tampilan Home
  return (
    <section className="explore-section">
      <div className="container">
        <div className="row">
          <div className="col-lg-6 col-md-8">
            <div className="explore-content">
              
              {/* subtitle header */}
              <div className="explore-subtitle">
                <span className="explore-line">
                  <i className="dash"></i>
                  <i className="solid"></i>
                </span>
                <span className="explore-script">Explore</span>
                <span className="explore-line">
                  <i className="solid"></i>
                  <i className="dash"></i>
                </span>
              </div>

              {/* title */}
              <h2 className="explore-main-title">What We Offer</h2>

              {/* circle items */}
              <div className="explore-circles-wrapper">
                {services.map((item) => (
                  <div className="explore-circle-item" key={item.id}>
                    <div className="circle-box">
                      <i className={item.iconClass}></i>
                    </div>
                    <p className="circle-title">{item.title}</p>
                  </div>
                ))}
              </div>

              {/* learn more button */}
              <div className="text-center mt-4">
                <a href="#learn-more" className="learn-more-btn">
                  Learn More
                </a>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Explore;