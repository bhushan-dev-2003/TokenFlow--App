import React from "react";
import { Container, Row, Col } from "reactstrap";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import "./footer.css";

const Footer = () => {
  return (
    <footer className="footer bg-dark text-white">
      <Container>
        <Row className="footer-top">
          {/* About / Branding */}
          <Col md="4" className="footer-about mb-3 mb-md-0">
            <h5>Token Management System</h5>
            <p>Manage tokens & counters in real-time efficiently and reduce wait times for users.</p>
            <p>Our system ensures smooth queue management across all service counters.</p>
          </Col>

          {/* Contact Info */}
          <Col md="4" className="footer-contact mb-3 mb-md-0 text-center text-md-start">
            <h5>Contact Us</h5>
            <p className="mb-1">Email: bhushanbhatarkar7512@gmail.com</p>
            <p className="mb-1">Phone: +91 9689974968</p>
            <p className="mb-1">Address: Chandrapur, Maharashtra, India</p>
            <p className="mb-0">Office Hours: Mon-Fri 9:00 AM - 6:00 PM</p>
          </Col>

          {/* Social & Branding */}
          <Col md="4" className="footer-social text-center text-md-end">
            <h5>Follow Us</h5>
            <div className="social-icons d-flex justify-content-center justify-content-md-end gap-3 mt-1">
              <a href="#" className="text-white"><FaFacebookF /></a>
              <a href="#" className="text-white"><FaTwitter /></a>
              <a href="#" className="text-white"><FaLinkedinIn /></a>
              <a href="#" className="text-white"><FaInstagram /></a>
            </div>
          </Col>
        </Row>

        <hr className="footer-separator" />

        <Row>
          <Col className="text-center footer-bottom">
            &copy; {new Date().getFullYear()} Token Management System. Developed by Bhushan Bhatarkar.
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;