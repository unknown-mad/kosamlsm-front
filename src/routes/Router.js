// import { lazy } from "react";
// import { Navigate } from "react-router-dom";
// import ProtectedRoute from "../ProtectedRoute";

// // All peday components
// import Dashboard from "../Dashboard";
// import Login from "../Login.jsx";
// import CustomerList from "../peday/CustomerList.jsx";
// import LoanList from "../peday/LoanList.jsx";
// import CollectionList from "../peday/CollectionList.jsx";
// import DisbursementList from "../peday/DisbursementList.jsx";
// import EmployeeList from "../peday/EmployeeList.jsx";
// import CreditUnderwriting from "../peday/CreditUnderWriting.jsx";
// import OverdueList from "../peday/OverdueList.jsx";
// import TodayEmiSchedule from "../peday/TodayEmiSchedule.jsx";
// import ProductList from "../peday/ProductList.jsx";
// import RejectLoanList from "../peday/RejectedLoanList.jsx";
// import Payment from "../peday/Payment.jsx";
// import LoginFee from "../peday/LoginFee.jsx";
// import Reporting from "../peday/reporting/Reporting.jsx";
// import PayoutRequest from "../peday/PayoutRequest.jsx";
// import CustomerView from "../peday/CustomerView.jsx";
// import LoanView from "../peday/LonaView.jsx";
// import DisbursementView from "../peday/DisbursementView.jsx";
// import EmployeeView from "../peday/EmployeeView.jsx";
// import EmployeeForm from "../peday/EmployeeForm.jsx";
// import Privilege from "../peday/Privilege.jsx";
// import AddProduct from "../peday/AddProduct.jsx";
// import Blocked from "../peday/Blocked.jsx";
// import RuleEngine from "../peday/RuleEngine.jsx";
// import BreRulesList from "../peday/BreRulesList.jsx";
// import RejectSummary from "../peday/RejectSummary.jsx"; 
// import SoftApprovalList from "../peday/SoftApprovalList.jsx"; 
// import BreButton from "../layouts/loader/BreButton.jsx"; 
// import BreRulesAgentList from "../peday/BreRulesAgentList.jsx";
// import StepStatus from "layouts/loader/StepStatus.jsx";





// // Lazy load layout
// const FullLayout = lazy(() => import("../layouts/FullLayout.js"));

// // Helper function to check if user is logged in
// const isLoggedIn = () => !!localStorage.getItem("authToken");

// const ThemeRoutes = [
//   { path: "/Login", element: <Login /> },
//   {
//     path: "/",
//     element: <FullLayout />,
//     children: [
//       // Root redirect depends on login status
//       { path: "/", element: <Navigate to={isLoggedIn() ? "/Dashboard" : "/Login"} replace /> },
//       { path: "/Dashboard", element: <ProtectedRoute element={<Dashboard />} /> },

//       // Protected Routes
//       { path: "/CustomerList", element: <ProtectedRoute element={<CustomerList />} privilegeKey="customerTabView" /> },
//       { path: "/LoanList", element: <ProtectedRoute element={<LoanList />} privilegeKey="loanTabView" /> },
//       { path: "/CollectionList", element: <ProtectedRoute element={<CollectionList />} privilegeKey="collectionTabView" /> },
//       { path: "/DisbursementList", element: <ProtectedRoute element={<DisbursementList />} privilegeKey="disbursementTabView" /> },
//       { path: "/EmployeeList", element: <ProtectedRoute element={<EmployeeList />} privilegeKey="employeeTabView" /> },
//       { path: "/CreditUnderwriting", element: <ProtectedRoute element={<CreditUnderwriting />} privilegeKey="creditTabView" /> },
//       { path: "/OverdueList", element: <ProtectedRoute element={<OverdueList />} privilegeKey="overDewTabView" /> },
//       { path: "/TodayEmiSchedule", element: <ProtectedRoute element={<TodayEmiSchedule />} privilegeKey="todayEmiTabView" /> },
//       { path: "/ProductList", element: <ProtectedRoute element={<ProductList />} privilegeKey="productTabView" /> },
//       { path: "/RejectLoanList", element: <ProtectedRoute element={<RejectLoanList />} privilegeKey="rejectTabView" /> },
//       { path: "/Payment", element: <ProtectedRoute element={<Payment />} privilegeKey="paymentTabView" /> },
//       { path: "/LoginFee", element: <ProtectedRoute element={<LoginFee />} privilegeKey="LoginTabView" /> },
//       { path: "/StepStatus", element: <ProtectedRoute element={<StepStatus />} privilegeKey="appStatusView" /> },
//       { path: "/Reporting", element: <ProtectedRoute element={<Reporting />} privilegeKey="reportingTabView" /> },
//       { path: "/PayoutRequest", element: <ProtectedRoute element={<PayoutRequest />} privilegeKey="payoutRequestTabView" /> },
//      // Inside ThemeRoutes children
//       { path: "/Blocked", element: <ProtectedRoute element={<Blocked />} privilegeKey="blockTabView"/> },

//       // Detail views
//       { path: "/CustomerView", element: <ProtectedRoute element={<CustomerView />} privilegeKey="customerDetailsView" /> },
//       { path: "/LoanView", element: <ProtectedRoute element={<LoanView />} privilegeKey="loanDetailsView" /> },
//       { path: "/DisbursementView", element: <ProtectedRoute element={<DisbursementView />} privilegeKey="disbursementDetailsView" /> },
//       { path: "/EmployeeView", element: <ProtectedRoute element={<EmployeeView />} privilegeKey="employeeEdit" /> },
//       { path: "/EmployeeForm", element: <ProtectedRoute element={<EmployeeForm />} privilegeKey="addEmployeeTabView" /> },
//       { path: "/RuleEngine", element: <ProtectedRoute element={<RuleEngine />} privilegeKey="creditTabView" /> },
//       { path: "/BreRulesList", element: <ProtectedRoute element={<BreRulesList />} privilegeKey="creditTabView" /> },
//      { path: "/RejectSummary", element: <ProtectedRoute element={<RejectSummary />} privilegeKey="rejectTabView" /> }, 
//      { path: "/SoftApprovalList", element: <ProtectedRoute element={<SoftApprovalList />} privilegeKey="creditTabView" /> },
//      { path: "/BreRulesAgentList", element: <ProtectedRoute element={<BreRulesAgentList />} privilegeKey="creditTabView" /> },





//       // Admin Only
//       { path: "/Privilege", element: <ProtectedRoute element={<Privilege />} privilegeKey="privilegeTabView" /> },
//       { path: "/AddProduct", element: <ProtectedRoute element={<AddProduct />} privilegeKey="addProductView" /> },
//       { path: "/BreButton", element: <ProtectedRoute element={<BreButton />} privilegeKey="breButtonView" /> },

//     ],
//   },
// ];

// export default ThemeRoutes;
