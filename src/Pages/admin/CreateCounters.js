import React, { useState } from "react";
import { Card, CardBody, CardTitle, Form, FormGroup, Label, Input, Button } from "reactstrap";
import { createCounter } from "../../service/admin-service";

const CreateCounter = () => {

  const [counter, setCounter] = useState({
    counterName:""
  });

  const handleChange = (e)=>{
    setCounter({
      ...counter,
      [e.target.name]:e.target.value
    });
  };

  const handleSubmit = (e)=>{
    e.preventDefault();

    createCounter(counter)
      .then((res)=>{
        alert("Counter Created Successfully");
        setCounter({counterName:""});
      })
      .catch((err)=>{
        console.log(err);
      });

  };

  return (

    <Card>
      <CardBody>

        <CardTitle tag="h4">Create Counter</CardTitle>

        <Form onSubmit={handleSubmit}>

          <FormGroup>
            <Label>Counter Name</Label>
            <Input
              type="text"
              name="counterName"
              value={counter.counterName}
              onChange={handleChange}
              placeholder="Enter Counter Name"
            />
          </FormGroup>

          <Button color="success">
            Create Counter
          </Button>

        </Form>

      </CardBody>
    </Card>
  );
};

export default CreateCounter;