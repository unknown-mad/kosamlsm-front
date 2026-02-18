import React, { useEffect, useState } from "react";
import { Table, Spinner, Alert, Input, Button } from "reactstrap";
import axiosInstance from '../../request';
import { URL } from '../../api';
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

const PaymentsReporting = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [paymentId, setPaymentId] = useState("");
  const [tranId, setTranId] = useState("");
  const [customerId, setCustomerId] = useState("");
  const [filtering, setFiltering] = useState(false);
  const [filterType, setFilterType] = useState("");

  useEffect(() => {
    fetchAllPayments();
  }, []);

  const fetchAllPayments = () => {
    setLoading(true);
    axiosInstance
      .get(URL.REPORTING_PAYMENT_SUMMARY)
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch payments reporting data.");
        setLoading(false);
      });
  };

  const handleSearch = () => {
    if (!fromDate && !toDate && !paymentId && !tranId && !customerId) {
      fetchAllPayments();
      return;
    }

    setFiltering(true);
    const params = {};

    if (fromDate) params.fromDate = fromDate;
    if (toDate) params.toDate = toDate;
    if (paymentId) params.paymentId = paymentId;
    if (tranId) params.tranId = tranId;
    if (customerId) params.customerId = customerId;

    axiosInstance
      .get(URL.REPORTING_PAYMENT_SUMMARY, { params })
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
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Payments Report");
    const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(blob, "Payments_Report.xlsx");
  };

  // ✅ Totals
  const totals = data.reduce(
    (acc, row) => {
      acc.total_payment += row.total_payment_amount || 0;
      acc.extra_amount += row.total_extra_amount || 0;
      acc.settled_amount += row.total_settled_amount || 0;
      acc.principal_settled += row.total_principal_settled || 0;
      acc.interest_settled += row.total_interest_settled || 0;
      acc.fees_settled += row.total_fees_settled || 0;
      return acc;
    },
    {
      total_payment: 0,
      extra_amount: 0,
      settled_amount: 0,
      principal_settled: 0,
      interest_settled: 0,
      fees_settled: 0,
    }
  );

  if (loading) return <Spinner />;
  if (error) return <Alert color="danger">{error}</Alert>;

  return (
    <>
      {/* Filters (unchanged) */}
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
              setPaymentId("");
              setCustomerId("");
              setTranId("");
            }}
            style={{ fontSize: "12px", fontWeight: "500" }}
          >
            <option value="">Select Filter</option>
            <option value="paymentId">Payment ID</option>
            <option value="customerId">Customer ID</option>
            <option value="tranId">Tran ID</option>
          </Input>
        </div>

        {/* Conditional Filter Input */}
        {filterType && (
          <div style={{ display: "flex", flexDirection: "column" }}>
            <label style={{ fontSize: "12px", fontWeight: "500" }}>
              {filterType === "paymentId"
                ? "Payment ID"
                : filterType === "customerId"
                ? "Customer ID"
                : "Tran ID"}
            </label>
            <Input
              type={filterType === "customerId" ? "number" : "text"}
              className="form-control-alternative form-control"
              placeholder={
                filterType === "paymentId"
                  ? "Enter Payment ID"
                  : filterType === "customerId"
                  ? "Enter Customer ID"
                  : "Enter Tran ID"
              }
              value={
                filterType === "paymentId"
                  ? paymentId
                  : filterType === "customerId"
                  ? customerId
                  : tranId
              }
              onChange={(e) => {
                if (filterType === "paymentId") setPaymentId(e.target.value);
                else if (filterType === "customerId") setCustomerId(e.target.value);
                else setTranId(e.target.value);
              }}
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
              <th>Payment ID</th>
              <th>Customer ID</th>
              <th>Customer Name</th>
              <th>DOB</th>
              <th>Phone</th>
              <th>PAN</th>
              <th>Loan ID</th>
              <th>Loan Amount</th>
              <th>Disbursed Date</th>
              <th>Tenure</th>
              <th>Repayment Type</th>
              <th>ROI</th>
              <th>Tran Date</th>
              <th>Tran ID</th>
              <th>Total Payment</th>
              <th>Extra Amount</th>
              <th>Settled Amount</th>
              <th>Principal Settled</th>
              <th>Interest Settled</th>
              <th>Fees Settled</th>
            </tr>
          </thead>

          <tbody>
            {data.length > 0 && !data[0]?.message ? (
              <>
                {data.map((row, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{row.payment_id}</td>
                    <td>{row.customer_id}</td>
                    <td>{row.customer_name}</td>
                    <td>{row.customer_dob}</td>
                    <td>{row.customer_phone}</td>
                    <td>{row.customer_pan}</td>
                    <td>{row.loan_id}</td>
                    <td>{row.loan_amount}</td>
                    <td>{row.disbursed_date}</td>
                    <td>{row.tenure}</td>
                    <td>{row.repayment_type_name}</td>
                    <td>{row.roi}</td>
                    <td>{row.tran_date}</td>
                    <td>{row.tran_id}</td>
                    <td>₹{row.total_payment_amount?.toFixed(2) || "0.00"}</td>
                    <td>₹{row.total_extra_amount?.toFixed(2) || "0.00"}</td>
                    <td>₹{row.total_settled_amount?.toFixed(2) || "0.00"}</td>
                    <td>₹{row.total_principal_settled?.toFixed(2) || "0.00"}</td>
                    <td>₹{row.total_interest_settled?.toFixed(2) || "0.00"}</td>
                    <td>₹{row.total_fees_settled?.toFixed(2) || "0.00"}</td>
                  </tr>
                ))}

                {/* Totals Row */}
                <tr style={{ fontWeight: "bold", background: "#f8f9fa" }}>
                  <td colSpan="14" style={{ textAlign: "center" }}>Totals</td>
                  <td>₹{totals.total_payment.toFixed(2)}</td>
                  <td>₹{totals.extra_amount.toFixed(2)}</td>
                  <td>₹{totals.settled_amount.toFixed(2)}</td>
                  <td>₹{totals.principal_settled.toFixed(2)}</td>
                  <td>₹{totals.interest_settled.toFixed(2)}</td>
                  <td>₹{totals.fees_settled.toFixed(2)}</td>
                </tr>
              </>
            ) : (
              <tr>
                <td colSpan="20" style={{ textAlign: "center" }}>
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

export default PaymentsReporting;
