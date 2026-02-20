import React, { useState, useEffect } from "react";  // <-- Add this import
import { Col, Row } from "reactstrap";
import SalesChart from "components/dashboard/SalesChart";
import Feeds from "components/dashboard/Feeds";
import ProjectTables from "components/dashboard/ProjectTable";
import TopCards from "components/dashboard/TopCards";
import axiosInstance from "./request";  // <-- Adjust path to inside src
import { URL } from "./api";             // <-- Adjust path to inside src
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [counts, setCounts] = useState({
    "Approved Customer": 0,
    "Disbursed Loan": 0,
    "Today Customer": 0,
    "Reject Cusomter": 0,
    "Pending Customer": 0,
    "Ready for Payout Customer":0,
  });
  const [branchCount, setBranchCount] = useState(0);
  const [agentCount, setAgentCount] = useState(0);
  const [overdueAmount, setOverdueAmount] = useState(0);
  const [overdueTrend, setOverdueTrend] = useState(null); // "up" | "down" | null
  const [overduePercentChange, setOverduePercentChange] = useState(null); // e.g. 15.5 or -12.3
  const [demandVsCollection, setDemandVsCollection] = useState({ demand: 0, collection: 0 });

  const navigate = useNavigate();

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const response = await axiosInstance.get(URL.COUNTS);
        if (response?.data) {
          setCounts(response.data);
        }
      } catch (error) {
        console.error("Error fetching counts:", error);
      }
    };

    const fetchBranchAndAgentCount = async () => {
      try {
        const [walletRes, employeeRes] = await Promise.all([
          axiosInstance.get(URL.WALLET_LIST),
          axiosInstance.get(URL.EMPLOYEE_LIST),
        ]);
        const wallets = Array.isArray(walletRes?.data) ? walletRes.data : walletRes?.data?.wallets || [];
        const employees = Array.isArray(employeeRes?.data) ? employeeRes.data : [];
        setBranchCount(wallets.length);
        setAgentCount(employees.length);
      } catch (error) {
        console.error("Error fetching branch/agent counts:", error);
      }
    };

    const fetchOverdueAmount = async () => {
      try {
        const res = await axiosInstance.get(URL.OVERDUE_REPORTING);
        const data = Array.isArray(res?.data) ? res.data : [];
        const total = data.reduce(
          (acc, row) => acc + (row.overdue_outstanding || 0) + (row.penalty || 0),
          0
        );
        const lastKey = "lastOverdueAmount";
        const lastOverdue = parseFloat(localStorage.getItem(lastKey));
        const hasPrevious = !isNaN(lastOverdue) && lastOverdue > 0;
        if (hasPrevious && total !== lastOverdue) {
          const trend = total > lastOverdue ? "up" : "down";
          const pct = ((total - lastOverdue) / lastOverdue) * 100;
          setOverdueTrend(trend);
          setOverduePercentChange(pct);
        } else if (!hasPrevious || total === lastOverdue) {
          setOverduePercentChange(null);
        }
        setOverdueAmount(total);
        localStorage.setItem(lastKey, String(total));
      } catch (error) {
        console.error("Error fetching overdue amount:", error);
      }
    };

    const fetchDemandVsCollection = async () => {
      try {
        const [overdueRes, collectionRes] = await Promise.all([
          axiosInstance.get(URL.OVERDUE_REPORTING),
          axiosInstance.get(`${URL.COLLECTION_LIST}?page=0&size=1000`),
        ]);
        const overdueData = Array.isArray(overdueRes?.data) ? overdueRes.data : [];
        const demand = overdueData.reduce(
          (acc, row) => acc + (row.overdue_outstanding || 0) + (row.penalty || 0),
          0
        );
        const collectionData = Array.isArray(collectionRes?.data) ? collectionRes.data : [];
        const collection = collectionData.reduce((acc, row) => acc + (row.tran_amount || 0), 0);
        setDemandVsCollection({ demand, collection });
      } catch (error) {
        console.error("Error fetching demand vs collection:", error);
      }
    };

    fetchCounts();
    fetchBranchAndAgentCount();
    fetchOverdueAmount();
    fetchDemandVsCollection();
  }, []);

  return (
    <div>
      <Row>

        <Col sm="6" lg="4">
          <TopCards
            bg="bg-light-info text-info"
            title="Sales"
            subtitle="Today Customer"
            earning={counts["Today Customer"]}
            icon="bi bi-bag"
          />
        </Col>

         <Col sm="6" lg="4">
          <TopCards
            bg="bg-light-success text-success"
            title="Profit"
            subtitle="Pending Customer"
            earning={counts["Pending Customer"]}
            icon="bi bi-wallet"
            onClick={() => navigate("/CustomerList?status=active")} // <-- Add navigation
          />
        </Col>

        <Col sm="6" lg="4">
          <TopCards
            bg="bg-light-success text-success"
            title="Profit"
            subtitle="Approved Customer"
            earning={counts["Active Customer"]}
            icon="bi bi-wallet"
            onClick={() => navigate("/CustomerList?status=active")} // <-- Add navigation
          />
        </Col>

          <Col sm="6" lg="4">
          <TopCards
            bg="bg-light-warning text-warning"
            title="New Project"
            subtitle="Ready for Payout Customer"
            earning={counts["Ready for Payout"]}
            icon="bi bi-basket3"
            onClick={() => navigate("/DisbursementList?status=disbursed")} // ✅ navigate to reject loans tab
          />
        </Col>

        <Col sm="6" lg="4">
          <TopCards
            bg="bg-light-danger text-danger"
            title="Refunds"
            subtitle="Disbursed Loan"
            earning={counts["Disbursed Loan"]}
            icon="bi bi-coin"
            onClick={() => navigate("/DisbursementList?status=disbursed")} // ✅ Add this
          />
        </Col>

        <Col sm="6" lg="4">
          <TopCards
            bg="bg-light-warning text-warning"
            title="New Project"
            subtitle="Reject Customer"
            earning={counts["Reject Cusomter"]}
            icon="bi bi-basket3"
            onClick={() => navigate("/RejectLoanList")} // ✅ navigate to reject loans tab
          />
        </Col>

        <Col sm="6" lg="4">
          <TopCards
            bg="bg-light-primary text-primary"
            title="Branch / Agent"
            subtitle="Branch & Agent Count"
            earning={`${branchCount} / ${agentCount}`}
            icon="bi bi-building"
            onClick={() => navigate("/Wallet")}
          />
        </Col>

        <Col sm="6" lg="4">
          <TopCards
            bg="bg-light-info text-info"
            title="Demand v/s Collection"
            subtitle="Demand | Collection"
            earning={
              <span className="small">
                ₹{(demandVsCollection.demand || 0).toLocaleString("en-IN", { maximumFractionDigits: 0 })} / ₹{(demandVsCollection.collection || 0).toLocaleString("en-IN", { maximumFractionDigits: 0 })}
              </span>
            }
            icon="bi bi-cash-coin"
            onClick={() => navigate("/CollectionList")}
          />
        </Col>

        <Col sm="6" lg="4">
          <TopCards
            bg="bg-light-danger text-danger"
            title="Overdue"
            subtitle="Overdue Amount (vs last)"
            earning={
              <span className="d-flex align-items-center gap-2 flex-wrap">
                <span>₹{overdueAmount?.toLocaleString("en-IN", { maximumFractionDigits: 0 }) || 0}</span>
                {overdueTrend === "up" && overduePercentChange != null && (
                  <span title="Increased from last" style={{ color: "#dc3545", fontSize: "0.95rem", display: "inline-flex", alignItems: "center", gap: "2px" }}>
                    <i className="bi bi-arrow-up" style={{ color: "#dc3545", fontSize: "1.2rem" }} />
                    <span>+{Math.abs(overduePercentChange).toFixed(1)}%</span>
                  </span>
                )}
                {overdueTrend === "down" && overduePercentChange != null && (
                  <span title="Decreased from last" style={{ color: "#198754", fontSize: "0.95rem", display: "inline-flex", alignItems: "center", gap: "2px" }}>
                    <i className="bi bi-arrow-down" style={{ color: "#198754", fontSize: "1.2rem" }} />
                    <span>{overduePercentChange.toFixed(1)}%</span>
                  </span>
                )}
              </span>
            }
            icon="bi bi-exclamation-circle"
            onClick={() => navigate("/OverdueList")}
          />
        </Col>

      </Row>

      <Row>
        <Col sm="6" lg="6" xl="7" xxl="8">
          <SalesChart />
        </Col>
        <Col sm="6" lg="6" xl="5" xxl="4">
          <Feeds />
        </Col>
      </Row>

      <Row>
        <Col lg="12">
          <ProjectTables />
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;

