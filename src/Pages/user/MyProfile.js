import React, { useEffect, useState } from "react";
import { Card, CardBody, CardTitle, Row, Col, Button, Spinner, Alert } from "reactstrap";
import { getLoginUserDetails } from "../../Auth/Index";
import { useNavigate } from "react-router-dom";
import "./MyProfile.css";

const DEFAULT_AVATAR = "https://www.w3schools.com/howto/img_avatar.png";

const MyProfile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const currentUser = getLoginUserDetails();
      if (!currentUser) setError("User not logged in");
      else setUser(currentUser);
    } catch (err) {
      console.error("Error loading user:", err);
      setError("Failed to load user profile");
    } finally {
      setLoading(false);
    }
  }, []);

  if (loading) {
    return (
      <div className="my-profile-spinner">
        <Spinner color="primary" style={{ width: "3rem", height: "3rem" }} />
      </div>
    );
  }

  if (error) return <Alert color="danger">{error}</Alert>;
  if (!user) return <Alert color="warning">No user information available.</Alert>;

  return (
    <Card className="my-profile-card shadow-lg">
      <CardBody className="p-4">
        <div className="profile-header text-center">
          <img
            src={user.avatar || DEFAULT_AVATAR}
            alt="Profile"
            className="profile-img"
          />
          <CardTitle tag="h2" className="my-profile-title mt-3">
            {user.name || "User"}
          </CardTitle>
          {user.role && <span className="profile-role badge">{user.role}</span>}
        </div>

        <div className="profile-details mt-4">
          <Row className="mb-3">
            <Col sm="4" className="profile-label">Email:</Col>
            <Col sm="8" className="profile-value">{user.email || "-"}</Col>
          </Row>

          <Row className="mb-3">
            <Col sm="4" className="profile-label">Status:</Col>
            <Col sm="8">
              <span className={`badge ${user.active ? "badge-success" : "badge-danger"}`}>
                {user.active ? "Active" : "Inactive"}
              </span>
            </Col>
          </Row>
        </div>

        <div className="text-center mt-4">
          <Button className="my-profile-button" onClick={() => navigate("/update-profile")}>
            Edit Profile
          </Button>
        </div>
      </CardBody>
    </Card>
  );
};

export default MyProfile;