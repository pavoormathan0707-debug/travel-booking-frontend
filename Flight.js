import React from "react";
import plain from './photo/plain2.webp';
import plain2 from './photo/plain1.webp';
import plain3 from './photo/plain3.jpeg';
import plain4 from './photo/plain4.webp';
import plain5 from './photo/plain5.webp';
import plain6 from './photo/plain6.jpeg';
import { Card, Button, Form } from "react-bootstrap";

function Flight () {
    return(
        <>
         <h4 className="text-primary" style={{ textAlign: 'center' }}>Popular Flights</h4>
      <br>
      </br>
      <div className="p-2" style={{marginLeft: '80px'}}>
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
            <Button variant="" className="text-white border boder-white"  style={{ marginLeft: '200px'}}><i class="bi bi-airplane-engines-fill"> Book Now</i></Button>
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
        </>

    )
    

}

export default Flight;