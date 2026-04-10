import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Card, Button,Form } from "react-bootstrap";
import "bootstrap-icons/font/bootstrap-icons.css";

import train1 from "./photo/train3.jpeg";
import train2 from "./photo/train2.jpg";
import train3 from "./photo/train2.webp";
import train4 from './photo/train4.webp';
import train5 from './photo/train5.jpg';


const Train = () => {
  // ✅ Correct Cards array
  
  const Cards = [
    { img: train1, title: "Rajdhani Express", fare: "Fare ₹1500" },
    { img: train2, title: "Shatabdi Express", fare: "Fare ₹1200" },
    { img: train3, title: "Duronto Express", fare: "Fare ₹1800" },
    { img: train4, title: "Nellai Express", fare: "Fare ₹600" },
    { img: train5, title: "Erode Express", fare: "Fare ₹700" },
   
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 300,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    responsive: [
      {
        breakpoint: 992,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 1 },
      },
      
    ],
    
  };
  

  return (
    
    <div className="container mt-3">
        <div className="">
      <Slider {...settings}>
        {Cards.map((cards, index) => (
          <div key={index} className="p-2">
            <Card className="shadow-sm">
              <Card.Img
                src={cards.img}
                alt={cards.title}
                className="img-fluid"
                style={{ height: "300px", objectFit: "cover" }}
              />
              <Card.Body className="">
                <Card.Title>{cards.title}</Card.Title>
                
                <Button variant="primary" style={{marginLeft: '200px'}}>
                  <i className="bi bi-train-front-fill " ></i>Book Now
                </Button>
                <Card.Text>{cards.fare}</Card.Text>
              </Card.Body>
            </Card>
          </div>
        ))}
      </Slider>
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
  
};


export default Train;



      