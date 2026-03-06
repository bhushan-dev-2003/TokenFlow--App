import React from "react";
import { Card, CardBody, CardTitle, CardText, Container, Row, Col } from "reactstrap";
import "./admin.css";

const DashboardHome = () => {
  return (
    <Container className="dashboard-home-container">
      <Row className="justify-content-center">
        <Col md="8" lg="6">
          <Card className="dashboard-home-card shadow-lg">
            <CardBody className="text-center">
              <CardTitle tag="h2" className="dashboard-title">
                Welcome Admin
              </CardTitle>
              <CardText className="dashboard-subtitle">
                Token Management System Dashboard
              </CardText>
              <CardText className="dashboard-description">
                Manage counters, tokens, and view real-time token status here.
              </CardText>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default DashboardHome;