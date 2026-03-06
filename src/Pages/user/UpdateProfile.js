import React, { useState, useEffect } from "react";
import { Card, CardBody, CardTitle, Form, FormGroup, Label, Input, Button, Alert, Spinner } from "reactstrap";
import { updateUserProfile } from "../../service/user-service";
import { getLoginUserDetails } from "../../Auth/Index"; // Returns logged-in user info

const UpdateProfile = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "" // optional, in case you allow password update
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info"); // info | success | danger

  // Load current user info into form
  useEffect(() => {
    const user = getLoginUserDetails();
    if (user) {
      setFormData({
        name: user.name || "",
        email: user.email || "",
        password: "" // leave empty by default
      });
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setMessageType("info");

    const user = getLoginUserDetails();
    if (!user || !user.id) {
      setMessage("User not logged in");
      setMessageType("danger");
      return;
    }

    setLoading(true);
    try {
      const updatedUser = await updateUserProfile(user.id, formData);
      setMessage("✅ Profile updated successfully!");
      setMessageType("success");

      console.log("Updated user:", updatedUser);
    } catch (error) {
      console.error("Error updating profile:", error);
      setMessage(error.message || "Error updating profile");
      setMessageType("danger");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="shadow-sm">
      <CardBody>
        <CardTitle tag="h4">Update Profile</CardTitle>

        {message && <Alert color={messageType}>{message}</Alert>}

        <Form onSubmit={handleSubmit}>
          <FormGroup>
            <Label>Name</Label>
            <Input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />
          </FormGroup>

          <FormGroup>
            <Label>Email</Label>
            <Input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </FormGroup>

          <FormGroup>
            <Label>Password</Label>
            <Input
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter new password (optional)"
            />
          </FormGroup>

          <Button color="success" type="submit" disabled={loading}>
            {loading ? <Spinner size="sm" /> : "Update Profile"}
          </Button>
        </Form>
      </CardBody>
    </Card>
  );
};

export default UpdateProfile;