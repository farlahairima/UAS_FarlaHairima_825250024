import React from 'react';
import './offer.css';

function Offer() {
  return (
    <section className="offer-section">
      <div className="container">
        <div className="row justify-content-end align-items-center">
          <div className="col-lg-6 col-md-8">
            <div className="offer-card">
              <h2 className="offer-title">Welcome!</h2>
              <p className="offer-description">
                We charter professionally crewed, luxury yachts throughout the Caribbean from the British Virgin Islands (BVI) to the Grenadines!
              </p>
              <a href="#special-offers" className="offer-button">
                View Special Offers
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Offer;