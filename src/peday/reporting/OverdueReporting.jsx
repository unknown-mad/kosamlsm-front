import React, { useEffect, useState } from "react";
import { Table, Spinner, Alert, Input, Button } from "reactstrap";
import axiosInstance from "../../request";
import { URL } from "../../api";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { useNavigate } from "react-router-dom";

const OverdueReporting = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [loanId, setLoanId] = useState("");
  const [customerId, setCustomerId] = useState("");
  const [filtering, setFiltering] = useState(false);
  const [filterType, setFilterType] = useState("");
  const navigate = useNavigate();


  // 🔹 Fetch all data on load
  useEffect(() => {
    fetchAllOverdue();
  }, []);

  const fetchAllOverdue = () => {
    setLoading(true);
    axiosInstance
      .get(URL.OVERDUE_REPORTING)
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch overdue reporting data.");
        setLoading(false);
      });
  };

  // 🔹 Search with filters
  const handleSearch = () => {
    if (!fromDate && !toDate && !loanId && !customerId) {
      fetchAllOverdue();
      return;
    }

    setFiltering(true);
    const params = {};

    if (fromDate) params.fromDate = fromDate;
    if (toDate) params.toDate = toDate;
    if (loanId) params.loanId = loanId;
    if (customerId) params.customerId = customerId;

    axiosInstance
      .get(URL.OVERDUE_REPORTING, { params }) // ✅ Correct endpoint
      .then((res) => {
        setData(res.data);
        setFiltering(false);
      })
      .catch(() => {
        setError("Failed to fetch data with filters.");
        setFiltering(false);
      });
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSearch();
    }
  };

  // 🔹 Export to Excel
  const exportToExcel = () => {
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Overdue Report");
    const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(blob, "Overdue_Report.xlsx");
  };

  // 🔹 Calculate totals
  const totals = data.reduce(
    (acc, row) => {
      acc.overdueOutstanding += row.overdue_outstanding || 0;
      acc.penalty += row.penalty || 0;
      acc.totalOverdue += (row.overdue_outstanding || 0) + (row.penalty || 0);
      return acc;
    },
    { overdueOutstanding: 0, penalty: 0, totalOverdue: 0 }
  );

  if (loading) return <Spinner />;
  if (error) return <Alert color="danger">{error}</Alert>;

  return (
    <>
      {/* ===== Filters ===== */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "15px",
          marginBottom: "20px",
          alignItems: "flex-end",
        }}
        onKeyDown={handleKeyDown}
      >
        {/* Filter Type Dropdown */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label style={{ fontSize: "12px", fontWeight: "500" }}>
            Filter Type
          </label>
          <Input
            type="select"
            value={filterType}
            onChange={(e) => {
              setFilterType(e.target.value);
              setLoanId("");
              setCustomerId("");
            }}
            style={{ fontSize: "12px", fontWeight: "500" }}
          >
            <option value="">Select Filter</option>
            <option value="loanId">Loan ID</option>
            <option value="customerId">Customer ID</option>
          </Input>
        </div>

        {/* Conditional Filter Input */}
        {filterType && (
          <div style={{ display: "flex", flexDirection: "column" }}>
            <label style={{ fontSize: "12px", fontWeight: "500" }}>
              {filterType === "loanId" ? "Loan ID" : "Customer ID"}
            </label>
            <Input
              type="number"
              placeholder={`Enter ${
                filterType === "loanId" ? "Loan ID" : "Customer ID"
              }`}
              value={filterType === "loanId" ? loanId : customerId}
              onChange={(e) =>
                filterType === "loanId"
                  ? setLoanId(e.target.value)
                  : setCustomerId(e.target.value)
              }
              style={{ fontSize: "12px", fontWeight: "500" }}
            />
          </div>
        )}

        {/* From Date */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label style={{ fontSize: "12px", fontWeight: "500" }}>From Date</label>
          <Input
            type="date"
            max={new Date().toISOString().split("T")[0]}
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
            style={{ fontSize: "12px", fontWeight: "500" }}
          />
        </div>

        {/* To Date */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label style={{ fontSize: "12px", fontWeight: "500" }}>To Date</label>
          <Input
            type="date"
            max={new Date().toISOString().split("T")[0]}
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
            style={{ fontSize: "12px", fontWeight: "500" }}
          />
        </div>

        {/* Search Button */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label>&nbsp;</label>
          <Button
            color="primary"
            onClick={handleSearch}
            disabled={filtering}
            style={{ fontSize: "12px", fontWeight: "500" }}
          >
            {filtering ? "Loading..." : "Search"}
          </Button>
        </div>

        {/* Export Button */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label>&nbsp;</label>
          <Button
            color="success"
            onClick={exportToExcel}
            style={{ fontSize: "12px", fontWeight: "500" }}
          >
            Export to Excel
          </Button>
        </div>
      </div>

      {/* ===== Table ===== */}
      <div style={{ overflowX: "auto", width: "100%" }}>
        <Table bordered striped hover responsive style={{ whiteSpace: "nowrap" }}>
          <thead>
            <tr>
              <th>S.No.</th>
              <th>Loan ID</th>
              <th>Customer ID</th>
              <th>Borrower Name</th>
              <th>Phone Number</th>
              <th>E-mail Address</th>
              <th>Product Name</th>
              <th>Repayment Type</th>
              <th>Loan Amount</th>
              <th>Emi Date</th>
              <th>Disbursed Amount</th>
              <th>Overdue Outstanding</th>
              <th>Overdue Principal</th>
              <th>Overdue Interest</th>
              <th>Penalty</th>
              <th>Actual Overdue </th>
              <th>Aging (Days)</th>
              <th>Overdue EMI Count</th>
              <th>Disbursed Date</th>
              <th>Last Payment Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {data.length > 0 && !data[0]?.message ? (
              <>
                {data.map((row, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{row.loan_id}</td>
                    <td>{row.customer_id}</td>
                    <td>{row.borrower_name || "-"}</td>
                    <td>{row.phone_number || "-"}</td>
                    <td>{row.e_mail || "-"}</td>
                    <td>{row.product_name || "-"}</td>
                    <td>{row.repayment_type || "-"}</td>
                    <td>₹{row.loan_amount?.toFixed(2) || "0.00"}</td>
                    <td>{row.emi_date}</td>
                    <td>₹{row.disbursed_amount?.toFixed(2) || "0.00"}</td>
                    <td>₹{row.overdue_outstanding?.toFixed(2) || "0.00"}</td>
                    <td>₹{row.overdue_principal?.toFixed(2) || "0.00"}</td>
                    <td>₹{row.overdue_interest?.toFixed(2) || "0.00"}</td>
                    <td>₹{row.penalty?.toFixed(2) || "0.00"}</td>
                    <td>
                      ₹
                      {(
                        (row.overdue_principal || 0) + (row.overdue_interest || 0)
                      ).toFixed(2)}
                    </td>
                    <td>{row.aging}</td>
                    <td>{row.overdue_emi_count}</td>
                    <td>{row.disbursed_date}</td>
                    <td>{row.last_payment_date}</td>
                    <td>
                    <button
                      className="btn btn-sm btn-primary"
                      onClick={() =>
                        navigate(`/CustomerView?customer_id=${row.customer_id}`)
                      }
                    >
                      View
                    </button>
                  </td>
                  </tr>
                ))}

                {/* Totals Row */}
                <tr style={{ fontWeight: "bold", background: "#f8f9fa" }}>
                  <td colSpan="5" style={{ textAlign: "center" }}>
                    Totals
                  </td>
                  <td>₹{totals.overdueOutstanding.toFixed(2)}</td>
                  <td colSpan="2"></td>
                  <td>₹{totals.penalty.toFixed(2)}</td>
                  <td>₹{totals.totalOverdue.toFixed(2)}</td>
                  <td colSpan="4"></td>
                </tr>
              </>
            ) : (
              <tr>
                <td colSpan="14" style={{ textAlign: "center" }}>
                  {data[0]?.message || "No data found."}
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      </div>
    </>
  );
};

export default OverdueReporting;
