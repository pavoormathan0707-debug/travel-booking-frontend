import React from "react";
import { Button, Modal, Form,Option } from "react-bootstrap";

function Book({ show, handleClose }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Your tickets is confirmed successfully!");
    handleClose();
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton className="bg-primary text-white">
        <Modal.Title>
            Welcome to <span className="text-warning">WayGo!</span>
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
            <Form.Label>Address</Form.Label>
            <Form.Control
             type="text"
              placeholder=""
              required
            />
            </Form.Group>
             <Form.Group className="mb-3">
            <Form.Label>Boarding</Form.Label>
            <Form.Control
             type="text"
              placeholder=""
              required
            />
          </Form.Group>
           <Form.Group className="mb-3">
            <Form.Label>Destination</Form.Label>
            <Form.Control
             type="text"
              placeholder=""
              required
            />
          </Form.Group>
           <Form.Group className="mb-3">
            <Form.Label>Date</Form.Label>
            <Form.Control
             type="date"
              placeholder=""
              required
            />
          </Form.Group>
           <Form.Group className="mb-3">
            <Form.Label>PaymentMode</Form.Label>
            <Form.Control
             type="select"
              placeholder="select"
              required
              
            />
            
        
          </Form.Group>
           <Form.Group className="mb-3">
            <Form.Label>Travel Type</Form.Label>

            <Form.Control
             type="select"
              placeholder="select"
              required
              
            />
                    
            
        
          </Form.Group>
           <Form.Group className="mb-3">
            <Form.Label>Price</Form.Label>
            <Form.Control
             type="number"
              placeholder="select"
              required
              
            />
            
        
          </Form.Group>
          <Button variant="light" type="submit">
            Book Ticket
          </Button>
        </Form>
      </Modal.Body>
    </Modal>
  );
}

export default Book;
