// Login.js
import React, { useContext, useState } from "react";
import {
  Card,
  CardBody,
  CardHeader,
  Container,
  FormGroup,
  Label,
  Input,
  Form,
  Row,
  Col,
  Button
} from "reactstrap";
import Base from "../Components/Base";
import { loginUser } from "../service/user-service";
import { doLogin } from "../Auth/Index";
import { useNavigate } from "react-router-dom";
import userContext from "../Context/userContext";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./home.css";

const Login = () => {
  const { setUser } = useContext(userContext);
  const navigate = useNavigate();

  const [loginDetail, setLoginDetail] = useState({
    email: "",
    password: ""
  });

  const handleChange = (event, field) => {
    setLoginDetail({ ...loginDetail, [field]: event.target.value });
  };

  const resetLoginForm = () => {
    setLoginDetail({ email: "", password: "" });
  };

  const handleFormSubmit = (event) => {
    event.preventDefault();

    if (!loginDetail.email || !loginDetail.password) {
      toast.error("Email and Password are required!");
      return;
    }

    loginUser(loginDetail)
      .then((response) => {
        const data = response.data;

        // Save token and user in local storage or context
        doLogin(data, () => {
          setUser({
            data: data.user,
            login: true,
            role: data.user.role
          });

          toast.success("Login Successful!");

          const roleName =
            typeof data.user.role === "string" ? data.user.role : data.user.role.name;

          if (roleName === "ADMIN") navigate("/admin/dashboard");
          else if (roleName === "COUNTER_STAFF") navigate("/counter/dashboard");
          else navigate("/user/dashboard");
        });
      })
      .catch((error) => {
        console.log("Login error:", error.response || error);

        if (error.response) {
          if (error.response.status === 401) toast.error("Invalid Email or Password!");
          else if (error.response.status === 400) toast.error("Validation error!");
          else toast.error("Server error!");
        } else {
          toast.error("Network error!");
        }
      });
  };

  return (
    <Base>
      {/* Toast container to show all toast messages */}
      <ToastContainer
        position="bottom-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />

      <div className="login-page d-flex align-items-center justify-content-center">
        <Container>
          <Row className="justify-content-center">
            <Col md="6" lg="5">
              <Card className="login-card shadow-lg p-3 rounded">
                <CardHeader className="text-center bg-gradient-primary text-white rounded-top">
                  <h3>Login TokenFlow</h3>
                </CardHeader>
                <CardBody>
                  <Form onSubmit={handleFormSubmit}>
                    <FormGroup>
                      <Label for="email">Email</Label>
                      <Input
                        type="email"
                        id="email"
                        placeholder="Enter email"
                        value={loginDetail.email}
                        onChange={(e) => handleChange(e, "email")}
                        className="input-field"
                      />
                    </FormGroup>

                    <FormGroup>
                      <Label for="password">Password</Label>
                      <Input
                        type="password"
                        id="password"
                        placeholder="Enter password"
                        value={loginDetail.password}
                        onChange={(e) => handleChange(e, "password")}
                        className="input-field"
                      />
                    </FormGroup>

                    <div className="text-center mt-4">
                      <Button color="primary" type="submit" className="me-2 login-btn">
                        Login
                      </Button>
                      <Button
                        type="button"
                        color="secondary"
                        onClick={resetLoginForm}
                        className="reset-btn"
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

export default Login;