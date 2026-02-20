import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Navbar,
  Collapse,
  Nav,
  DropdownToggle,
  DropdownMenu,
  DropdownItem,
  Dropdown,
  Button,
} from "reactstrap";
import user1 from "../assets/images/users/user1.jpg";
import getPrivilegeList from "../peday/PrivilegeList";

const Header = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [dropdownOpen, setDropdownOpen] = React.useState(false);
  const navigate = useNavigate();
  const privilegeList = getPrivilegeList();

  const toggle = () => setDropdownOpen((prevState) => !prevState);
  const Handletoggle = () => setIsOpen(!isOpen);

  const showMobilemenu = () => {
    const sidebarArea = document.getElementById("sidebarArea");
    if (sidebarArea) {
      sidebarArea.classList.toggle("showSidebar");
    }
  };

   // Get username from localStorage
  const username = localStorage.getItem("username") || "User";
  const [collectionBalance, setCollectionBalance] = useState("₹ 0");

  useEffect(() => {
    const collectionStored = localStorage.getItem("collectionBalance");
    if (collectionStored) setCollectionBalance(collectionStored);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("authToken"); // or sessionStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <Navbar color="primary" dark expand="md">
      <div className="d-flex align-items-center">
        <Button
          color="primary"
          className="d-lg-none"
          onClick={showMobilemenu}
        >
          <i className="bi bi-list"></i>
        </Button>
      </div>

      <div className="hstack gap-2">
        <Button
          color="primary"
          size="sm"
          className="d-sm-block d-md-none"
          onClick={Handletoggle}
        >
          {isOpen ? (
            <i className="bi bi-x"></i>
          ) : (
            <i className="bi bi-three-dots-vertical"></i>
          )}
        </Button>
      </div>

      <Collapse navbar isOpen={isOpen}>
        <Nav className="me-auto" navbar></Nav>
        <div className="d-flex align-items-center me-3">
          <i className="bi bi-cash-coin me-2 text-white"></i>
          <span className="text-white fw-bold">{collectionBalance}</span>
        </div>
        <Dropdown isOpen={dropdownOpen} toggle={toggle}>
          <DropdownToggle color="primary">
            <img
              src={user1}
              alt="profile"
              className="rounded-circle"
              width="40"
            />
          </DropdownToggle>
          <DropdownMenu>
            <DropdownItem header>Hello, {username}</DropdownItem>
            <DropdownItem onClick={() => navigate("/EditProfile")}>Edit Profile</DropdownItem>
            <DropdownItem divider />
            <DropdownItem onClick={() => navigate("/EmiCalculator")}><i className="bi bi-calculator me-2"></i> EMI Calculator</DropdownItem>
            <DropdownItem onClick={() => navigate("/PayoutRequest")}><i className="bi bi-wallet2 me-2"></i> Payout Request</DropdownItem>
            <DropdownItem onClick={() => navigate("/StepStatus")}><i className="bi bi-gear me-2"></i> App Status</DropdownItem>
            <DropdownItem divider />
            {privilegeList.privilegeTabView && (
            <DropdownItem onClick={() => navigate("/Privilege")}> <i className="bi bi-shield-lock me-2"></i> Privilege</DropdownItem>
            )}
             {privilegeList.addEmployeeTabView && (
            <DropdownItem onClick={() => navigate("/employeeform")}><i className="bi bi-person-plus me-2"></i> Add Employee</DropdownItem>
             )}
            {privilegeList.blockTabView && (
            <DropdownItem onClick={() => navigate("/Blocked")}><i className="bi bi-geo-alt-fill me-2"></i> Blocked Areas </DropdownItem>
            )}
            {privilegeList.breButtonView && (
            <DropdownItem onClick={() => navigate("/BreButton")}><i className="bi bi-cpu-fill me-2"></i> Rule Engine </DropdownItem>
            )}
            <DropdownItem divider />
             
            <DropdownItem onClick={handleLogout}><i className="bi bi-box-arrow-right me-2"></i>Logout</DropdownItem>
          </DropdownMenu>
        </Dropdown>
      </Collapse>
    </Navbar>
  );
};

export default Header;
