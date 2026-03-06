import classNames from "classnames";
import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Nav,
  NavItem,
  NavLink,
  TabContent,
  TabPane,
} from "reactstrap";

 
 
import "./admin.css";
import DashboardHome from "./DashboardHome";
import ManageUsers from "./ManageUsers";
import ManageCounters from "./ManageCounters";
import ManageTokens from "./ManageTokens";
import AdminProfile from "./AdminProfile";
import Base from "../../Components/Base";
import CreateCounter from "./CreateCounters";
import DeleteCounter from "./DeleteCounters";
import AdminHome from "./AdminHome";
  
const AdminDashboard = () => {

  const [activeTab, setActiveTab] = useState("1");

  const toggle = (tab) => {
    if (activeTab !== tab) setActiveTab(tab);
  };

  return (
    <Base>
      <div className="dashboard-wrapper">
        <Container fluid>
          <Row>

            {/* ===== SIDEBAR ===== */}
            <Col md="3" lg="2" className="sidebar">

<div className="sidebar-title" style={{backgroundColor: 'black', color: 'white', padding: '15px', fontWeight: 'bold'}}>
  Admin Panel
</div>
              <Nav vertical pills className="mt-3">

                <NavItem>
                  <NavLink
                    className={classNames("sidebar-link", {
                      active: activeTab === "1",
                    })}
                    onClick={() => toggle("1")}
                  >
                    Dashboard
                  </NavLink>
                </NavItem>

                <NavItem>
                  <NavLink
                    className={classNames("sidebar-link", {
                      active: activeTab === "2",
                    })}
                    onClick={() => toggle("2")}
                  >
                    Manage Users
                  </NavLink>
                </NavItem>

                <NavItem>
                  <NavLink
                    className={classNames("sidebar-link", {
                      active: activeTab === "3",
                    })}
                    onClick={() => toggle("3")}
                  >
                    Manage Counters
                  </NavLink>
                </NavItem>

                <NavItem>
                  <NavLink
                    className={classNames("sidebar-link", {
                      active: activeTab === "4",
                    })}
                    onClick={() => toggle("4")}
                  >
                    Manage Tokens
                  </NavLink>
                </NavItem>

                      <NavItem>
                  <NavLink
                    className={classNames("sidebar-link", {
                      active: activeTab === "5",
                    })}
                    onClick={() => toggle("5")}
                  >
                    Create Counter
                   </NavLink>
                </NavItem>

               

                <NavItem>
                  <NavLink
                    className={classNames("sidebar-link", {
                      active: activeTab === "6",
                    })}
                    onClick={() => toggle("6")}
                  >
                    Update Profile
                  </NavLink>
                </NavItem>

                  <NavItem>
                  <NavLink
                    className={classNames("sidebar-link", {
                      active: activeTab === "7",
                    })}
                    onClick={() => toggle("7")}
                  >
                    Admin Profile
                  </NavLink>
                </NavItem>

               

              </Nav>
            </Col>

            {/* ===== MAIN CONTENT ===== */}

            <Col md="9" lg="10" className="content-area p-4">

              <div className="content-card">

                <TabContent activeTab={activeTab}>

                  <TabPane tabId="1">
                    <DashboardHome />
                  </TabPane>

                  <TabPane tabId="2">
                    <ManageUsers />
                  </TabPane>

                  <TabPane tabId="3">
                    <DeleteCounter/>
                   </TabPane>

                  <TabPane tabId="4">
                    <ManageTokens />
                  </TabPane>

                   
                  <TabPane tabId="5">
                    <CreateCounter />
                  </TabPane>

                  

                     <TabPane tabId="6">
                    <AdminProfile />
                  </TabPane>

                     

                    <TabPane tabId="7">
                    < AdminHome/>
                  </TabPane>

                  

                </TabContent>

              </div>

            </Col>

          </Row>
        </Container>
      </div>
    </Base>
  );
};

export default AdminDashboard;