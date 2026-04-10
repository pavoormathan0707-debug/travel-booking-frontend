import React from "react";
import { Button, Modal, Form } from "react-bootstrap";

function Login({ show, handleClose }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Login successfully!");
    handleClose();
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton className="bg-primary text-white">
        <Modal.Title>
          Login To - <span className="text-warning">WayGo</span>
        </Modal.Title>
      </Modal.Header>

      <Modal.Body
        className="text-white p-4"
        style={{ backgroundColor: "#6f00ff" }}
      >
       

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              placeholder=""
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              required
            />
          </Form.Group>

          <Button variant="light" type="submit">
            Login
          </Button>
        </Form>
      </Modal.Body>
    </Modal>
  );
}

export default Login;

