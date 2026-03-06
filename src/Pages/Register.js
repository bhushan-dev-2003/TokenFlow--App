// src/components/Register.js
import React, { useState } from "react";
import {
  Card, CardBody, CardHeader, Container,
  FormGroup, Label, Input, Form, Row, Col, Button
} from "reactstrap";
import { registerUser } from "../service/user-service";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import "./home.css"; // Your CSS styling
import Base from "../Components/Base";

const Register = () => {
  const navigate = useNavigate();

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    role: "NORMAL_USER"
  });

  // Handle input changes
  const handleChange = (event, field) => {
    setData({ ...data, [field]: event.target.value });
  };

  // Handle form submit
  const submitForm = async (event) => {
    event.preventDefault();

    // Validation
    if (!data.name || !data.email || !data.password) {
      toast.error("All fields are required!");
      return;
    }

    try {
      const resp = await registerUser(data);
      toast.success("User Registered Successfully!");
      // Navigate to login after 2 seconds to let user see toast
      setTimeout(() => navigate("/login"), 2000);
    } catch (error) {
      console.error(error.response?.data);
      toast.error(error.response?.data?.message || "Registration Failed!");
    }
  };

  // Reset form
  const resetForm = () => {
    setData({
      name: "",
      email: "",
      password: "",
      role: "NORMAL_USER"
    });
  };

  return (
    <Base> 
    <div className="register-page d-flex align-items-center justify-content-center">
      {/* ToastContainer */}
      <ToastContainer
        position="top-center"
        autoClose={4000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />

      <Container>
        <Row className="justify-content-center">
          <Col md="6" lg="5">
            <Card className="register-card shadow-lg p-3 rounded">
              <CardHeader className="text-center bg-gradient-primary text-white rounded-top">
                <h3>Create Account</h3>
              </CardHeader>
              <CardBody>
                <Form onSubmit={submitForm}>
                  <FormGroup>
                    <Label>Name</Label>
                    <Input
                      type="text"
                      placeholder="Enter your name"
                      value={data.name}
                      onChange={(e) => handleChange(e, "name")}
                      className="input-field"
                      required
                    />
                  </FormGroup>

                  <FormGroup>
                    <Label>Email</Label>
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      value={data.email}
                      onChange={(e) => handleChange(e, "email")}
                      className="input-field"
                      required
                    />
                  </FormGroup>

                  <FormGroup>
                    <Label>Password</Label>
                    <Input
                      type="password"
                      placeholder="Enter password"
                      value={data.password}
                      onChange={(e) => handleChange(e, "password")}
                      className="input-field"
                      required
                    />
                  </FormGroup>

                  <FormGroup>
                    <Label>Select Role</Label>
                    <Input
                      type="select"
                      value={data.role}
                      onChange={(e) => handleChange(e, "role")}
                      className="input-field"
                    >
                      <option value="NORMAL_USER">Normal User</option>
                      <option value="ADMIN">Admin</option>
                      <option value="COUNTER_STAFF">Counter Staff</option>
                    </Input>
                  </FormGroup>

                  <div className="text-center mt-4">
                    <Button
                      type="submit"
                      color="primary"
                      className="register-btn me-2"
                    >
                      Register
                    </Button>
                    <Button
                      type="button"
                      color="secondary"
                      className="reset-btn"
                      onClick={resetForm}
                    >
                      Reset
                    </Button>
                  </div>
                </Form>
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
    </Base>
  );
};

export default Register;