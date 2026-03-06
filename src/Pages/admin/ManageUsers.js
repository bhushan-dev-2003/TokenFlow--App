import React, { useEffect, useState } from "react";
import { Table, Button, Badge, Container } from "reactstrap";
import { deleteUser, getAllUsers, updateUserStatus } from "../../service/admin-service";

const ManageUsers = () => {
  const [users, setUsers] = useState([]);

  // Load users on component mount
  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = () => {
    getAllUsers()
      .then((res) => {
        console.log("Users fetched:", res.data);
        setUsers(res.data);
      })
      .catch((err) => {
        console.error("Error fetching users:", err.response || err);
        alert("Failed to load users");
      });
  };

  // Delete a user
  const removeUser = (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    deleteUser(id)
      .then((res) => {
        console.log("Delete response:", res);
        setUsers((prev) => prev.filter((u) => u.id !== id));
        alert("User deleted successfully");
      })
      .catch((err) => {
        console.error("Delete error:", err.response || err);
        alert(err.response?.data?.message || "Delete failed");
      });
  };

  // Toggle user status (activate/deactivate)
  const toggleStatus = (user) => {
    const newStatus = !user.active;

    updateUserStatus(user.id, newStatus)
      .then((res) => {
        console.log("Status update response:", res);
        setUsers((prev) =>
          prev.map((u) => (u.id === user.id ? { ...u, active: newStatus } : u))
        );
        alert(`User ${newStatus ? "activated" : "deactivated"} successfully`);
      })
      .catch((err) => {
        console.error("Status update error:", err.response || err);
        alert("Failed to update user status");
      });
  };

  return (
    <Container className="mt-4">
      <h3 className="mb-3">Manage Users</h3>
      <Table bordered hover responsive>
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>
                  {u.active ? (
                    <Badge color="success">Active</Badge>
                  ) : (
                    <Badge color="secondary">Inactive</Badge>
                  )}
                </td>
                <td>
                  <Button
                    size="sm"
                    color={u.active ? "warning" : "success"}
                    className="me-2"
                    onClick={() => toggleStatus(u)}
                  >
                    {u.active ? "Deactivate" : "Activate"}
                  </Button>
                  <Button size="sm" color="danger" onClick={() => removeUser(u.id)}>
                    Delete
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center">
                No Users Found
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </Container>
  );
};

export default ManageUsers;