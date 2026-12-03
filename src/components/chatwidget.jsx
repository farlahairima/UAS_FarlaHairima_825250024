import React, { useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import './chatwidget.css';

function ChatWidget() {
  const [isHovered, setIsHovered] = useState(false);
  const [showModal, setShowModal] = useState(false);

  //state buat input form
  const [nama, setNama] = useState('');
  const [email, setEmail] = useState('');
  const [pesan, setPesan] = useState('');

  const handleClose = () => setShowModal(false);
  const handleShow = () => setShowModal(true);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Terima kasih ${nama}, pesan Anda berhasil dikirim!`);
    setNama('');
    setEmail('');
    setPesan('');
    handleClose();
  };

  return (
    <>
      {/* button */}
      <div className="floating-chat-wrapper">
        <button
          type="button"
          className="floating-chat-btn"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onClick={handleShow}
          aria-label="Live Chat"
        >

          {/* button yg ada efek hover nya */}
          <span className="chat-main-circle">
            {isHovered || showModal ? (
              <i className="bi bi-chat-dots-fill"></i>
            ) : (
              <i className="bi bi-chat-fill"></i>
            )}
          </span>
        </button>
      </div>

      {/* modal bootsrap klo widget di klik */}
      <Modal show={showModal} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title className="fs-5 fw-semibold text-dark">
            Silahkan berikan pesan disini!
          </Modal.Title>
        </Modal.Header>

        <Form onSubmit={handleSubmit}>
          <Modal.Body className="text-start">
            {/* input nama */}
            <Form.Group className="mb-3" controlId="chatFormNama">
              <Form.Label>Nama</Form.Label>
              <Form.Control
                type="text"
                placeholder="Masukkan nama Anda"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                required
              />
            </Form.Group>

            {/* input email */}
            <Form.Group className="mb-3" controlId="chatFormEmail">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="nama@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </Form.Group>

            {/* input pesan */}
            <Form.Group className="mb-2" controlId="chatFormPesan">
              <Form.Label>Isi Pesan</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Tuliskan pesan Anda di sini..."
                value={pesan}
                onChange={(e) => setPesan(e.target.value)}
                required
              />
            </Form.Group>
          </Modal.Body>

          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Batal
            </Button>
            <Button variant="primary" type="submit">
              Kirim Pesan
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </>
  );
}

export default ChatWidget;