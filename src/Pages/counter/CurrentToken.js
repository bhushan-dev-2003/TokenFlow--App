import React, { useState } from "react";
import { Button, Card, CardBody } from "reactstrap";
import { serveToken } from "../../service/counter-service";
import "./counter.css"; // Import custom CSS

const CurrentToken = ({ currentToken, setCurrentToken }) => {
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const handleServe = (e) => {
    e.preventDefault();

    if (!currentToken || !currentToken.id) {
      setMessage("⚠️ No token available");
      setMessageType("error");
      setTimeout(() => setMessage(""), 3000);
      return;
    }

    serveToken(currentToken.id)
      .then((response) => {
        console.log("Serve Response:", response.data);
        setMessage(`✅ Token ${currentToken.tokenNumber} served successfully`);
        setMessageType("success");
        setCurrentToken(null);

        setTimeout(() => setMessage(""), 3000);
      })
      .catch((err) => {
        console.log("Serve Error:", err);
        setMessage("❌ Error serving token");
        setMessageType("error");
        setTimeout(() => setMessage(""), 3000);
      });
  };

  return (
    <Card className="current-card">
      <CardBody className="text-center">
        <h4 className="card-title" style={{color:"black"}}>Current Token</h4>

        <div className="token-display">
          {currentToken ? currentToken.tokenNumber : "—"}
        </div>

        <Button
          className="serve-btn"
          style={{color:"black"}}
          onClick={handleServe}
          disabled={!currentToken}

        >
          Serve Token
        </Button>

        {message && (
          <div className={`call-message ${messageType}`}>
            {message}
          </div>
        )}
      </CardBody>
    </Card>
  );
};

export default CurrentToken;