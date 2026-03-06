import React from "react";
import { Container, Row, Col, Card, CardBody, CardTitle, CardText, Button } from "reactstrap";
import "./service.css";
import Base from "../Components/Base";

const Service = () => {
  return (
    <Base> 
    <Container className="services-page mt-4">
      <Row className="text-center mb-4">
        <Col>
          <h1>Our Services</h1>
          <p className="services-subtitle">
            Token Management System provides efficient solutions for queue management in organizations.
          </p>
        </Col>
      </Row>

      <Row className="justify-content-center">

        <Col md="4" className="mb-3">
          <Card className="service-card shadow-sm">
            <CardBody>
              <CardTitle tag="h4">Online Token Generation</CardTitle>
              <CardText>
                Users can generate tokens online from anywhere, reducing waiting time at the counter.
              </CardText>
            </CardBody>
          </Card>
        </Col>

        <Col md="4" className="mb-3">
          <Card className="service-card shadow-sm">
            <CardBody>
              <CardTitle tag="h4">Real-Time Token Tracking</CardTitle>
              <CardText>
                Track all tokens in real-time. Counter staff can serve customers efficiently and keep users informed.
              </CardText>
            </CardBody>
          </Card>
        </Col>

        <Col md="4" className="mb-3">
          <Card className="service-card shadow-sm">
            <CardBody>
              <CardTitle tag="h4">Role-Based Dashboards</CardTitle>
              <CardText>
                Separate dashboards for Admin, Counter Staff, and Users to manage and monitor tokens effectively.
              </CardText>
            </CardBody>
          </Card>
        </Col>

      </Row>

      <Row className="mt-4 justify-content-center">
        <Col md="4" className="mb-3">
          <Card className="service-card shadow-sm">
            <CardBody>
              <CardTitle tag="h4">Analytics & Reports</CardTitle>
              <CardText>
                Admins can view reports of token usage, wait times, and service efficiency to improve operations.
              </CardText>
            </CardBody>
          </Card>
        </Col>

        <Col md="4" className="mb-3">
          <Card className="service-card shadow-sm">
            <CardBody>
              <CardTitle tag="h4">Secure Login & Access</CardTitle>
              <CardText>
                JWT-based authentication ensures secure access for all roles in the system.
              </CardText>
            </CardBody>
          </Card>
        </Col>
      </Row>

      <Row className="mt-4 text-center">
        <Col>
          <Button color="primary" size="lg">
            Learn More About Our System
          </Button>
        </Col>
      </Row>

    </Container>
    </Base>
  );
};

export default Service;