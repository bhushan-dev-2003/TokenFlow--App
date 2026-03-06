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

import UpdateProfile from "./UpdateProfile";
import SearchToken from "./SearchToken";
import TokenList from "./TokenList";
import CreateTokenForm from "./CreateTokenForm";
import "./user.css"
import Base from "../../Components/Base";
import MyProfile from "./MyProfile";

const UserDashboard = () => {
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
  User Panel
</div>
            <Nav vertical pills className="mt-3">
              <NavItem>
                <NavLink
                  className={classNames("sidebar-link", {
                    active: activeTab === "1",
                  })}
                  onClick={() => toggle("1")}
                >
                  Create Token
                </NavLink>
              </NavItem>

              <NavItem>
                <NavLink
                  className={classNames("sidebar-link", {
                    active: activeTab === "2",
                  })}
                  onClick={() => toggle("2")}
                >
                  My Tokens
                </NavLink>
              </NavItem>

              <NavItem>
                <NavLink
                  className={classNames("sidebar-link", {
                    active: activeTab === "3",
                  })}
                  onClick={() => toggle("3")}
                >
                  Search Token
                </NavLink>
              </NavItem>

              <NavItem>
                <NavLink
                  className={classNames("sidebar-link", {
                    active: activeTab === "4",
                  })}
                  onClick={() => toggle("4")}
                >
                  Update Profile
                </NavLink>
              </NavItem>

              <NavItem>
                <NavLink
                  className={classNames("sidebar-link", {
                    active: activeTab === "5",
                  })}
                  onClick={() => toggle("5")}
                >
                  My Profile
                </NavLink>
              </NavItem>
            </Nav>
          </Col>

          {/* ===== MAIN CONTENT ===== */}
          <Col md="9" lg="10" className="content-area p-4">
            <div className="content-card">
              <TabContent activeTab={activeTab}>
                <TabPane tabId="1">
                  <CreateTokenForm  />
                </TabPane>
                <TabPane tabId="2">
                  <TokenList />
                </TabPane>
                <TabPane tabId="3">
                  <SearchToken />
                </TabPane>
                <TabPane tabId="4">
                  <UpdateProfile />
                </TabPane>
                 <TabPane tabId="5">
                  <MyProfile/>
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

export default UserDashboard;