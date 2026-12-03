import React, { useState } from 'react';
import { Alert } from 'react-bootstrap';
import './GoogleMaps.css';

function GoogleMaps() {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [message, setMessage] = useState('');

    // State untuk Bootstrap Alert (Success / Fail)
    const [alertInfo, setAlertInfo] = useState({
        show: false,
        variant: '',
        text: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phonePattern = /^[0-9+\-\s]{8,15}$/;

        // 1. Cek semua kolom wajib diisi
        if (!fullName.trim() || !email.trim() || !phone.trim() || !message.trim()) {
            setAlertInfo({
                show: true,
                variant: 'danger',
                text: 'Pesan gagal dikirim! Semua kolom input wajib diisi.'
            });
            return;
        }

        // 2. Cek kesesuaian tipe Email
        if (!emailPattern.test(email)) {
            setAlertInfo({
                show: true,
                variant: 'danger',
                text: 'Pesan gagal dikirim! Format Email Address tidak sesuai.'
            });
            return;
        }

        // 3. Cek kesesuaian tipe Phone Number
        if (!phonePattern.test(phone)) {
            setAlertInfo({
                show: true,
                variant: 'danger',
                text: 'Pesan gagal dikirim! Phone Number harus berupa angka (8-15 digit).'
            });
            return;
        }

        // Jika semua valid -> Munculkan Bootstrap Alert Success
        setAlertInfo({
            show: true,
            variant: 'success',
            text: 'Pesan Anda telah berhasil dikirim!'
        });

        // Kosongkan input setelah berhasil
        setFullName('');
        setEmail('');
        setPhone('');
        setMessage('');
    };

    return (
        <section className="py-5 gmaps-section" id="contact">
            <div className="container">
                <h2 className="text-center mb-4 gmaps-heading">
                    Our Location
                </h2>

                <div className="card shadow-sm gmaps-card">
                    <div className="card-body p-4 p-md-5">
                        <h5 className="card-title mb-3 gmaps-location-title">
                            Las Vegas Marina
                        </h5>
                        <iframe
                            src="https://maps.google.com/maps?q=Las%20Vegas%20Marina&t=&z=13&ie=UTF8&iwloc=&output=embed"
                            width="100%"
                            height="400"
                            className="gmaps-frame"
                            loading="lazy"
                            allowFullScreen
                            title="Our Location"
                        ></iframe>

                        <hr className="my-4 gmaps-divider" />

                        <h5 className="mb-3 gmaps-form-heading">Send us a message</h5>

                        {/* Bootstrap Alert untuk Konfirmasi Sukses / Gagal */}
                        {alertInfo.show && (
                            <Alert
                                variant={alertInfo.variant}
                                onClose={() => setAlertInfo({ ...alertInfo, show: false })}
                                dismissible
                            >
                                {alertInfo.text}
                            </Alert>
                        )}

                        <form onSubmit={handleSubmit} noValidate>
                            <div className="mb-3">
                                <label className="form-label gmaps-label">
                                    Full Name
                                </label>
                                <input
                                    type="text"
                                    className="form-control gmaps-control"
                                    placeholder="Enter your full name"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label gmaps-label">
                                    Email Address
                                </label>
                                <input
                                    type="email"
                                    className="form-control gmaps-control"
                                    placeholder="Enter your email address"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label gmaps-label">
                                    Phone Number
                                </label>
                                <input
                                    type="tel"
                                    className="form-control gmaps-control"
                                    placeholder="Enter your phone number"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="mb-4">
                                <label className="form-label gmaps-label">
                                    Message
                                </label>
                                <textarea
                                    className="form-control gmaps-control"
                                    rows="4"
                                    placeholder="Enter your message"
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    required
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary w-100 gmaps-btn"
                            >
                                Send Message
                            </button>
                        </form>

                    </div>
                </div>
            </div>
        </section>
    );
}

export default GoogleMaps;