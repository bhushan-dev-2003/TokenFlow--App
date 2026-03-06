import React, { useEffect, useState } from "react";
import { Card, CardBody, Spinner, Badge } from "reactstrap";
import { getCounterProfile } from "../../service/counter-service";
import "./counter.css";

const CounterProfile = ({ counterId = 1 }) => { // default counterId = 1
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProfile();
  }, [counterId]);

  const fetchProfile = () => {
    setLoading(true);
    getCounterProfile(counterId) // Pass counterId here
      .then((res) => {
        setProfile(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.log("Profile fetch error:", err);
        setError("Unable to load counter profile");
        setLoading(false);
      });
  };

  if (loading) {
    return (
      <Card className="shadow p-4 text-center">
        <Spinner color="primary" />
        <p>Loading counter profile...</p>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="shadow p-4 text-center">
        <p className="text-danger">{error}</p>
      </Card>
    );
  }

  return (
    <Card className="counter-profile-card shadow">
      <CardBody>
        <h4 className="card-title">Counter Profile</h4>
        <p><strong>Counter Name:</strong> {profile.counterName}</p>
        <p>
          <strong>Status:</strong>{" "}
          <Badge color={profile.active ? "success" : "danger"}>
            {profile.active ? "Active" : "Inactive"}
          </Badge>
        </p>
      </CardBody>
    </Card>
  );
};

export default CounterProfile;