import React, { useState } from "react";
import { Card, CardBody, CardTitle, Button, Alert, Spinner } from "reactstrap";
import { createUserToken } from "../../service/user-service";
import { getLoginUserDetails } from "../../Auth/Index"; // must return {id, username, ...}

const CreateTokenForm = () => {
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info"); // info | success | danger
  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    setMessage(""); // reset previous messages
    setMessageType("info");

    const user = getLoginUserDetails();
    if (!user || !user.id) {
      setMessage("User not logged in or invalid user data");
      setMessageType("danger");
      return;
    }

    setLoading(true);

    try {
      const token = await createUserToken(user.id); // token = TokenDto

      if (!token || !token.tokenNumber) {
        setMessage("Failed to create token. Please try again.");
        setMessageType("danger");
        return;
      }

      // ✅ Success message
      setMessage(`✅ Token Created Successfully! Token No: ${token.tokenNumber}`);
      setMessageType("success");

      console.log("Created Token:", token);

    } catch (error) {
      console.error("Token creation error:", error);

      // Display user-friendly error
      setMessage(error.message || "Error creating token");
      setMessageType("danger");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="shadow-sm">
      <CardBody>
    <CardTitle tag="h4" style={{color:"black"}}>Generate Token</CardTitle>
        {message && <Alert color={messageType}>{message}</Alert>}

        <Button color="primary" onClick={handleCreate} disabled={loading}>
          {loading ? <Spinner size="sm" /> : "Generate Token"}
        </Button>
      </CardBody>
    </Card>
  );
};

export default CreateTokenForm;