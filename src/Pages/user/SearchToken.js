import React, { useState } from "react";
import { Card, CardBody, CardTitle, Input, Button, Table, Spinner, Alert } from "reactstrap";
import { searchToken } from "../../service/user-service";

const SearchToken = () => {
  const [tokenNumber, setTokenNumber] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (!tokenNumber.trim()) {
      setError("Please enter a token number");
      setResults([]);
      return;
    }

    setLoading(true);
    setError("");
    setResults([]);

    try {
      const tokens = await searchToken(tokenNumber.trim());
      if (!tokens || tokens.length === 0) {
        setError("No tokens found");
      } else {
        setResults(tokens);
      }
    } catch (err) {
      console.error("Error searching tokens:", err);
      setError(err.message || "Failed to search tokens");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="shadow-sm">
      <CardBody>
        <CardTitle tag="h4">Search Token</CardTitle>

        <Input
          placeholder="Enter Token Number"
          value={tokenNumber}
          onChange={(e) => setTokenNumber(e.target.value)}
        />
        <Button color="primary" className="mt-2" onClick={handleSearch} disabled={loading}>
          {loading ? <Spinner size="sm" /> : "Search"}
        </Button>

        {error && <Alert color="danger" className="mt-3">{error}</Alert>}

        {results.length > 0 && (
          <Table bordered responsive className="mt-3">
            <thead>
              <tr>
                <th>#</th>
                <th>Token Number</th>
                <th>Status</th>
                <th>Remark</th>
                <th>Estimated Wait</th>
              </tr>
            </thead>
            <tbody>
              {results.map((token, index) => (
                <tr key={token.id}>
                  <td>{index + 1}</td>
                  <td>{token.tokenNumber}</td>
                  <td>{token.status}</td>
                  <td>{token.remark || "-"}</td>
                  <td>{token.estimatedWaitTime || "-"}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </CardBody>
    </Card>
  );
};

export default SearchToken;