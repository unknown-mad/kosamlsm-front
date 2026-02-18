import { Button, Nav, NavItem } from "reactstrap";
import Logo from "./Logo";
import { Link, useLocation } from "react-router-dom";
import getPrivilegeList from "../peday/PrivilegeList";

const navigation = [
  {
    title: "Dashboard",
    href: "/Dashboard",
    icon: "bi bi-speedometer2",
    // no privilege key → always visible
  },
  {
    title: "Customer",
    href: "/CustomerList",
    icon: "bi bi-people",
    privilegeKey: "customerTabView",
  },
  {
    title: "Loan",
    href: "/LoanList",
    icon: "bi bi-cash-stack",
    privilegeKey: "loanTabView",
  },
  {
    title: "Collection",
    href: "/CollectionList",
    icon: "bi bi-wallet2",
    privilegeKey: "collectionTabView",
  },
  {
    title: "Disbursment",
    href: "/DisbursementList",
    icon: "bi bi-bank",
    privilegeKey: "disbursementTabView",
  },
  {
    title: "Employees",
    href: "/EmployeeList",
    icon: "bi bi-person-badge",
    privilegeKey: "employeeTabView",
  },
  {
    title: "Credit Under Writing",
    href: "/CreditUnderWriting",
    icon: "bi bi-journal-check",
    privilegeKey: "creditTabView",
  },
  {
    title: "OverDue",
    href: "/OverDueList",
    icon: "bi bi-exclamation-circle",
    privilegeKey: "overDewTabView",
  },
  {
    title: "Today Emi Schedule",
    href: "/TodayEmiSchedule",
    icon: "bi bi-calendar-check",
    privilegeKey: "todayEmiTabView",
  },
    {
    title: "Payment",
    href: "/Payment",
     icon: "bi bi-credit-card",
    privilegeKey: "paymentTabView",
  },
   {
    title: "LoginFee",
    href: "/LoginFee",
     icon: "bi bi-wallet2",
    privilegeKey: "LoginTabView",
  },
  {
    title: "Product",
    href: "/ProductList",
    icon: "bi bi-box-seam",
    privilegeKey: "productTabView",
  },
    {
    title: "UPI Autopay",
    href: "/MandateRegistration",
    icon: "bi bi-credit-card",
    privilegeKey: "MandateRegistrationView",
  },
  {
    title: "Reject",
    href: "/RejectLoanList",
    icon: "bi bi-x-circle",
    privilegeKey: "rejectTabView",
  },
    {
    title: "EmiCalculator",
    href: "/EmiCalculator",
    icon:"bi bi-calculator",
    privilegeKey: "emiCalculateTabView",
  },

];

const Sidebar = () => {
  const showMobilemenu = () => {
    document.getElementById("sidebarArea").classList.toggle("showSidebar");
  };

  let location = useLocation();
  const privilege = getPrivilegeList(); 

  return (
    <div className="p-3 sidebarfixed">
      <div className="d-flex align-items-center">
        <Logo />
        <span className="ms-auto d-lg-none">
          <Button
            close
            size="sm"
            className="ms-auto d-lg-none"
            onClick={() => showMobilemenu()}
          ></Button>
        </span>
      </div>
      <div className="pt-4 mt-2">
        <Nav vertical className="sidebarNav">
          {navigation.map((navi, index) => {
            // 👇 hide if privilegeKey exists and user doesn’t have it
            if (navi.privilegeKey && !privilege[navi.privilegeKey]) {
              return null;
            }
            return (
              <NavItem key={index} className="sidenav-bg">
                <Link
                  to={navi.href}
                  className={
                    location.pathname === navi.href
                      ? "text-primary nav-link py-3"
                      : "nav-link text-secondary py-3"
                  }
                >
                  <i className={navi.icon}></i>
                  <span className="ms-3 d-inline-block">{navi.title}</span>
                </Link>
              </NavItem>
            );
          })}
        </Nav>
      </div>
    </div>
  );
};

export default Sidebar;
