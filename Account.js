import React from "react";
import { Button, Modal, Form } from "react-bootstrap";

function Account({ show, handleClose }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Account Created Successfully!");
    handleClose();
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton className="bg-primary text-white">
        <Modal.Title>
          <span className="text-warning">Create Account</span>
        </Modal.Title>
      </Modal.Header>

      <Modal.Body
        className="text-white p-4"
        style={{ backgroundColor: "#6f00ff" }}
      >
        
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Name</Form.Label>
            <Form.Control
              type="text"
              placeholder=""
              required
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
             type="text"
              placeholder=""
              required
            />
            </Form.Group>
             <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
             type="password"
              placeholder=""
              required
            />
          </Form.Group>
          <Button variant="light" type="submit">
            Create Account
          </Button>
        </Form>
      </Modal.Body>
    </Modal>
  );
}

export default Account;
