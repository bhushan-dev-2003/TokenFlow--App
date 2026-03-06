import React, { useState } from "react";
import classNames from "classnames";
import {
  Container,
  Row,
  Col,
  Nav,
  NavItem,
  NavLink,
  TabContent,
  TabPane
} from "reactstrap";
import Base from "../../Components/Base";

import CallNextToken from "./CallNextToken";
import CurrentToken from "./CurrentToken";
import TokenQueue from "./TokenQueue";
import CounterProfile from "./CounterProfile";

import "./counter.css"; // Custom CSS
 
const CounterDashboard = () => {
  const [activeTab, setActiveTab] = useState("1");
  const [currentToken, setCurrentToken] = useState(null);

  const toggle = (tab) => {
    if (activeTab !== tab) setActiveTab(tab);
  };

  return (
    <Base>
      <Container fluid className="mt-4">
        <Row>

          {/* Sidebar */}
          <Col md="3" className="sidebar">
  
            <Nav vertical pills className="sidebar-nav">
              <NavItem>
                <NavLink
                  className={classNames("sidebar-link", { active: activeTab === "1" })}
                  onClick={() => toggle("1")}
                >
                  Call Token
                </NavLink>
              </NavItem>

              <NavItem>
                <NavLink
                  className={classNames("sidebar-link", { active: activeTab === "2" })}
                  onClick={() => toggle("2")}
                >
                  Current Token
                </NavLink>
              </NavItem>

              <NavItem>
                <NavLink
                  className={classNames("sidebar-link", { active: activeTab === "3" })}
                  onClick={() => toggle("3")}
                >
                  Token Queue
                </NavLink>
              </NavItem>


              <NavItem>
                <NavLink
                  className={classNames("sidebar-link", { active: activeTab === "4" })}
                  onClick={() => toggle("4")}
                >
                  Counter Profile
                </NavLink>
              </NavItem>

              
            </Nav>
          </Col>

          {/* Main Content */}
          <Col md="9" className="content-area">
            <TabContent activeTab={activeTab}>
              <TabPane tabId="1">
                <CallNextToken setCurrentToken={setCurrentToken} />
              </TabPane>

              <TabPane tabId="2">
                <CurrentToken
                  currentToken={currentToken}
                  setCurrentToken={setCurrentToken}
                />
              </TabPane>

              <TabPane tabId="3">
                <TokenQueue />
              </TabPane>

               

              <TabPane tabId="4">
                <CounterProfile />
              </TabPane>
            </TabContent>
          </Col>

        </Row>
      </Container>
    </Base>
  );
};

export default CounterDashboard;