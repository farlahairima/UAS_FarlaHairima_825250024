import React from 'react';
import './cta.css';

function Cta() {
  return (
    <section className="cta-section" id="contact-cta">
      <div className="container text-center">
        
        {/* title */}
        <h2 className="cta-title">
          Interested in Chartering <br />
          Your Yacht?
        </h2>

        {/* deskripsi */}
        <p className="cta-desc">
          If you’re already an Oyster yacht owner and considering offering for please, <br className="d-none d-md-block" />
          contact making the most of this valuable opportunity.
        </p>

        {/* button */}
        <div className="cta-btn-wrapper">
          <a href="#contact" className="cta-btn">
            Contact Manager
          </a>
        </div>

      </div>
    </section>
  );
}

export default Cta;