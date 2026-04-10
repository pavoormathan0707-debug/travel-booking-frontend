import React from "react";
import { Accordion, Button, Form } from "react-bootstrap"; // ✅ Added Form
import "bootstrap-icons/font/bootstrap-icons.css";

function Faq() {
  return (
    
    <div className="accordion-section p-3">
        <br>
        </br>
        <div className="p-2"> 
    <h3 className="bg-primary text-white text-center">Frequently Asked Questions (FAQ)</h3>
      
      <Accordion defaultActiveKey="0" className="m-4">
        <Accordion.Item eventKey="0">
          <Accordion.Header>
            1. How can I book a ticket on WayGo?
          </Accordion.Header>
          <Accordion.Body className="bg-primary text-white">
            You can click on the "QuickBook" button on the navbar and fill out the ticket booking form.
          </Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="1">
          <Accordion.Header>
            2. What payment methods are accepted?
          </Accordion.Header>
          <Accordion.Body className="bg-primary text-white">
            We accept Credit Card, Debit Card, UPI, and Net Banking for all ticket bookings.
          </Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="2">
          <Accordion.Header>
            3. Can I cancel or modify my booking?
          </Accordion.Header>
          <Accordion.Body className="bg-primary text-white">
            Yes, you can cancel or modify your booking before departure.
          </Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="3">
          <Accordion.Header>
            4. How can I provide feedback or complaints?
          </Accordion.Header>
          <Accordion.Body className="bg-primary text-white">
            You can share your feedback on our "Contact Us" page.
          </Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="4">
          <Accordion.Header>
            5. Do I need to create an account to book tickets?
          </Accordion.Header>
          <Accordion.Body className="bg-primary text-white">
            Yes, you need to create an account to book your ticket.
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>
      </div>

      {/* Footer Section */}
      <div className="bg-primary p-5" style={{ height: "350px" }}>
        <div className="d-flex flex-wrap justify-content-between">

          {/* Left Section */}
          <div style={{ width: "300px" }}>
            <h3 className="text-white" style={{ marginLeft: "60px" }}>
              <i className="bi bi-globe-americas"></i> WayGo
            </h3>
            <p className="text-white">
              Your trusted partner for seamless travel booking adventures.
            </p>
          </div>

          {/* Explore Section */}
          <div>
            <h5 className="text-warning">Explore</h5>
            <h6 className="text-white">Flights</h6>
            <h6 className="text-white">Trains</h6>
            <h6 className="text-white">Bus</h6>
            <h6 className="text-white">Cars</h6>
          </div>

          {/* Customer Care */}
          <div>
            <h5 className="text-warning">Customer Care</h5>
            <h6 className="text-white">FAQ</h6>
            <h6 className="text-white">Contact Us</h6>
            <h6 className="text-white">Terms & Conditions</h6>
            <h6 className="text-white">Privacy Policy</h6>
          </div>

          {/* Subscribe Section */}
          <div>
            <h5 className="text-warning">Newsletter</h5>
            <p className="text-white">
              Subscribe and receive exclusive travel deals & tips.
            </p>
            <Form.Control
              type="text"
              name="email"
              placeholder="Your email address"
              style={{ width: "300px" }}
              className="mb-2"
            />
            <Button type="button" className="bg-warning text-dark">
              Subscribe
            </Button>
          </div>
        </div>

        <hr className="text-white mt-4" />

        
        <div className="d-flex justify-content-between align-items-center">
          <p className="text-white mb-0">
            <i className="bi bi-c-circle-fill"></i> 2025 WayGo. All rights reserved.
          </p>
          <div className="text-white">
            <i className="bi bi-facebook mx-2"></i>
            <i className="bi bi-instagram mx-2"></i>
            <i className="bi bi-twitter mx-2"></i>
            <i className="bi bi-youtube mx-2"></i>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Faq;

