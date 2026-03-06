import React from "react";
import { Container, Row, Col, Card, CardBody, CardTitle, CardText } from "reactstrap";
import "./about.css"; // Import the CSS for styling
import Base from "../Components/Base";

const About = () => {
  return (
    <Base> 
    <Container className="about-page mt-4">
      <Row>
        <Col>
          <h1 className="text-center mb-4">About Token Management System</h1>
        </Col>
      </Row>

      <Row className="justify-content-center">
        <Col md={8}>
          <Card className="about-card shadow-sm">
            <CardBody>
              <CardTitle tag="h3">Our Purpose</CardTitle>
              <CardText>
                The Token Management System is designed to simplify queue management in organizations.
                It allows users to take tokens online, manage tokens efficiently, and enables staff and admins
                to track and serve customers in a streamlined way.
              </CardText>

              <CardTitle tag="h3">Features</CardTitle>
              <ul>
                <li>Online token generation for users</li>
                <li>Real-time token status updates</li>
                <li>Separate dashboards for Admin, Counter Staff, and Users</li>
                <li>Easy and responsive user interface</li>
                <li>Secure login and role-based access control</li>
              </ul>

              <CardTitle tag="h3">Technologies Used</CardTitle>
              <ul>
                <li>React.js and Reactstrap for responsive UI</li>
                <li>Spring Boot for backend API</li>
                <li>JWT authentication for security</li>
                <li>Axios for API requests</li>
                <li>React Router for navigation</li>
              </ul>

              <CardTitle tag="h3">Our Goal</CardTitle>
              <CardText>
                Our goal is to enhance customer experience, reduce waiting time, and make queue management 
                efficient for businesses of all sizes.
              </CardText>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
    </Base>
  );
};

export default About;