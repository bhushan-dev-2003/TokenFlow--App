import React, { useEffect, useState } from "react";
import { Card, CardBody, CardTitle, Button, Table, Spinner, Alert, Row, Col } from "reactstrap";
import { getUserTokens, createUserToken } from "../../service/user-service";
import { getLoginUserDetails } from "../../Auth/Index";
import Base from "../../Components/Base";

const MyTokensPage = () => {
  const [tokens, setTokens] = useState([]);
  const [loading, setLoading] = useState(false);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Fetch tokens on mount
  useEffect(() => {
    fetchTokens();
  }, []);

  const fetchTokens = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getUserTokens();
      setTokens(data || []);
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to fetch tokens");
      setTokens([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateToken = async () => {
    setMessage("");
    setError("");
    const user = getLoginUserDetails();
    if (!user || !user.id) {
      setError("User not logged in");
      return;
    }

    setCreating(true);
    try {
      const newToken = await createUserToken(user.id);
      setMessage(`✅ Token Created Successfully! Token No: ${newToken.tokenNumber}`);
      setTokens([newToken, ...tokens]); // Add new token to top of list
    } catch (err) {
      console.error(err);
      setError(err.message || "Error creating token");
    } finally {
      setCreating(false);
    }
  };

  return (
    <Base> 
    <Card className="shadow-sm p-3" style={{ maxWidth: "900px", margin: "20px auto" }}>
      <CardBody>
        <Row className="mb-3 align-items-center">
          <Col>
            <CardTitle tag="h4">My Tokens</CardTitle>
          </Col>
          <Col className="text-end">
            <Button color="primary" onClick={handleCreateToken} disabled={creating}>
              {creating ? <Spinner size="sm" /> : "Generate Token"}
            </Button>
          </Col>
        </Row>

        {message && <Alert color="success">{message}</Alert>}
        {error && <Alert color="danger">{error}</Alert>}

        {loading ? (
          <div className="text-center my-3">
            <Spinner color="primary" />
          </div>
        ) : tokens.length === 0 ? (
          <div className="text-center my-3">No tokens found.</div>
        ) : (
          <Table bordered responsive hover>
            <thead>
              <tr>
                <th>#</th>
                <th>Token Number</th>
                <th>Status</th>
                <th>Remark</th>
              </tr>
            </thead>
            <tbody>
              {tokens.map((token, index) => (
                <tr key={token.id}>
                  <td>{index + 1}</td>
                  <td>{token.tokenNumber}</td>
                  <td>{token.status}</td>
                  <td>{token.remark || "-"}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </CardBody>
    </Card>
    </Base>
  );
};

export default MyTokensPage;