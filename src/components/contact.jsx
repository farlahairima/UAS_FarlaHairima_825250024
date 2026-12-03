import React, { useState } from 'react';
import { Alert } from 'react-bootstrap';
import './contact.css';

function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [alertInfo, setAlertInfo] = useState({
    show: false,
    variant: '',
    text: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setAlertInfo({
        show: true,
        variant: 'danger',
        text: 'Please fill in all required fields before submitting.',
      });
      return;
    }

    if (!emailPattern.test(email)) {
      setAlertInfo({
        show: true,
        variant: 'danger',
        text: 'Please enter a valid email address.',
      });
      return;
    }

    setAlertInfo({
      show: true,
      variant: 'success',
      text: 'Thank you! Your message has been sent successfully.',
    });

    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <section className="contact-page-section" id="contact">
      <div className="container">
        {/* Header Section */}
        <div className="contact-page-header text-center">
          <div className="contact-page-subtitle">
            <span className="contact-page-line">
              <i className="dash"></i>
              <i className="solid"></i>
            </span>
            <span className="contact-page-script">Contact</span>
            <span className="contact-page-line">
              <i className="solid"></i>
              <i className="dash"></i>
            </span>
          </div>
          <h2 className="contact-page-title">Send Your Message</h2>
        </div>

        {/* Grid 2 Kolom: Kiri Contact Form, Kanan Google Maps London Eye */}
        <div className="row g-4 align-items-start">
          {/* Kolom Kiri */}
          <div className="col-lg-6">
            <div className="contact-form-wrapper">
              <h3 className="contact-form-heading">Contact form</h3>

              {alertInfo.show && (
                <Alert
                  variant={alertInfo.variant}
                  onClose={() => setAlertInfo({ ...alertInfo, show: false })}
                  dismissible
                  className="mb-3 text-start"
                >
                  {alertInfo.text}
                </Alert>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className="row g-3 mb-3">
                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control contact-soft-input"
                      placeholder="Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <input
                      type="email"
                      className="form-control contact-soft-input"
                      placeholder="Email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="mb-3">
                  <input
                    type="text"
                    className="form-control contact-soft-input"
                    placeholder="Subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-4">
                  <textarea
                    className="form-control contact-soft-input contact-soft-textarea"
                    rows="5"
                    placeholder="Message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="contact-pill-submit-btn">
                  Submit Message
                </button>
              </form>
            </div>
          </div>

          {/* Kolom Kanan: Google Maps London Eye */}
          <div className="col-lg-6">
            <div className="contact-map-wrapper">
              <iframe
                src="https://maps.google.com/maps?q=London%20Eye,%20Riverside%20Building,%20County%20Hall,%20Westminster%20Bridge%20Rd,%20London%20SE1%207PB,%20UK&t=&z=12&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="375"
                className="contact-london-iframe"
                loading="lazy"
                allowFullScreen
                title="London Eye Location"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;