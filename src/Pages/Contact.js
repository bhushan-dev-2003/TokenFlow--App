import React from "react";
import {
  Container,
  Row,
  Col,
  Card,
  CardBody,
  Form,
  FormGroup,
  Label,
  Input,
  Button
} from "reactstrap";
import "./contact.css";
import Base from "../Components/Base";

const Contact = () => {

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message Sent Successfully!");
  };

  return (

    <Base> 
    <Container className="contact-page mt-4">

      <Row className="text-center mb-4">
        <Col>
          <h1>Contact Us</h1>
          <p className="contact-subtitle">
            If you have any questions about the Token Management System, feel free to contact us.
          </p>
        </Col>
      </Row>

      <Row className="justify-content-center">

        {/* Contact Info */}
        <Col md="4" className="mb-3">
          <Card className="contact-info-card shadow">
            <CardBody>
              <h4>Contact Information</h4>
              <p><b>Address:</b> chandrapur, Maharashtra</p>
              <p><b>Email:</b> bhushanbhatarkar7512@gmail.com</p>
              <p><b>Phone:</b> +91 9689974968</p>
              <p>
                Our support team is available to help you with any issues
                related to the Token Management System.
              </p>
            </CardBody>
          </Card>
        </Col>

        {/* Contact Form */}
        <Col md="6">
          <Card className="contact-form-card shadow">
            <CardBody>

              <Form onSubmit={handleSubmit}>

                <FormGroup>
                  <Label>Name</Label>
                  <Input
                    type="text"
                    placeholder="Enter your name"
                    required
                  />
                </FormGroup>

                <FormGroup>
                  <Label>Email</Label>
                  <Input
                    type="email"
                    placeholder="Enter your email"
                    required
                  />
                </FormGroup>

                <FormGroup>
                  <Label>Message</Label>
                  <Input
                    type="textarea"
                    rows="4"
                    placeholder="Write your message..."
                    required
                  />
                </FormGroup>

                <Button color="primary" block type="submit">
                  Send Message
                </Button>

              </Form>

            </CardBody>
          </Card>
        </Col>

      </Row>

    </Container>
    </Base>
  );
};

export default Contact;