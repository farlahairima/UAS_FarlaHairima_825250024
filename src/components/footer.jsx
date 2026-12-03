import React from 'react';
import './footer.css';

function Footer() {
  return (
    <footer className="footer-section">
      <div className="container">
        
        {/* main footer content */}
        <div className="row g-4 footer-content">
          
          {/* column 1: brand info n social icons */}
          <div className="col-lg-3 col-md-6 col-12 footer-col-1">
            <div className="footer-logo mb-3">
              <img src="/images/logo3.png" alt="TripZap" className="logo-img" />
            </div>
            <p className="footer-about-text">
              Lorem ipsum dolor sit amet, consec tetur elit eiusmod tempor incididunt labore dolore magna aliqua consec tetur adipis cing elite
            </p>
            <div className="footer-socials">
              <a href="#facebook" className="social-circle"><i className="bi bi-facebook"></i></a>
              <a href="#pinterest" className="social-circle"><i className="bi bi-pinterest"></i></a>
              <a href="#instagram" className="social-circle"><i className="bi bi-instagram"></i></a>
              <a href="#linkedin" className="social-circle"><i className="bi bi-linkedin"></i></a>
            </div>
          </div>

          {/* quicklinks */}
          <div className="col-lg-3 col-md-6 col-12 footer-col-2">
            <h3 className="footer-title">Quicklinks</h3>
            <ul className="footer-links">
              <li><a href="#home">Home</a></li>
              <li><a href="#fleet">Yesht Rent</a></li>
              <li><a href="#destinations">Destination</a></li>
              <li><a href="#pages">Pages</a></li>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          {/* get in touch */}
          <div className="col-lg-3 col-md-6 col-12 footer-col-3">
            <h3 className="footer-title">Get In Touch</h3>
            
            <div className="contact-list">
              <div className="contact-item">
                <i className="bi bi-geo-alt contact-icon"></i>
                <div className="contact-text">
                  <span className="contact-label">Location:</span>
                  <p className="contact-value">2976 Sunrise Avenue, Las Vegas</p>
                </div>
              </div>

              <div className="contact-item">
                <i className="bi bi-envelope contact-icon"></i>
                <div className="contact-text">
                  <span className="contact-label">Email:</span>
                  <p className="contact-value">example@mail.com</p>
                </div>
              </div>

              <div className="contact-item">
                <i className="bi bi-telephone contact-icon"></i>
                <div className="contact-text">
                  <span className="contact-label">Phone:</span>
                  <p className="contact-value">+8 91230 456 789</p>
                </div>
              </div>
            </div>
          </div>

          {/* gallery grid */}
          <div className="col-lg-3 col-md-6 col-12 footer-col-4">
            <h3 className="footer-title">Gallery</h3>
            <div className="footer-gallery">
              <div className="gallery-item">
                <img src="/images/Blog_1.jpg" alt="Gallery 1" />
              </div>
              <div className="gallery-item">
                <img src="/images/Blog_3.jpg" alt="Gallery 2" />
              </div>
              <div className="gallery-item">
                <img src="/images/Blog_4.jpg" alt="Gallery 3" />
              </div>
              <div className="gallery-item">
                <img src="/images/Blog_2.jpg" alt="Gallery 4" />
              </div>
            </div>
          </div>

        </div>

        {/* bottom copyright bar */}
        <div className="footer-bottom">
          <p className="copyright-text">
            Boat Trip @2025. Boat All Rights Reserved By <span className="highlight-author">Dream IT</span>
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;