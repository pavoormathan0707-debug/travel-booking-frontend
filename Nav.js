import React from "react";
import { Nav, Navbar } from "react-bootstrap";
import { Link } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";

function Navs({ openContact, openAccount, openBook, openLogin }) {
  return (
    <Navbar bg="info" variant="light" expand="lg">
      <Navbar.Brand className="ms-5 text-white">
        <h3>
          <i className="bi bi-globe-americas"></i> WayGo
        </h3>
      </Navbar.Brand>

      <Nav className="ms-auto">
        <Nav.Link className="text-white me-3" as={Link} to="/">
          <i className="bi bi-house-check-fill"></i> Home
        </Nav.Link>

        <Nav.Link className="text-white me-3" as={Link} to="/flight">
          <i className="bi bi-airplane-engines-fill"></i> Flights
        </Nav.Link>

        <Nav.Link className="text-white me-3" as={Link} to="/train">
          <i className="bi bi-train-freight-front-fill"></i> Train
        </Nav.Link>

        <Nav.Link className="text-white me-3" as={Link} to="/bus">
          <i className="bi bi-bus-front"></i> Bus
        </Nav.Link>

        <Nav.Link className="text-white me-3" as={Link} to="/car">
          <i className="bi bi-car-front-fill"></i> Car
        </Nav.Link>

        <Nav.Link className="text-white me-3" as={Link} to="/faq">
          <i className="bi bi-question-circle"></i> Faq
        </Nav.Link>

        {/* Contact modal trigger */}
        <Nav.Link onClick={openContact} className="text-white me-3">
          <i className="bi bi-envelope-check-fill"></i> Contact Us
        </Nav.Link>

        {/* Create account modal trigger */}
        <Nav.Link onClick={openAccount} className="text-white me-3">
          <i className="bi bi-person-add"></i> Create Account
        </Nav.Link>

        {/* Quick Book */}
        <Nav.Link
          onClick={openBook}
          className="text-white me-3 border border-white rounded"
        >
          <i className="bi bi-airplane"></i> Quick Book
        </Nav.Link>

        {/* Login */}
        <Nav.Link
          onClick={openLogin}
          className="text-white me-3 border border-white rounded"
        >
          <i className="bi bi-person"></i> Login
        </Nav.Link>
      </Nav>
    </Navbar>
  );
}

export default Navs;

