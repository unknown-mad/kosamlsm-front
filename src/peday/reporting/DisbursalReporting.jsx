import React, { useEffect, useState } from "react";
import { Table, Spinner, Alert, Input, Button } from "reactstrap";
import axiosInstance from "../../request";
import { URL } from "../../api";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

const DisbursalReporting = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [loanId, setLoanId] = useState("");
  const [customerId, setCustomerId] = useState("");
  const [filtering, setFiltering] = useState(false);
  const [filterType, setFilterType] = useState("");

  useEffect(() => {
    fetchAllDisbursals();
  }, []);

  const fetchAllDisbursals = () => {
    setLoading(true);
    axiosInstance
      .get(URL.DISBURSAL_REPORTING)
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch disbursal reporting data.");
        setLoading(false);
      });
  };

  const handleSearch = () => {
    if (!fromDate && !toDate && !loanId && !customerId) {
      fetchAllDisbursals();
      return;
    }

    setFiltering(true);
    const params = {};

    if (fromDate) params.fromDate = fromDate;
    if (toDate) params.toDate = toDate;
    if (loanId) params.loanId = loanId;
    if (customerId) params.customerId = customerId;

    axiosInstance
      .get(URL.DISBURSAL_REPORTING, { params })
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
  const exportToExcel = () => {
  if (!data || data.length === 0) {
    alert("No data to export");
    return;
  }

  // Create exportable rows with loan type calculation
  const exportRows = data.map((row, i) => ({
    "S.No.": i + 1,
    "Customer ID": row.customer_id,
    "Full Name": row.full_name,
    "PAN": row.pan_number,
    "Loan ID": row.loan_id,
    "Loan Amount": row.loan_amount,
    "Total GST": row.total_gst,
    "Processing Fee": row.processing_fee,
    "Total Fees": row.total_fess,

    // 🔥 Your calculated LOAN TYPE here
    "Product / Loan Type":
      row.loan_amount && row.tenure
        ? `${Math.round(row.loan_amount / 1000)}K${row.tenure}`
        : row.product_name,

    "Repayment Type": row.repayment_type,
    ROI: row.roi,
    "ROI Type": row.roi_type,
    Tenure: row.tenure,
    "Repayment Date": row.repayment_date,
    "Approved Date": row.loan_approved_date,
    "Disbursed Date": row.loan_disbursed_date,
    "Closed Date": row.loan_closed_date,
    "Loan Status": row.loan_status,
    "Bank Name": row.bank_name,
    IFSC: row.ifsc_code,
    "Account No": row.account_number,
    "Reference No": row.reference_number_of_disbursement,
    "Disbursal Amount": row.disbursal_amt,
    "Approved By": row.approved_by,
    "Pin Code": row.pin_code,
    Address: row.address,
    State: row.state,
    City: row.city,
    "Alternate No": row.alternate_number,
  }));

  const ws = XLSX.utils.json_to_sheet(exportRows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Disbursal Report");

  XLSX.writeFile(wb, "Disbursal_Report.xlsx");
};


  if (loading) return <Spinner />;
  if (error) return <Alert color="danger">{error}</Alert>;

  return (
    <>
      {/* Filters */}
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
          <label style={{ fontSize: "12px", fontWeight: "500" }}>Filter Type</label>
          <Input
            type="select"
            className="form-control-alternative form-control"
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
              className="form-control-alternative form-control"
              placeholder={
                filterType === "loanId" ? "Enter Loan ID" : "Enter Customer ID"
              }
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
            className="form-control-alternative form-control"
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
            className="form-control-alternative form-control"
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

     {/* Table */}
<div style={{ overflowX: "auto", width: "100%" }}>
  <Table bordered striped hover responsive style={{ whiteSpace: "nowrap" }}>
    <thead>
      <tr>
        <th>S.No.</th>
        <th>Customer ID</th>
        <th>Full Name</th>
        <th>PAN</th>
        <th>Loan ID</th>
        <th>Loan Amount</th>
        <th>Total GST</th>
        <th>Processing Fee</th>
        <th>Total Fees</th>
        <th>Repayment Type</th>
        <th>ROI</th>
        <th>ROI Type</th>
        <th>Tenure</th>
        <th>Repayment Date</th>
        <th>Product</th>
        <th>Approved Date</th>
        <th>Disbursed Date</th>
        <th>Closed Date</th>
        <th>Loan Status</th>
        <th>Bank Name</th>
        <th>IFSC</th>
        <th>Account No</th>
        <th>Reference No</th>
        <th>Disbursed Amount</th>
        <th>Approved By</th>
        <th>Pin Code</th>
        <th>Address</th>
        <th>State</th>
        <th>City</th>
        <th>Alternate No</th>
      </tr>
    </thead>
    <tbody>
      {data.length > 0 && !data[0]?.message ? (
        data.map((row, i) => (
          <tr key={i}>
            <td>{i + 1}</td>
            <td>{row.customer_id}</td>
            <td>{row.full_name}</td>
            <td>{row.pan_number}</td>
            <td>{row.loan_id}</td>
            <td>₹{row.loan_amount?.toFixed(2) || "0.00"}</td>
            <td>₹{row.total_gst?.toFixed(2) || "0.00"}</td>
            <td>₹{row.processing_fee?.toFixed(2) || "0.00"}</td>
            <td>₹{row.total_fess?.toFixed(2) || "0.00"}</td>
            <td>{row.repayment_type}</td>
            <td>{row.roi}</td>
            <td>{row.roi_type}</td>
            <td>{row.tenure}</td>
            <td>{row.repayment_date}</td>
            <td>  {row.loan_amount && row.tenure
    ? `${Math.round(row.loan_amount / 1000)}K${row.tenure}`
    : row.product_name}
</td>
            <td>{row.loan_approved_date}</td>
            <td>{row.loan_disbursed_date}</td>
            <td>{row.loan_closed_date}</td>
            <td>{row.loan_status}</td>
            <td>{row.bank_name}</td>
            <td>{row.ifsc_code}</td>
            <td>{row.account_number}</td>
            <td>{row.reference_number_of_disbursement}</td>
            <td>{row.disbursal_amt}</td>
            <td>{row.approved_by}</td>
            <td>{row.pin_code}</td>
            <td>{row.address}</td>
            <td>{row.state}</td>
            <td>{row.city}</td>
            <td>{row.alternate_number}</td>
          </tr>
        ))
      ) : (
        <tr>
          <td colSpan="25" style={{ textAlign: "center" }}>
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

export default DisbursalReporting;
