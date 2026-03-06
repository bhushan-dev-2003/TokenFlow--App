import React, { useEffect, useState } from "react";
import { Table, Button, Container, Badge } from "reactstrap";
import {
  deleteCounter,
  getAllCounters,
  updateCounterStatus
} from "../../service/admin-service";

const ManageCounters = () => {

  const [counters, setCounters] = useState([]);

  useEffect(() => {
    loadCounters();
  }, []);

  // Load all counters
  const loadCounters = () => {
    getAllCounters()
      .then((response) => {
        setCounters(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  };

  // Delete counter
  const handleDelete = (id) => {

    if (window.confirm("Are you sure you want to delete this counter?")) {

      deleteCounter(id)
        .then(() => {
          setCounters(counters.filter((c) => c.id !== id));
        })
        .catch((error) => console.log(error));

    }

  };

  // Activate / Deactivate counter
  const toggleStatus = (counter) => {

    const newStatus = !counter.active;

    updateCounterStatus(counter.id, newStatus)
      .then(() => {

        const updatedCounters = counters.map((c) => {
          if (c.id === counter.id) {
            return { ...c, active: newStatus };
          }
          return c;
        });

        setCounters(updatedCounters);

      })
      .catch((error) => console.log(error));

  };

  return (

    <Container className="mt-4">

      <h3 className="mb-4">Manage Counters</h3>

      <Table bordered hover responsive>

        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Counter Name</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>

          {counters.length > 0 ? (

            counters.map((counter) => (

              <tr key={counter.id}>

                <td>{counter.id}</td>

                <td>{counter.counterName}</td>

                <td>

                  {counter.active === true ? (
                    <Badge color="success">Active</Badge>
                  ) : (
                    <Badge color="secondary">Inactive</Badge>
                  )}

                </td>

                <td>

                  <Button
                    color={counter.active ? "warning" : "success"}
                    size="sm"
                    className="me-2"
                    onClick={() => toggleStatus(counter)}
                  >
                    {counter.active ? "Deactivate" : "Activate"}
                  </Button>

                  <Button
                    color="danger"
                    size="sm"
                    onClick={() => handleDelete(counter.id)}
                  >
                    Delete
                  </Button>

                </td>

              </tr>

            ))

          ) : (

            <tr>
              <td colSpan="4" className="text-center">
                No Counters Found
              </td>
            </tr>

          )}

        </tbody>

      </Table>

    </Container>

  );

};

export default ManageCounters;