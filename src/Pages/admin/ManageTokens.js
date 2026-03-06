import React, { useEffect, useState } from "react";
import { Table, Button, Spinner } from "reactstrap";
import { deleteToken, getAllTokens, serveTokenes } from "../../service/admin-service";

const ManageTokens = () => {
  const [tokens, setTokens] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadTokens();
  }, []);

  const loadTokens = async () => {
    setLoading(true);
    try {
      const res = await getAllTokens();
      const tokenList = res.data.content || res.data;
      setTokens(tokenList);
    } catch (err) {
      console.log(err.response || err);
      alert(`Failed to load tokens: ${err.response?.data?.message || err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const removeToken = async (id) => {
    if (!window.confirm("Are you sure you want to delete this token?")) return;

    try {
      await deleteToken(id);
      setTokens((prev) => prev.filter((t) => t.id !== id));
      alert("Token deleted successfully");
    } catch (err) {
      console.log(err.response || err);
      alert(`Failed to delete token: ${err.response?.data?.message || err.message}`);
    }
  };
 

  return (
    <div>
      <h3>Manage Tokens</h3>
      <Table bordered hover responsive>
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Token Number</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan="4" className="text-center">
                <Spinner size="sm" color="primary" /> Loading tokens...
              </td>
            </tr>
          ) : tokens.length > 0 ? (
            tokens.map((t) => (
              <tr key={t.id}>
                <td>{t.id}</td>
                <td>{t.tokenNumber}</td>
                <td>{t.status}</td>
                <td> 
                  <Button color="danger" onClick={() => removeToken(t.id)}>
                    Delete
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="text-center">
                No Tokens Found
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </div>
  );
};

export default ManageTokens;