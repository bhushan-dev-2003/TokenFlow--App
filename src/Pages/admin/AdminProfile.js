import React, { useEffect, useState } from "react";
import { Card, CardBody, CardTitle, Form, FormGroup, Label, Input, Button } from "reactstrap";
import { getLoginUserDetails } from "../../Auth/Index";
import { updateUserProfile } from "../../service/user-service";

const AdminProfile = () => {

  const [user, setUser] = useState({
    id:"",
    name:"",
    email:"",
    about:""
  });

  useEffect(() => {
    const data = getLoginUserDetails();
    setUser(data);
  }, []);

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]:e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    updateUserProfile(user.id, user)
      .then((res)=>{
        alert("Profile Updated Successfully");
      })
      .catch((err)=>{
        console.log(err);
      });

  };

  return (

    <Card>
      <CardBody>

        <CardTitle tag="h4">Admin Profile</CardTitle>

        <Form onSubmit={handleSubmit}>

          <FormGroup>
            <Label>Name</Label>
            <Input
              type="text"
              name="name"
              value={user.name}
              onChange={handleChange}
            />
          </FormGroup>

          <FormGroup>
            <Label>Email</Label>
            <Input
              type="email"
              name="email"
              value={user.email}
              onChange={handleChange}
            />
          </FormGroup>

          <FormGroup>
            <Label>About</Label>
            <Input
              type="textarea"
              name="about"
              value={user.about}
              onChange={handleChange}
            />
          </FormGroup>

          <Button color="primary">
            Update Profile
          </Button>

        </Form>

      </CardBody>
    </Card>
  );
};

export default AdminProfile;