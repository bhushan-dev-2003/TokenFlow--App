import React, { useContext, useState } from "react";
import {
  Navbar,
  NavbarBrand,
  NavbarToggler,
  Collapse,
  Nav,
  NavItem,
  NavLink,
  Button
} from "reactstrap";
import { Link, useNavigate } from "react-router-dom";
import userContext from "../Context/userContext";
import { doLogout } from "../Auth/Index";

const CustomNavbar = () => {

  const { user, setUser } = useContext(userContext);
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const toggle = () => setIsOpen(!isOpen);

  const logout = () => {
    doLogout(() => {
      setUser({
        data: null,
        login: false,
        role: null
      });
      navigate("/login");
    });
  };

  const role = user?.role;

  return (
    <Navbar color="dark" dark expand="md" className="px-4">
      <NavbarBrand tag={Link} to="/">
        Token Management
      </NavbarBrand>

      <NavbarToggler onClick={toggle} />
      <Collapse isOpen={isOpen} navbar>
        <Nav className="ms-auto" navbar>

          {/* Public Links - Home, About, Contact */}
          <NavItem>
            <NavLink tag={Link} to="/">
              Home
            </NavLink>
          </NavItem>
          <NavItem>
            <NavLink tag={Link} to="/about">
              About
            </NavLink>
          </NavItem>
          <NavItem>
            <NavLink tag={Link} to="/contact">
              Contact
            </NavLink>
          </NavItem>

            <NavItem>
            <NavLink tag={Link} to="/service">
              Service
            </NavLink>
          </NavItem>

          {/* If Not Logged In */}
          {!user?.login && (
            <>
              <NavItem>
                <NavLink tag={Link} to="/login">
                  Login
                </NavLink>
              </NavItem>
              <NavItem>
                <NavLink tag={Link} to="/register">
                  Register
                </NavLink>
              </NavItem>
            </>
          )}

          {/* ADMIN MENU */}
          {user?.login && role === "ADMIN" && (
            <>
              <NavItem>
                <NavLink tag={Link} to="/admin/dashboard">
                  Admin Dashboard
                </NavLink>
              </NavItem>
              <NavItem>
                <NavLink tag={Link} to="/admin/manage-users">
                  Manage Users
                </NavLink>
              </NavItem>
            </>
          )}

          {/* COUNTER STAFF MENU */}
          {user?.login && role === "COUNTER_STAFF" && (
            <>
              <NavItem>
                <NavLink tag={Link} to="/counter/dashboard">
                  Counter Dashboard
                </NavLink>
              </NavItem>
              <NavItem>
                <NavLink tag={Link} to="/counter/tokens">
                  Manage Tokens
                </NavLink>
              </NavItem>
            </>
          )}

          {/* NORMAL USER MENU */}
          {user?.login && role === "NORMAL_USER" && (
            <>
              <NavItem>
                <NavLink tag={Link} to="/user/dashboard">
                  User Dashboard
                </NavLink>
              </NavItem>
              <NavItem>
                <NavLink tag={Link} to="/user/tokens">My Tokens</NavLink>
              </NavItem>
            </>
          )}

          {/* Logout Button */}
          {user?.login && (
            <NavItem className="ms-3">
              <Button color="danger" size="sm" onClick={logout}>
                Logout
              </Button>
            </NavItem>
          )}

        </Nav>
      </Collapse>
    </Navbar>
  );
};

export default CustomNavbar;