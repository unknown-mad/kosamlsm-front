import React, { useState, useEffect } from "react";
import { Button, Nav, NavItem, Collapse } from "reactstrap";
import { Link, useLocation } from "react-router-dom";
import kosamLogo from "../assets/images/logos/kosam-logo.png";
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
    title: "OverDue",
    href: "/OverDueList",
    icon: "bi bi-exclamation-circle",
    privilegeKey: "overDewTabView",
  },
  {
    title: "Reporting",
    href: "/Reporting",
    icon: "bi bi-graph-up",
    privilegeKey: "reportingTabView",
  },
];

const loanAccountItems = [
  { title: "Loan", href: "/LoanList", icon: "bi bi-cash-stack", privilegeKey: "loanTabView" },
  { title: "Disbursement", href: "/DisbursementList", icon: "bi bi-bank", privilegeKey: "disbursementTabView" },
  { title: "Reject", href: "/RejectLoanList", icon: "bi bi-x-circle", privilegeKey: "rejectTabView" },
];

const configItems = [
  { title: "Employees", href: "/EmployeeList", icon: "bi bi-person-badge", privilegeKey: "employeeTabView" },
  { title: "Product", href: "/ProductList", icon: "bi bi-box-seam", privilegeKey: "productTabView" },
  { title: "Credit Under Writing", href: "/CreditUnderWriting", icon: "bi bi-journal-check", privilegeKey: "creditTabView" },
  { title: "Privilege", href: "/Privilege", icon: "bi bi-shield-lock", privilegeKey: "privilegeTabView" },
  { title: "BRE Button", href: "/BreButton", icon: "bi bi-cpu", privilegeKey: "breButtonView" },
  { title: "Wallet", href: "/Wallet", icon: "bi bi-wallet2", privilegeKey: "walletTabView" },
];

const mandateItems = [
  { title: "UPI Auto Pay", href: "/MandateRegistration", icon: "bi bi-credit-card", privilegeKey: "MandateRegistrationView" },
];

const repaymentItems = [
  { title: "Collection", href: "/CollectionList", icon: "bi bi-wallet2", privilegeKey: "collectionTabView" },
  { title: "Login Fee", href: "/LoginFee", icon: "bi bi-wallet2", privilegeKey: "LoginTabView" },
  { title: "Payment", href: "/Payment", icon: "bi bi-credit-card", privilegeKey: "paymentTabView" },
  { title: "Recurring Payments", href: "/RecurringPayments", icon: "bi bi-arrow-repeat", privilegeKey: "MandateRegistrationView" },
  { title: "Today Emi Schedule", href: "/TodayEmiSchedule", icon: "bi bi-calendar-check", privilegeKey: "todayEmiTabView" },
];

const Sidebar = () => {
  const [logoKey, setLogoKey] = useState(0);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const handler = () => setLogoKey((k) => k + 1);
    window.addEventListener("sidebarLogoUpdated", handler);
    return () => window.removeEventListener("sidebarLogoUpdated", handler);
  }, []);
  const [configOpen, setConfigOpen] = useState(false);
  const [repaymentOpen, setRepaymentOpen] = useState(false);
  const [loanAccountOpen, setLoanAccountOpen] = useState(false);
  const [mandateOpen, setMandateOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (configItems.some((c) => location.pathname === c.href)) setConfigOpen(true);
    if (repaymentItems.some((r) => location.pathname === r.href)) setRepaymentOpen(true);
    if (loanAccountItems.some((l) => location.pathname === l.href)) setLoanAccountOpen(true);
    if (mandateItems.some((m) => location.pathname === m.href)) setMandateOpen(true);
  }, [location.pathname]);

  const showMobilemenu = () => {
    document.getElementById("sidebarArea").classList.toggle("showSidebar");
  };

  const toggleCollapse = () => {
    const el = document.getElementById("sidebarArea");
    if (el) {
      el.classList.toggle("collapsed");
    }
    setCollapsed((prev) => !prev);
  };

  const privilege = getPrivilegeList(); 

  return (
    <div className="sidebarfixed d-flex flex-column h-100">
      <div className="sidebar-header">
        <div className="d-flex align-items-center">
          <Link to="/" className="d-flex align-items-center gap-2 text-decoration-none">
            <img
              src={localStorage.getItem("customSidebarLogo") || kosamLogo}
              alt="Logo"
              key={logoKey}
              style={{ height: 44, objectFit: "contain" }}
            />
            <span className="sidebar-brand-text">
              KOSAM <span className="sidebar-brand-accent">FINTECH</span>
            </span>
          </Link>
          <span className="ms-auto d-lg-none">
            <Button
              close
              size="sm"
              className="ms-auto d-lg-none text-white"
              onClick={() => showMobilemenu()}
            ></Button>
          </span>
        </div>
      </div>
      <div className="p-3 pt-4 mt-2">
        <Nav vertical className="sidebarNav">
          {navigation.map((navi, index) => (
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
          ))}
          <NavItem className="sidenav-bg">
            <button
              type="button"
              className={`w-100 d-flex align-items-center nav-link py-3 text-start border-0 bg-transparent ${
                loanAccountOpen || loanAccountItems.some((l) => location.pathname === l.href)
                  ? "text-primary"
                  : "text-secondary"
              }`}
              onClick={() => setLoanAccountOpen(!loanAccountOpen)}
            >
              <i className="bi bi-bank2"></i>
              <span className="ms-3 d-inline-block">Loan Account</span>
              <i className={`bi ${loanAccountOpen ? "bi-chevron-up" : "bi-chevron-down"} ms-auto`}></i>
            </button>
            <Collapse isOpen={loanAccountOpen}>
              <Nav vertical className="sidebarNav ps-4">
                {loanAccountItems.map((item, idx) => (
                  <NavItem key={idx} className="sidenav-bg">
                    <Link
                      to={item.href}
                      className={
                        location.pathname === item.href
                          ? "text-primary nav-link py-2"
                          : "nav-link text-secondary py-2"
                      }
                    >
                      <i className={item.icon}></i>
                      <span className="ms-2 d-inline-block">{item.title}</span>
                    </Link>
                  </NavItem>
                ))}
              </Nav>
            </Collapse>
          </NavItem>
          <NavItem className="sidenav-bg">
            <button
              type="button"
              className={`w-100 d-flex align-items-center nav-link py-3 text-start border-0 bg-transparent ${
                mandateOpen || mandateItems.some((m) => location.pathname === m.href)
                  ? "text-primary"
                  : "text-secondary"
              }`}
              onClick={() => setMandateOpen(!mandateOpen)}
            >
              <i className="bi bi-file-earmark-lock"></i>
              <span className="ms-3 d-inline-block">Mandate</span>
              <i className={`bi ${mandateOpen ? "bi-chevron-up" : "bi-chevron-down"} ms-auto`}></i>
            </button>
            <Collapse isOpen={mandateOpen}>
              <Nav vertical className="sidebarNav ps-4">
                {mandateItems.map((item, idx) => (
                  <NavItem key={idx} className="sidenav-bg">
                    <Link
                      to={item.href}
                      className={
                        location.pathname === item.href
                          ? "text-primary nav-link py-2"
                          : "nav-link text-secondary py-2"
                      }
                    >
                      <i className={item.icon}></i>
                      <span className="ms-2 d-inline-block">{item.title}</span>
                    </Link>
                  </NavItem>
                ))}
              </Nav>
            </Collapse>
          </NavItem>
          <NavItem className="sidenav-bg">
            <button
              type="button"
              className={`w-100 d-flex align-items-center nav-link py-3 text-start border-0 bg-transparent ${
                repaymentOpen || repaymentItems.some((r) => location.pathname === r.href)
                  ? "text-primary"
                  : "text-secondary"
              }`}
              onClick={() => setRepaymentOpen(!repaymentOpen)}
            >
              <i className="bi bi-wallet2"></i>
              <span className="ms-3 d-inline-block">Repayment</span>
              <i className={`bi ${repaymentOpen ? "bi-chevron-up" : "bi-chevron-down"} ms-auto`}></i>
            </button>
            <Collapse isOpen={repaymentOpen}>
              <Nav vertical className="sidebarNav ps-4">
                {repaymentItems.map((item, idx) => (
                  <NavItem key={idx} className="sidenav-bg">
                    <Link
                      to={item.href}
                      className={
                        location.pathname === item.href
                          ? "text-primary nav-link py-2"
                          : "nav-link text-secondary py-2"
                      }
                    >
                      <i className={item.icon}></i>
                      <span className="ms-2 d-inline-block">{item.title}</span>
                    </Link>
                  </NavItem>
                ))}
              </Nav>
            </Collapse>
          </NavItem>
          <NavItem className="sidenav-bg">
            <button
              type="button"
              className={`w-100 d-flex align-items-center nav-link py-3 text-start border-0 bg-transparent ${
                configOpen || configItems.some((c) => location.pathname === c.href)
                  ? "text-primary"
                  : "text-secondary"
              }`}
              onClick={() => setConfigOpen(!configOpen)}
            >
              <i className="bi bi-gear"></i>
              <span className="ms-3 d-inline-block">Configuration</span>
              <i className={`bi ${configOpen ? "bi-chevron-up" : "bi-chevron-down"} ms-auto`}></i>
            </button>
            <Collapse isOpen={configOpen}>
              <Nav vertical className="sidebarNav ps-4">
                {configItems.map((item, idx) => (
                  <NavItem key={idx} className="sidenav-bg">
                    <Link
                      to={item.href}
                      className={
                        location.pathname === item.href
                          ? "text-primary nav-link py-2"
                          : "nav-link text-secondary py-2"
                      }
                    >
                      <i className={item.icon}></i>
                      <span className="ms-2 d-inline-block">{item.title}</span>
                    </Link>
                  </NavItem>
                ))}
              </Nav>
            </Collapse>
          </NavItem>
        </Nav>
      </div>
      <div className="p-3 mt-auto pt-3">
        <Button
          color="light"
          size="sm"
          className="w-100 d-flex align-items-center justify-content-center sidebar-toggle-btn"
          onClick={toggleCollapse}
        >
          <i className={collapsed ? "bi bi-chevron-double-right" : "bi bi-chevron-double-left"}></i>
          <span className="ms-2 d-none d-lg-inline">
            {collapsed ? "Expand" : "Collapse"}
          </span>
        </Button>
      </div>
    </div>
  );
};

export default Sidebar;
