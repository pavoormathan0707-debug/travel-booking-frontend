import React from "react";
import { Card, Button, Form } from "react-bootstrap";
import "bootstrap-icons/font/bootstrap-icons.css";

import bus1 from './photo/bus1.webp';
import bus2 from './photo/bus2.jpg';
import bus3 from './photo/bus3.webp';
import bus4 from './photo/bus4.webp';
import bus5 from './photo/bus5.jpg';
import bus6 from './photo/bus6.jpg';

function Bus() {
  return (
    <div>
      <h3 className="text-primary text-center">Popular Bus</h3>
      <br />

      {/* First Row */}
      <div className="d-flex justify-content-center flex-wrap">
        <Card className="custom-card m-2" style={{ width: '18 rem' }}>
          <Card.Img variant="top" src={bus1} style={{ height: '200px' }} />
          <Card.Body className="bg-primary text-white">
            <Card.Title>Mathan Travels</Card.Title>
            
            <Button variant="outline-light" style={{ float: 'right' }}>
              <i className="bi bi-airplane-engines-fill"></i> Book Now
            </Button>
            <br>
            </br>
            <Card.Text>From ₹600</Card.Text>
          </Card.Body>
        </Card>

        <Card className="custom-card m-2" style={{ width: '350px' }}>
          <Card.Img variant="top" src={bus2} style={{ height: '200px' }} />
          <Card.Body className="bg-primary text-white">
            <Card.Title>KPN Travels</Card.Title>
           
            <Button variant="outline-light" style={{ float: 'right' }}>
              <i className="bi bi-airplane-engines-fill"></i> Book Now
            </Button>
            <br>
            </br>
             <Card.Text>From ₹700</Card.Text>
          </Card.Body>
        </Card>

        <Card className="custom-card m-2" style={{ width: '350px' }}>
          <Card.Img variant="top" src={bus2} style={{ height: '200px' }} />
          <Card.Body className="bg-primary text-white">
            <Card.Title>NeetaTravels</Card.Title>
            
            <Button variant="outline-light" style={{ float: 'right' }}>
              <i className="bi bi-airplane-engines-fill"></i> Book Now
            </Button>
            <br>
            </br>
            <Card.Text>From ₹950</Card.Text>
          </Card.Body>
        </Card>

        <Card className="custom-card m-2" style={{ width: '350px' }}>
          <Card.Img variant="top" src={bus2} style={{ height: '200px' }} />
          <Card.Body className="bg-primary text-white">
            <Card.Title>Parveen Travels</Card.Title>
           
            <Button variant="outline-light" style={{ float: 'right' }}>
              <i className="bi bi-airplane-engines-fill"></i> Book Now
            </Button>
            <br>
            </br>
             <Card.Text>From ₹870</Card.Text>
          </Card.Body>
        </Card>


        <Card className="custom-card m-2" style={{ width: '350px' }}>
          <Card.Img variant="top" src={bus2} style={{ height: '200px' }} />
          <Card.Body className="bg-primary text-white">
            <Card.Title>RedBus Partner</Card.Title>
           
            <Button variant="outline-light" style={{ float: 'right' }}>
              <i className="bi bi-airplane-engines-fill"></i> Book Now
            </Button>
            <br>
            </br>
             <Card.Text>From ₹600</Card.Text>
          </Card.Body>
        </Card>


        <Card className="custom-card m-2" style={{ width: '350px' }}>
          <Card.Img variant="top" src={bus2} style={{ height: '200px' }} />
          <Card.Body className="bg-primary text-white">
            <Card.Title>Sharma Travels</Card.Title>
            
            <Button variant="outline-light" style={{ float: 'right' }}>
              <i className="bi bi-airplane-engines-fill"></i> Book Now
            </Button>
            <br>
            </br>
            <Card.Text>From ₹800</Card.Text>
          </Card.Body>
        </Card>

        
      </div>
      <br>
      </br>
      <br>
      </br>
  

      <div className="bg-primary p-5" style={{height: '350px'}}>
          <div className="d-flex" >
            <div style={{width: '300px'}}>
           <h3 className="text-white" style={{marginLeft: '60px'}}><i class="bi bi-globe-americas"> WayGo</i></h3>
           <p className="text-white">Your trusted partner for seamless travel booking adventures.</p>
           </div>
           <div style={{marginLeft: '50px'}}>
            <h5 className="text-warning">Explore</h5>
            
            <h6 className="text-white">Flights</h6>
             <h6 className="text-white">Trains</h6>
              <h6 className="text-white">Bus</h6>
               <h6 className="text-white">Cars</h6>

            </div>
            <div style={{marginLeft: '50px'}}>
               <h5 className="text-warning">Customer Care</h5>
            
            <h6 className="text-white">FAQ</h6>
             <h6 className="text-white">Contact Us</h6>
              <h6 className="text-white">Terms & Conditions</h6>
               <h6 className="text-white">Privacy Policy</h6>


            </div>
            <div style={{marginLeft: '50px'}}>
               <h5 className="text-warning">Customer Care</h5>
               <p className="text-white">Subscribe and receive exclusive travel deals & tips.</p>
               <Form.Control type="text" name="email" placeholder="Your email address" style={{width:'300px'}}></Form.Control>
               <Button type="button" className="bg-warning text-dark">Subscribe</Button> 
               
            </div>
          </div>
          
          <br>
          </br>
          <br>
          </br>
          <br>
          </br>
          <hr></hr>
           
          <div className="d-flex">
          <p className="text-white"><i class="bi bi-c-circle-fill"> 2025 WayGo. All rights reserved.</i></p>
          <div className="text-white" style={{marginLeft: '600px'}}>
            <i class="bi bi-facebook"style={{marginLeft: '25px'}}></i>
          <i class="bi bi-instagram" style={{marginLeft: '25px'}}></i>
          <i class="bi bi-twitter" style={{marginLeft: '25px'}}></i>
          <i class="bi bi-youtube"style={{marginLeft: '25px'}}></i>
          </div>
          </div>
          </div>
            </div>
  );
}

export default Bus;
