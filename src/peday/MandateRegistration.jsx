

import React, { useEffect, useState } from "react";
import axiosInstance from "../request";
import { URL } from "../api";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";


const MandateRegistration = () => {
  const [mandates, setMandates] = useState([]);
  const [customerId, setCustomerId] = useState("");
  const navigate = useNavigate()

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  // 🔹 Fetch mandate list
  const fetchMandates = async () => {
    try {
      const params = {};
      if (customerId) params.customerId = customerId;

      const res = await axiosInstance.get(
        URL.MANDATE_REGISTRATION_LIST,
        { params }
      );

      setMandates(Array.isArray(res.data) ? res.data : []);
      setCurrentPage(1);
    } catch (error) {
      console.error("Mandate fetch failed", error);
      toast.error("Failed to fetch mandate list");
      setMandates([]);
    }
  };

  useEffect(() => {
    fetchMandates();
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") fetchMandates();
  };

  // Pagination calculation
  const totalPages = Math.ceil(mandates.length / rowsPerPage);
  const indexOfLastRow = currentPage * rowsPerPage;
  const indexOfFirstRow = indexOfLastRow - rowsPerPage;
  const currentRows = mandates.slice(indexOfFirstRow, indexOfLastRow);

  return (
    <div className="container">
      <h3 className="mb-4">Mandate Registration</h3>

      {/* 🔹 FILTER */}
      <div className="card mb-3 p-3">
        <div className="row align-items-end gx-2 gy-2">
          <div className="col-auto">
            <label className="form-label">Customer ID</label>
            <input
              type="number"
              className="form-control form-control-sm"
              value={customerId}
              placeholder="Enter Customer ID"
              onChange={(e) => setCustomerId(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>

          <div className="col-auto">
            <button
              className="btn btn-sm btn-primary mt-1"
              onClick={fetchMandates}
            >
              Search
            </button>
          </div>

          <div className="col-auto">
            <button
              className="btn btn-sm btn-secondary mt-1"
              onClick={() => {
                setCustomerId("");
                fetchMandates();
              }}
            >
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* 🔹 TABLE */}
      <div className="table-responsive" style={{ whiteSpace: "nowrap" }}>
        <table className="table table-sm table-bordered table-hover align-middle">
          <thead className="table-dark text-center">
            <tr>
              <th>S.No.</th>
              <th>ID</th>
              <th>Merchant Request ID</th>
              <th>Customer ID</th>
              <th>Customer Name</th>
              <th>Customer Phone</th>
              <th>UMN</th>
              <th>Customer VPA</th>
              <th>Payer VPA</th>
              <th>Payer Name</th>
              <th>Amount</th>
              <th>Mandate Type</th>
              <th>Recurrence Pattern</th>
              <th>Validity Start</th>
              <th>Validity End</th>
              <th>Status</th>
              <th>Gateway Response Message</th>
              <th>Mandate Timestamp</th>
              <th>Created At</th>
              <th>Action</th>

            </tr>
          </thead>

          <tbody className="text-center">
            {currentRows.length > 0 ? (
              currentRows.map((row, index) => (
                <tr key={row.id}>
                  <td>{indexOfFirstRow + index + 1}</td>
                  <td>{row.id}</td>
                  <td>{row.merchantRequestId}</td>
                  <td>{row.customerId}</td>
                  <td>{row.customerName || "-"}</td>
                  <td>{row.customerPhone || "-"}</td>
                  <td>{row.umn || "-"}</td>
                  <td>{row.customerVpa || "-"}</td>
                  <td>{row.payerVpa || "-"}</td>
                  <td>{row.payerName || "-"}</td>
                  <td>₹{Number(row.amount).toFixed(2)}</td>
                  <td>{row.mandateType}</td>
                  <td>{row.recurrencePattern}</td>
                  <td>{row.validityStart}</td>
                  <td>{row.validityEnd}</td>
                  <td>
                    <span
                      className={`badge ${
                        row.status === "SUCCESS"
                          ? "bg-success"
                          : "bg-danger"
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td>{row.gatewayResponseMessage}</td>
                  <td>
                    {row.mandateTimestamp
                      ? new Date(row.mandateTimestamp).toLocaleString()
                      : "-"}
                  </td>
                  <td>
                    {row.createdAt
                      ? new Date(row.createdAt).toLocaleString()
                      : "-"}
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-primary"
                      onClick={() => navigate(`/RecurringPayments?merchantRequestId=${row.merchantRequestId}`)}
                    >
                      View
                    </button>
                    </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="19" className="text-muted text-center">
                  No mandate records found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* 🔹 PAGINATION */}
      {mandates.length > rowsPerPage && (
        <div className="d-flex justify-content-center mt-3">
          <div className="d-flex gap-1">
            <button
              className="btn btn-sm btn-outline-primary"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => p - 1)}
            >
              Prev
            </button>

            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                className={`btn btn-sm ${
                  currentPage === i + 1
                    ? "btn-primary"
                    : "btn-outline-primary"
                }`}
                onClick={() => setCurrentPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}

            <button
              className="btn btn-sm btn-outline-primary"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => p + 1)}
            >
              Next
            </button>
          </div>
        </div>
      )}

      <ToastContainer />
    </div>
  );
};

export default MandateRegistration;
