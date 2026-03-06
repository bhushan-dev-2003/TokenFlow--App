import React, { useEffect, useState } from "react";
import { Table, Badge } from "reactstrap";
import { getQueueTokens } from "../../service/counter-service";
import "./counter.css"; // Import custom CSS

const TokenQueue = () => {
  const [tokens, setTokens] = useState([]);

  useEffect(() => {
    loadQueue();
    // Optional: refresh every 10s
    const interval = setInterval(loadQueue, 10000);
    return () => clearInterval(interval);
  }, []);

  const loadQueue = () => {
    getQueueTokens()
      .then((res) => {
        if (Array.isArray(res.data)) setTokens(res.data);
        else if (res.data.content) setTokens(res.data.content);
        else setTokens([]);
      })
      .catch((err) => {
        console.log("Queue load error:", err);
        setTokens([]);
      });
  };

  const statusColor = (status) => {
    switch (status.toLowerCase()) {
      case "pending":
        return "warning";
      case "served":
        return "success";
      case "called":
        return "primary";
      default:
        return "secondary";
    }
  };

  return (
    <div className="token-queue">
      <h3 className="queue-title">📝 Token Queue</h3>
      <Table bordered hover responsive className="queue-table">
        <thead className="table-header">
          <tr>
            <th>ID</th>
            <th>Token Number</th>
            <th>Status</th>
            <th>Estimated Wait</th>
          </tr>
        </thead>
        <tbody>
          {tokens && tokens.length > 0 ? (
            tokens.map((t) => (
              <tr key={t.id} className="queue-row">
                <td>{t.id}</td>
                <td>{t.tokenNumber}</td>
                <td>
                  <Badge color={statusColor(t.status)} pill>
                    {t.status}
                  </Badge>
                </td>
                <td>{t.estimatedWaitTime}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center no-tokens">
                No Tokens In Queue
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </div>
  );
};

export default TokenQueue;