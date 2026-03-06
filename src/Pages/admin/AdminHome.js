import React, { useEffect, useState } from "react";
import { Card, CardBody, CardTitle, Row, Col, Button, Spinner, Alert, Badge } from "reactstrap";
import { getLoginUserDetails } from "../../Auth/Index";
import { useNavigate } from "react-router-dom";
import "./admin.css";

const DEFAULT_AVATAR = "https://www.w3schools.com/howto/img_avatar.png";

const AdminHome = () => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const currentUser = getLoginUserDetails();
      if (!currentUser || currentUser.role !== "ADMIN") {
        setError("Admin not logged in");
      } else {
        setAdmin(currentUser);
      }
    } catch (err) {
      console.error("Error loading admin:", err);
      setError("Failed to load admin profile");
    } finally {
      setLoading(false);
    }
  }, []);

  if (loading) {
    return (
      <div className="admin-profile-spinner">
        <Spinner color="primary" style={{ width: "3rem", height: "3rem" }} />
      </div>
    );
  }

  if (error) return <Alert color="danger">{error}</Alert>;
  if (!admin) return <Alert color="warning">No admin information available.</Alert>;

  return (
    <Card className="admin-profile-card shadow-lg">
      <CardBody className="p-4">
        <div className="profile-header text-center">
          <img
            src={admin.avatar || DEFAULT_AVATAR}
            alt="Admin"
            className="profile-img"
          />
          <CardTitle tag="h2" className="admin-profile-title mt-3">
            {admin.name || "Admin"}
          </CardTitle>
          <Badge color="warning" className="mt-1">{admin.role}</Badge>
        </div>

        <div className="profile-details mt-4">
          <Row className="mb-3">
            <Col sm="4" className="profile-label">Email:</Col>
            <Col sm="8" className="profile-value">{admin.email || "-"}</Col>
          </Row>

          <Row className="mb-3">
            <Col sm="4" className="profile-label">Status:</Col>
            <Col sm="8">
              <Badge color={admin.active ? "success" : "danger"}>
                {admin.active ? "Active" : "Inactive"}
              </Badge>
            </Col>
          </Row>
        </div>

        <div className="text-center mt-4">
          <Button className="admin-profile-button" onClick={() => navigate("/update-admin")}>
            Edit Profile
          </Button>
        </div>
      </CardBody>
    </Card>
  );
};

export default AdminHome;