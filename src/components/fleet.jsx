import React from 'react';
import './fleet.css';

function Fleet({ variant = 'home' }) {
  // data Home 
  const yachts = [
    {
      id: 1,
      name: 'Aperahama Yacht',
      image: '/images/goods-thumb1.png',
      rating: '5.00',
      price: '$10 - $300',
    },
    {
      id: 2,
      name: 'Pershing 2023 Yacht',
      image: '/images/goods-thumb2.png',
      rating: '5.00',
      price: '$10 - $300',
    },
    {
      id: 3,
      name: 'Parahita Yacht',
      image: '/images/goods-thumb3.png',
      rating: '5.00',
      price: '$10 - $300',
    },
  ];

  // data Home Two
  const yachtsHomeTwo = [
    {
      id: 1,
      location: 'CENTRAL CROATIA',
      rating: '4.5/5',
      name: 'Boats De La Presquille',
      specs: '12 Guests . 6 Beds . 2 Cabins . 1 Bathroom',
      price: '$7500 / week',
      image: '/images/fleet1.png',
    },
    {
      id: 2,
      location: 'New York USA',
      rating: '4.5/5',
      name: 'Aquavita Boats',
      specs: '12 Guests . 6 Beds . 2 Cabins . 1 Bathroom',
      price: '$8500 / week',
      image: '/images/fleet2.png',
    },
    {
      id: 3,
      location: 'CENTRAL CROATIA',
      rating: '4.5/5',
      name: 'Axioma Boats',
      specs: '12 Guests . 6 Beds . 2 Cabins . 1 Bathroom',
      price: '$7200 / week',
      image: '/images/fleet3.png',
    },
    {
      id: 4,
      location: 'New York USA',
      rating: '4.5/5',
      name: 'Alphas Yacht',
      specs: '12 Guests . 6 Beds . 2 Cabins . 1 Bathroom',
      price: '$7600 / week',
      image: '/images/fleet4.png',
    },
    {
      id: 5,
      location: 'CENTRAL CROATIA',
      rating: '4.5/5',
      name: 'Turners Yacht',
      specs: '12 Guests . 6 Beds . 2 Cabins . 1 Bathroom',
      price: '$6400 / week',
      image: '/images/fleet5.png',
    },
    {
      id: 6,
      location: 'New York USA',
      rating: '4.5/5',
      name: 'Bali Seagull',
      specs: '12 Guests . 6 Beds . 2 Cabins . 1 Bathroom',
      price: '$7100 / week',
      image: '/images/fleet6.png',
    },
  ];

  // data Our Yachts
  const yachtsOurYachts = [
    {
      id: 1,
      location: 'CENTRAL CROATIA',
      rating: '4.5/5',
      name: 'Manhattan Sky Tour',
      specs: '12 Guests . 6 Beds . 2 Cabins . 1 Bathroom',
      price: '$7500 / week',
      image: '/images/blogs-thumb3.png',
    },
    {
      id: 2,
      location: 'CENTRAL CROATIA',
      rating: '4.5/5',
      name: 'Rock, Mexico',
      specs: '12 Guests . 6 Beds . 2 Cabins . 1 Bathroom',
      price: '$7500 / week',
      image: '/images/blogs-thumb4.png',
    },
    {
      id: 3,
      location: 'CENTRAL CROATIA',
      rating: '4.5/5',
      name: 'Seine River Eveningo',
      specs: '12 Guests . 6 Beds . 2 Cabins . 1 Bathroom',
      price: '$7500 / week',
      image: '/images/tours-thumb1.png',
    },
    {
      id: 4,
      location: 'CENTRAL CROATIA',
      rating: '4.5/5',
      name: 'Manhattan Sky Tourr',
      specs: '12 Guests . 6 Beds . 2 Cabins . 1 Bathroom',
      price: '$7500 / week',
      image: '/images/blogs-thumb2.png',
    },
    {
      id: 5,
      location: 'CENTRAL CROATIA',
      rating: '4.5/5',
      name: 'Tour in New Yorko',
      specs: '12 Guests . 6 Beds . 2 Cabins . 1 Bathroom',
      price: '$7500 / week',
      image: '/images/blogs-thumb5-1.png',
    },
    {
      id: 6,
      location: 'CENTRAL CROATIA',
      rating: '4.5/5',
      name: 'Rome, Italy',
      specs: '12 Guests . 6 Beds . 2 Cabins . 1 Bathroom',
      price: '$7500 / week',
      image: '/images/blogs-thumb6.png',
    },
  ];

  // tampilan Our Yachts (3 kolom x 2 baris)
  if (variant === 'our-yachts') {
    return (
      <section className="our-yachts-section" id="fleet">
        <div className="container">
          <div className="our-yachts-box">
            <div className="row g-4">
              {yachtsOurYachts.map((yacht) => (
                <div className="col-lg-4 col-md-6" key={yacht.id}>
                  <div className="oy-card">
                    <div className="oy-img-wrapper">
                      <img
                        src={yacht.image}
                        alt={yacht.name}
                        className="oy-img"
                      />
                      <span className="oy-star-badge">
                        <i className="bi bi-star-fill"></i>
                      </span>
                    </div>

                    <div className="oy-body">
                      <div className="oy-meta">
                        <span className="oy-location">{yacht.location}</span>
                        <span className="oy-rating">{yacht.rating}</span>
                      </div>

                      <h4 className="oy-name">{yacht.name}</h4>
                      <p className="oy-specs">{yacht.specs}</p>

                      <div className="oy-price">{yacht.price}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // tampilan Home Two
  if (variant === 'home-two') {
    return (
      <section className="fleet-two-section" id="fleet">
        <div className="container">
          {/* header section */}
          <div className="fleet-header text-center">
            <div className="fleet-subtitle">
              <span className="fleet-line">
                <i className="dash"></i>
                <i className="solid"></i>
              </span>
              <span className="fleet-script">Book Today</span>
              <span className="fleet-line">
                <i className="solid"></i>
                <i className="dash"></i>
              </span>
            </div>
            <h2 className="fleet-title">Yacht &amp; Boats For All Seasons</h2>
          </div>

          {/* grid 2 kolom x 3 baris */}
          <div className="row g-4 justify-content-center">
            {yachtsHomeTwo.map((yacht) => (
              <div className="col-lg-6" key={yacht.id}>
                <div className="fleet-two-card">
                  <div className="fleet-two-img-wrapper">
                    <img
                      src={yacht.image}
                      alt={yacht.name}
                      className="fleet-two-img"
                    />
                    <button
                      type="button"
                      className="fleet-wishlist-btn"
                      aria-label="Add to wishlist"
                    >
                      <i className="bi bi-heart"></i>
                    </button>
                  </div>

                  {/* bagian kanan: detail info n button book now */}
                  <div className="fleet-two-body">
                    <div className="fleet-two-meta">
                      <span className="fleet-location">{yacht.location}</span>
                      <span className="fleet-rating">
                        <i className="bi bi-star-fill"></i> {yacht.rating}
                      </span>
                    </div>

                    <h4 className="fleet-two-name">{yacht.name}</h4>
                    <p className="fleet-two-specs">{yacht.specs}</p>

                    <div className="fleet-two-footer">
                      <span className="fleet-two-price">{yacht.price}</span>
                      <a href="#book" className="fleet-book-now-btn">
                        Book Now
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // tampilan Home
  return (
    <section className="fleet-section" id="fleet">
      <div className="container">
        {/* header section */}
        <div className="fleet-header text-center">
          <div className="fleet-subtitle">
            <span className="fleet-line">
              <i className="dash"></i>
              <i className="solid"></i>
            </span>
            <span className="fleet-script">For Sale & Rent</span>
            <span className="fleet-line">
              <i className="solid"></i>
              <i className="dash"></i>
            </span>
          </div>
          <h2 className="fleet-title">Fleet of Luxury Boats</h2>
        </div>

        {/* yacht grid */}
        <div className="row g-4">
          {yachts.map((yacht) => (
            <div className="col-lg-4 col-md-6" key={yacht.id}>
              <div className="yacht-card">
                <div className="yacht-image-wrapper">
                  <img
                    src={yacht.image}
                    alt={yacht.name}
                    className="yacht-image"
                  />
                </div>

                <div className="yacht-content">
                  <h3 className="yacht-name">{yacht.name}</h3>

                  <div className="yacht-rating">
                    <span className="stars">★★★★★</span>
                    <span className="rating-text">({yacht.rating} Rating)</span>
                  </div>

                  <div className="yacht-footer">
                    <div className="yacht-price">
                      <span className="price-label">From</span>
                      <span className="price-value">{yacht.price}</span>
                    </div>

                    <a href="#book" className="book-button">
                      Book Now <i className="bi bi-arrow-right"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* view all button */}
        <div className="text-center mt-5">
          <a href="#all-yachts" className="view-all-button">
            View All Yachts
          </a>
        </div>
      </div>
    </section>
  );
}

export default Fleet;