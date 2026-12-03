import { useState } from 'react';
import './testimonials.css';

function Testimonials({ variant }) {
  const [activeSlide, setActiveSlide] = useState(0);

  // data Home
  const testimonialsHomeOne = [
    {
      id: 1,
      name: 'Rakib Roni',
      image: '/images/testi-thumb1.png',
      quote:
        "Your appreciation means the world to us, and we're delighted that you enjoyed your charter",
    },
    {
      id: 2,
      name: 'Lisa J. Franco',
      image: '/images/testi-thumb2.png',
      quote:
        "Your appreciation means the world to us, and we're delighted that you enjoyed your charter",
    },
    {
      id: 3,
      name: 'Mydul Islam',
      image: '/images/testi-thumb3.png',
      quote:
        "Your appreciation means the world to us, and we're delighted that you enjoyed your charter",
    },
  ];

  // data Home Two
  const slidesHomeTwo = [
    [
      {
        id: 1,
        name: 'Maydul Islam',
        role: 'Nov 2022, Charter Sailboat',
        image: '/images/testi02.png',
        quote:
          '"Thanks to Floaty\'s bookings attitudes durings charter week, we had amazing The Saronic Islands.Floaty makes uss Week a one-time I first rented a yacht Langong in 1999..."',
      },
      {
        id: 2,
        name: 'Mariya Soniya',
        role: 'Nov 2022, Charter Sailboat',
        image: '/images/testi01.png',
        quote:
          '"Thanks to Floaty\'s bookings attitudes durings charter week, we had amazing The Saronic Islands.Floaty makes uss Week a one-time I first rented a yacht Langong in 1999..."',
      },
    ],
    [
      {
        id: 3,
        name: 'Mariya Soniya',
        role: 'Nov 2022, Charter Sailboat',
        image: '/images/testi01.png',
        quote:
          '"Thanks to Floaty\'s bookings attitudes durings charter week, we had amazing The Saronic Islands.Floaty makes uss Week a one-time I first rented a yacht Langong in 1999..."',
      },
      {
        id: 4,
        name: 'Maydul Islam',
        role: 'Nov 2022, Charter Sailboat',
        image: '/images/testi02.png',
        quote:
          '"Thanks to Floaty\'s bookings attitudes durings charter week, we had amazing The Saronic Islands.Floaty makes uss Week a one-time I first rented a yacht Langong in 1999..."',
      },
    ],
  ];

  if (variant === 'home-two') {
    return (
      <section
        className="testimonials-two-section"
        id="testimonials"
        style={{ backgroundImage: "url('/images/testi-bg2.jpg')" }}
      >
        <div className="testimonials-two-overlay">
          <div className="container">
            <div className="testi-two-header text-center">
              <div className="testi-two-subtitle">
                <span className="testi-line">
                  <i className="dash"></i>
                  <i className="solid"></i>
                </span>
                <span className="testi-script">Testimonial</span>
                <span className="testi-line">
                  <i className="solid"></i>
                  <i className="dash"></i>
                </span>
              </div>
              <h2 className="testi-two-title">What Are Customer Says?</h2>
            </div>

            <div className="row g-4 justify-content-center">
              {slidesHomeTwo[activeSlide].map((item) => (
                <div className="col-lg-6" key={item.id}>
                  <div className="testi-two-card">
                    <div className="testi-two-left">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="testi-two-avatar"
                      />
                      <div className="testi-two-stars">
                        <i className="bi bi-star-fill"></i>
                        <i className="bi bi-star-fill"></i>
                        <i className="bi bi-star-fill"></i>
                        <i className="bi bi-star-fill"></i>
                        <i className="bi bi-star-fill"></i>
                      </div>
                    </div>

                    <div className="testi-two-right">
                      <p className="testi-two-quote">{item.quote}</p>
                      <h4 className="testi-two-name">{item.name}</h4>
                      <span className="testi-two-role">{item.role}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="testi-two-dots">
              {slidesHomeTwo.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Slide ${idx + 1}`}
                  className={`testi-dot ${activeSlide === idx ? 'active' : ''}`}
                  onClick={() => setActiveSlide(idx)}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  //Home
  return (
    <section
      className="testimonials-section"
      id="testimonials"
      style={{ backgroundImage: "url('/images/testi-bg.jpg')" }}
    >
      <div className="testimonials-overlay">
        <div className="container">
          <div className="testi-header text-center">
            <div className="testi-two-subtitle">
              <span className="testi-line">
                <i className="dash"></i>
                <i className="solid"></i>
              </span>
              <span className="testi-script">Testimonials</span>
              <span className="testi-line">
                <i className="solid"></i>
                <i className="dash"></i>
              </span>
            </div>
            <h2 className="testi-two-title">The Best Days Are Spent</h2>
          </div>

          <div className="row g-4 justify-content-center">
            {testimonialsHomeOne.map((item) => (
              <div className="col-lg-4 col-md-6" key={item.id}>
                <div className="testi-one-item text-center">
                  <p className="testi-one-quote">{item.quote}</p>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="testi-one-avatar"
                  />
                  <h4 className="testi-one-name">{item.name}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;