import React, { useState } from "react";
import { Button, Card, CardBody } from "reactstrap";
import { callNextTokenbycounter } from "../../service/counter-service";
import "./counter.css"; // Custom CSS

const CallNextToken = ({ setCurrentToken }) => {
  const [message, setMessage] = useState(""); // For pop-up messages
  const [messageType, setMessageType] = useState(""); // success or error

  const counterId = 1;

  const handleCall = () => {
    callNextTokenbycounter(counterId)
      .then((response) => {
        const token = response.data;
        setCurrentToken(token);
        setMessage(`✅ Now Serving Token: ${token.tokenNumber}`);
        setMessageType("success");

        // Hide message after 3 seconds
        setTimeout(() => setMessage(""), 3000);
      })
      .catch((error) => {
        console.log(error);
        setMessage("⚠️ No tokens in the queue!");
        setMessageType("error");

        setTimeout(() => setMessage(""), 3000);
      });
  };

  return (
    <Card className="call-card">
      <CardBody className="text-center">
        <h3 className="card-title"  style={{color:"black"}}>🎯 Call Next Token</h3>
        <Button className="call-btn" onClick={handleCall}>
          Call Next Token
        </Button>

        {/* Pop-up message */}
        {message && (
          <div className={`call-message ${messageType}`}>
            {message}
          </div>
        )}
      </CardBody>
    </Card>
  );
};

export default CallNextToken;