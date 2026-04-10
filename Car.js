import React from "react";
import Slider from "react-slick"; 
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css"; 
import { Card, Button, Form } from "react-bootstrap";
import "bootstrap-icons/font/bootstrap-icons.css";

import car2 from "./photo/car2.jpg";
import car3 from "./photo/car3.webp";
import car4 from "./photo/car1.jpeg";
import car5 from "./photo/car5.webp";
import car6 from "./photo/car7.png";

const Car = () => {
  const Cards = [
    { img: car2, title: "Toyota Innova", fare: "Price ₹3000/day" },
    { img: car3, title: "Maruti Swift", fare: "Price ₹2000/day" },
    { img: car6, title: "Hyundai Verna", fare: "Price ₹2500/day" },
    { img: car5, title: "Honda City", fare: "Price ₹3000/day" },
    {img: car4, title: "Race car", fare: "Price ₹4000/day"},
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 200,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    responsive: [
      { breakpoint: 992, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="container mt-3">
      <h3 className="text-center text-primary mb-4">Popular Cars</h3>
      <Slider {...settings}>
        {Cards.map((card, index) => (
          <div key={index} className="p-2">
            <Card className="shadow-sm">
              <Card.Img
                src={card.img}
                alt={card.title}
                className="img-fluid"
                style={{ height: "300px", objectFit: "cover" }}/>
              <Card.Body>
                <Card.Title>{card.title}</Card.Title>
                
                <Button variant="primary" className="float-end">
                  <i className="bi bi-car-front"></i> Book Now
                </Button>
                <br>
                </br>
                <Card.Text>{card.fare}</Card.Text>
              </Card.Body>
            </Card>
          </div>
        ))}
      </Slider>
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
};
export default Car;