import React from "react";
import { Button, Modal, Form } from "react-bootstrap";

function Contact({ show, handleClose }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Complaint added successfully!");
    handleClose();
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton className="bg-primary text-white">
        <Modal.Title>i
          Contact Us - <span className="text-warning">WayGo</span>
        </Modal.Title>
      </Modal.Header>

      <Modal.Body
        className="text-white p-4"
        style={{ backgroundColor: "#6f00ff" }}
      >
        <p><strong>Our Email:</strong> waygohelpdesk@gmail.com</p>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Phone Number</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter your phone number"
              required
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Complaint / Feedback</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              placeholder="Write your feedback here..."
              required
            />
          </Form.Group>
          <Button variant="light" type="submit">
            Add Complaint
          </Button>
        </Form>
      </Modal.Body>
    </Modal>
  );
}

export default Contact;
