import React, { useEffect, useState } from "react";
import { Table, Card, CardBody, CardTitle, Spinner, Alert } from "reactstrap";
import { getUserTokens } from "../../service/user-service";

const TokenList = () => {
  const [tokens, setTokens] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchTokens();
  }, []);

  const fetchTokens = async () => {
  setLoading(true);
  setError("");
  try {
    const tokensData = await getUserTokens(); // now this is an array
    setTokens(tokensData || []);
  } catch (err) {
    console.error("Error fetching tokens:", err);
    setError(err.message || "Failed to fetch tokens");
    setTokens([]);
  } finally {
    setLoading(false);
  }
};

  return (
    <Card className="shadow-sm">
      <CardBody>
        <CardTitle tag="h4">My Tokens</CardTitle>

        {loading && (
          <div className="text-center my-3">
            <Spinner color="primary" />
          </div>
        )}

        {error && <Alert color="danger">{error}</Alert>}

        {!loading && tokens.length === 0 && !error && (
          <div className="text-center my-3">No tokens found.</div>
        )}

        {!loading && tokens.length > 0 && (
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
  );
};

export default TokenList;