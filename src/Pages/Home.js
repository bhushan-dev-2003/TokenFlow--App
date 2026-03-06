import react from "react";

import {
  Container,
  Row,
  Col,
  Button,
  Card,
  CardBody
} from "reactstrap";
import { Link } from "react-router-dom";
import Base from "../Components/Base";
import "./home.css"

const PremiumHomePage = () => {
  return (
    <Base>

      {/* HERO SECTION */}
      <div className="hero-section d-flex align-items-center text-center">
        <Container>
          <h1 className="hero-title">
            Smart Token Management System
          </h1>
          <p className="hero-subtitle">
            Seamless queue handling with secure role-based dashboards
          </p>

          <div className="mt-4">
            <Button
              color="light"
              size="lg"
              className="hero-btn me-3"
              tag={Link}
              to="/login"
            >
              Login
            </Button>

            <Button
              outline
              color="light"
              size="lg"
              className="hero-btn"
              tag={Link}
              to="/register"
            >
              Register
            </Button>
          </div>
        </Container>
      </div>

      {/* FEATURES SECTION */}
      <Container className="py-5">
        <Row className="text-center mb-5">
          <Col>
            <h2 className="section-title">Powerful Features</h2>
          </Col>
        </Row>

        <Row>
          <Col md="4" className="mb-4">
            <Card className="feature-card">
              <CardBody>
                <h5>Role-Based Security</h5>
                <p>
                  Admin, Counter Staff & Users get separate dashboards
                  with controlled access.
                </p>
              </CardBody>
            </Card>
          </Col>

          <Col md="4" className="mb-4">
            <Card className="feature-card">
              <CardBody>
                <h5>Real-Time Updates</h5>
                <p>
                  Track tokens instantly with smooth and efficient system flow.
                </p>
              </CardBody>
            </Card>
          </Col>

          <Col md="4" className="mb-4">
            <Card className="feature-card">
              <CardBody>
                <h5>Secure JWT Authentication</h5>
                <p>
                  Modern authentication with protected private routes.
                </p>
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* CTA SECTION */}
      <div className="cta-section text-center">
        <Container>
          <h2>Ready to Experience Smart Queue Management?</h2>
          <Button
            color="dark"
            size="lg"
            className="mt-3 cta-btn"
            tag={Link}
            to="/register"
          >
            Get Started Now
          </Button>
        </Container>
      </div>

    </Base>
  );
};

export default PremiumHomePage;