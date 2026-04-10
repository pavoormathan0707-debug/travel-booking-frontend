import React from "react";
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import plain from './photo/plain2.webp';
import train1 from './photo/train3.jpeg';
import bus1 from './photo/bus1.webp';
import car1 from './photo/car6.jpg';
import plain2 from './photo/plain1.webp';
import plain3 from './photo/plain3.jpeg';
import plain4 from './photo/plain4.webp';
import plain5 from './photo/plain5.webp';
import plain6 from './photo/plain6.jpeg';
import train2 from './photo/train2.jpg';
import train3 from './photo/train2.webp';
import bus2 from './photo/bus2.jpg';
import bus3 from './photo/bus3.webp';
import bus4 from './photo/bus4.webp';
import bus5 from './photo/bus5.jpg';
import bus6 from './photo/bus6.jpg';
import car2 from './photo/car2.jpg';
import car3 from './photo/car3.webp';
import car4 from './photo/car1.jpeg';
import car5 from './photo/car5.webp';
import car6 from './photo/car7.png';

import { Card, Button, Accordion, Container, Nav, Navbar, Form } from "react-bootstrap";
import "./Home.css"

const Home = () => {
  const Cards = [
    { img: plain },
    { img: train1 },
    { img: bus1 },
    { img: car1 },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 300,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    responsive: [
      {
        breakpoint: 576,
        settings: {
        slidesToScroll:1
        }

      },
      
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1
        }
      },
     
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 1
        }
      }
    ]
  };

  return (
    <div className="container mt-1">
      <Slider {...settings}>
        {Cards.map((card, index) => (
          <div key={index} className="p-2">
            <Card className=" shadow-sm">
              <Card.Img variant="" src={card.img} alt={`Slide ${index}`} className="img-fluid" style={{ height: '450px' }} />
            </Card>
          </div>
        ))}
      </Slider>
      <br>
      </br>
      <br>
      </br>


      <h4 className="text-primary" style={{ textAlign: 'center' }}>Popular Flights</h4>
      <br>
      </br>
      <div className="d-flex">

        
          <Card className="custom-card" style={{ width: '16 rem', }}>
            <Card.Img variant="top" src={plain} style={{ width: '350px', height: '200px' }} />
            <Card.Body className="bg-primary text-white">
              <Card.Title>Indigo</Card.Title>
              <Button variant="" className="text-white border boder-white" style={{ marginLeft: '200px' }}><i class="bi bi-airplane-engines-fill"> Book Now</i></Button>
              <Card.Text>Starting From ₹4500</Card.Text>
            </Card.Body>
        </Card>

        

        
          <Card className="custom-card" style={{marginLeft: '8px'}}>
          <Card.Img variant="top" src={plain2}  style={{ width: '350px', height: '200px' }} />
          <Card.Body className="bg-primary text-white">
            <Card.Title>Air India</Card.Title>
            <Button variant="" className="text-white border boder-white" style={{ marginLeft: '200px' }}><i class="bi bi-airplane-engines-fill"> Book Now</i></Button>
            <Card.Text>Starting From ₹5500</Card.Text>
          </Card.Body>
          </Card>
        

      
          <Card className="custom-card" style={{marginLeft: '8px'}}>
          <Card.Img variant="top" src={plain3} style={{ width: '350px', height: '200px' }} />
          <Card.Body className="bg-primary text-white">
         
            <Card.Title>Vistara</Card.Title>
            <Button variant="" className="text-white border boder-white" style={{ marginLeft: '200px' }}><i class="bi bi-airplane-engines-fill"> Book Now</i></Button>
            <Card.Text>Starting From ₹5000</Card.Text>
          </Card.Body>
          </Card>
      

    </div>
    <br>
    </br>

     <div className="d-flex">
        <Card className="custom-card" style={{ width: '16 rem', }}>
            <Card.Img variant="top" src={plain4} style={{ width: '350px', height: '200px' }} />
            <Card.Body className="bg-primary text-white">
              <Card.Title>Specejet</Card.Title>
              <Button variant="" className="text-white border boder-white" style={{ marginLeft: '200px' }}><i class="bi bi-airplane-engines-fill"> Book Now</i></Button>
              <Card.Text>Staring from ₹4200</Card.Text>
            </Card.Body>
        </Card>

        

        
          <Card className="custom-card" style={{marginLeft: '8px'}}>
          <Card.Img variant="top" src={plain5}  style={{ width: '350px', height: '200px' }} />
          <Card.Body className="bg-primary text-white">
            <Card.Title>GoAir</Card.Title>
            <Button variant="" className="text-white border boder-white" style={{ marginLeft: '200px' }}><i class="bi bi-airplane-engines-fill"> Book Now</i></Button>
            <Card.Text>Starting From ₹4000</Card.Text>
          </Card.Body>
          </Card>
        

      
          <Card className="custom-card" style={{marginLeft: '8px'}}>
          <Card.Img variant="top" src={plain6} style={{ width: '350px', height: '200px' }} />
          <Card.Body className="bg-primary text-white">
         
            <Card.Title>AirAsia</Card.Title>
            <Button variant="" className="text-white border boder-white" style={{ marginLeft: '200px' }}><i class="bi bi-airplane-engines-fill"> Book Now</i></Button>
            <Card.Text>Starting From ₹4800</Card.Text>
          </Card.Body>
          </Card>
      

     </div>
     <br>
     </br>
     <br>
     </br>

     <h3 className="text-primary text-center">Popular Trains</h3>
     
      <br>
      </br>
     <div className="d-flex">
      
      <Card className="custom-card" style={{ width: '16 rem', }}>
            <Card.Img variant="top" src={train1} style={{ width: '350px', height: '200px' }} />
            <Card.Body className="bg-primary text-white">
              <Card.Title>Tejas Express</Card.Title>
              <Button variant="" className="text-white border boder-white" style={{ marginLeft: '200px' }}><i class="bi bi-airplane-engines-fill"> Book Now</i></Button>
              <Card.Text>Fare: ₹2000</Card.Text>
            </Card.Body>
        </Card>

        

        
          <Card className="custom-card" style={{marginLeft: '8px'}}>
          <Card.Img variant="top" src={train2}  style={{ width: '350px', height: '200px' }} />
          <Card.Body className="bg-primary text-white">
            <Card.Title>Intercity Express</Card.Title>
            <Button variant="" className="text-white border boder-white" style={{ marginLeft: '200px' }}><i class="bi bi-airplane-engines-fill"> Book Now</i></Button>
            <Card.Text>Fare: ₹1000</Card.Text>
          </Card.Body>
          </Card>
        

      
          <Card className="custom-card" style={{marginLeft: '8px'}}>
          <Card.Img variant="top" src={train3} style={{ width: '350px', height: '200px' }} />
          <Card.Body className="bg-primary text-white">
         
            <Card.Title>Rajdhani Express</Card.Title>
            <Button variant="" className="text-white border boder-white" style={{ marginLeft: '200px' }}><i class="bi bi-airplane-engines-fill"> Book Now</i></Button>
            <Card.Text>Fare: ₹1500</Card.Text>
          </Card.Body>
          </Card>
          </div>
          
          <br>
          </br>
          <br>
          </br>

          <h3 className="text-primary text-center">Popular Bus</h3>
          <br>
          </br>
          <div className="d-flex">
            <Card className="custom-card" style={{marginLeft: '8px'}}>
          <Card.Img variant="top" src={bus1} style={{ width: '350px', height: '200px' }} />
          <Card.Body className="bg-primary text-white">
         
            <Card.Title>Mathan Travels</Card.Title>
            <Button variant="" className="text-white border boder-white" style={{ marginLeft: '200px' }}><i class="bi bi-airplane-engines-fill"> Book Now</i></Button>
            <Card.Text>From ₹600</Card.Text>
          </Card.Body>
          </Card>

           <Card className="custom-card" style={{marginLeft: '8px'}}>
          <Card.Img variant="top" src={bus2} style={{ width: '350px', height: '200px' }} />
          <Card.Body className="bg-primary text-white">
         
            <Card.Title>KPN Travels</Card.Title>
            <Button variant="" className="text-white border boder-white" style={{ marginLeft: '200px' }}><i class="bi bi-airplane-engines-fill"> Book Now</i></Button>
            <Card.Text>From ₹700</Card.Text>
          </Card.Body>
          </Card>

           <Card className="custom-card" style={{marginLeft: '8px'}}>
          <Card.Img variant="top" src={bus3} style={{ width: '350px', height: '200px' }} />
          <Card.Body className="bg-primary text-white">
         
            <Card.Title>Neeta Travels</Card.Title>
            <Button variant="" className="text-white border boder-white" style={{ marginLeft: '200px' }}><i class="bi bi-airplane-engines-fill"> Book Now</i></Button>
            <Card.Text>From ₹950</Card.Text>
          </Card.Body>
          </Card>

          </div>
          <br>
          </br>

          <div className="d-flex">
            
           <Card className="custom-card" style={{marginLeft: '8px'}}>
          <Card.Img variant="top" src={bus4} style={{ width: '350px', height: '200px' }} />
          <Card.Body className="bg-primary text-white">
         
            <Card.Title>Praveen Travels</Card.Title>
            <Button variant="" className="text-white border boder-white" style={{ marginLeft: '200px' }}><i class="bi bi-airplane-engines-fill"> Book Now</i></Button>
            <Card.Text>From ₹870</Card.Text>
          </Card.Body>
          </Card>

          
           <Card className="custom-card" style={{marginLeft: '8px'}}>
          <Card.Img variant="top" src={bus5} style={{ width: '350px', height: '200px' }} />
          <Card.Body className="bg-primary text-white">
         
            <Card.Title>Red Bus Partner</Card.Title>
            <Button variant="" className="text-white border boder-white" style={{ marginLeft: '200px' }}><i class="bi bi-airplane-engines-fill"> Book Now</i></Button>
            <Card.Text>From ₹650</Card.Text>
          </Card.Body>
          </Card>

          
           <Card className="custom-card" style={{marginLeft: '8px'}}>
          <Card.Img variant="top" src={bus6} style={{ width: '350px', height: '200px' }} />
          <Card.Body className="bg-primary text-white">
         
            <Card.Title>Sharma Travels</Card.Title>
            <Button variant="" className="text-white border boder-white" style={{ marginLeft: '200px' }}><i class="bi bi-airplane-engines-fill"> Book Now</i></Button>
            <Card.Text>From ₹800</Card.Text>
          </Card.Body>
          </Card>


          </div>

          <br>
          </br>
          <br>
          </br>
          <h3 className="text-primary text-center">Popular Cars</h3>
          <br>
          </br>
          <div className="d-flex">
            <Card className="custom-card" style={{marginLeft: '8px'}}>
          <Card.Img variant="top" src={car5} style={{ width: '350px', height: '200px' }} />
          <Card.Body className="bg-primary text-white">
         
            <Card.Title>Maruthi Swift </Card.Title>
            <Button variant="" className="text-white border boder-white" style={{ marginLeft: '200px' }}><i class="bi bi-airplane-engines-fill"> Book Now</i></Button>
            <Card.Text>Price ₹2000/day</Card.Text>
          </Card.Body>
          </Card>

           <Card className="custom-card" style={{marginLeft: '8px'}}>
          <Card.Img variant="top" src={car3} style={{ width: '350px', height: '200px' }} />
          <Card.Body className="bg-primary text-white">
         
            <Card.Title>Hyundai Verna </Card.Title>
            <Button variant="" className="text-white border boder-white" style={{ marginLeft: '200px' }}><i class="bi bi-airplane-engines-fill"> Book Now</i></Button>
            <Card.Text>Price ₹2500/day</Card.Text>
          </Card.Body>
          </Card>

           <Card className="custom-card" style={{marginLeft: '8px'}}>
          <Card.Img variant="top" src={car6} style={{ width: '350px', height: '200px' }} />
          <Card.Body className="bg-primary text-white">
         
            <Card.Title>Honda City </Card.Title>
            <Button variant="" className="text-white border boder-white" style={{ marginLeft: '200px' }}><i class="bi bi-airplane-engines-fill"> Book Now</i></Button>
            <Card.Text>Price ₹2700/day</Card.Text>
          </Card.Body>
          </Card>
          

           

          </div>
          <br>
          </br>
          <br>
          </br>
          <h3 className="bg-primary text-center text-white " >Frequently Asked Questions (FAQ)</h3>
          <br>
          </br>
          <div className="accroding">

            <Accordion defaultActiveKey='0'>
                <Accordion.Item eventKey='0'>
                    <Accordion.Header className="bg-info">1.How can I bool a ticket on WayGo?</Accordion.Header>
                    <Accordion.Body className="bg-primary text-white">
                        You can click on the "QuickBook" button on the navbar and fill out the ticket booking form.
                    </Accordion.Body>
                    
                </Accordion.Item>
                
                <Accordion.Item eventKey="1">
                    <Accordion.Header className="bg-info">2.What payment methods are accepted?</Accordion.Header>
                    <Accordion.Body className="bg-primary text-white">
                         We accept Credit card,Debit Card,UPI and Net Banking for all ticket bookings.
                    </Accordion.Body>
                    </Accordion.Item>
                    
                    <Accordion.Item eventKey="2">
                        <Accordion.Header>3.Can I cancel or modify my booking?</Accordion.Header>
                        <Accordion.Body className="bg-primary text-white">
                            Ahh accepted
                        </Accordion.Body>
                    </Accordion.Item>
                    <Accordion.Item eventKey="3">
                        <Accordion.Header>4.How can I provide feedback or complaints?</Accordion.Header>
                        <Accordion.Body className="bg-primary text-white">
                            Yes,you can give your feedback.
                        </Accordion.Body>
                    </Accordion.Item>
                    <Accordion.Item eventKey="4">
                      <Accordion.Header>
                        5.Do i need to creat an account to book tickets
                      </Accordion.Header>
                      <Accordion.Body className="bg-primary text-white">
                            Yes,you need to create an account to book your ticket.
                      </Accordion.Body>
                    </Accordion.Item>
                
            </Accordion>
          </div>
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
  )
};

export default Home;
