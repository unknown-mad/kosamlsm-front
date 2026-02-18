// import React, { useEffect, useState } from 'react';
// import { useNavigate, useLocation } from 'react-router-dom';
// import axiosInstance from '../request';
// import { URL } from "../api";
// import getPrivilegeList from "./PrivilegeList";
// import * as XLSX from "xlsx";

// const CustomerList = () => {
//   const [customers, setCustomers] = useState([]);
//   const [filterType, setFilterType] = useState('');
//   const [filterValue, setFilterValue] = useState('');
//   const [status, setStatus] = useState('');
//   const [currentPage, setCurrentPage] = useState(1);
//   const rowsPerPage = 10; // 👈 show 10 rows per page
//   const [hasNextPage, setHasNextPage] = useState(false);
// const [activeFilters, setActiveFilters] = useState({});


//   const navigate = useNavigate();
//   const location = useLocation();

//   const privilegeList = getPrivilegeList();
//   const [showComments, setShowComments] = useState(false);
//   const [comments, setComments] = useState([]);
//   const [selectedCustomerId, setSelectedCustomerId] = useState(null);
//   const [selectedLoanId, setSelectedLoanId] = useState(null);
// const [newComment, setNewComment] = useState({});
// const [showRejectModal, setShowRejectModal] = useState(false);
// const [rejectCustomer, setRejectCustomer] = useState(null);

// const statusMap = {
//   1: "Pending",
//   3: "Approved",
//   4: "Reject",
// };

// const reverseStatusMap = {
//   Pending: 1,
//   Approved: 3,
//   Reject: 4,
// };



//   const userId = localStorage.getItem("userId");

// const openRejectModal = (customer) => {
//   setRejectCustomer(customer);
//   setShowRejectModal(true);
// };


//   useEffect(() => {
//     const params = new URLSearchParams(location.search);
//     const statusParam = params.get("status");

//     if (statusParam) {
//       setStatus(statusParam);   // 👈 set status filter from Dashboard
//     }

//     fetchCustomers();
//   }, [location.search]);

//   const fetchComments = async (customer_id) => {
//     try {
//       const res = await axiosInstance.get(URL.Comment_GET, {
//         params: { customer_id },
//       });

//       const data = Array.isArray(res.data) ? res.data : [];
//       setComments(data);
//       setSelectedCustomerId(customer_id);
//       setSelectedLoanId(data.length > 0 ? data[0].loan_id : null);
//       setShowComments(true);
//     } catch (error) {
//       console.error("Failed to fetch comments:", error);
//       setComments([]);
//       setSelectedLoanId(null);
//     }
//   };

//  const fetchCustomers = async (page = 1, filters = {}) => {
//   try {
//     const params = { ...filters };

//     params.page = page - 1; // backend zero based
//     params.size = rowsPerPage;

//     const res = await axiosInstance.get(URL.GET_ALL, { params });

//     const data = Array.isArray(res.data) ? res.data : [];

//     setCustomers(data);
//     setCurrentPage(page);

//     // 🔑 SAME LOGIC AS COLLECTION LIST
//     setHasNextPage(data.length === rowsPerPage);

//   } catch (error) {
//     console.error("Failed to fetch customers:", error);
//     setCustomers([]);
//     setHasNextPage(false);
//   }
// };

// useEffect(() => {
//   const params = new URLSearchParams(location.search);
//   const statusParam = params.get("status");

//   if (statusParam) setStatus(statusParam);

//   fetchCustomers(1, activeFilters); // use current filters
// }, [location.search]);



//   const handleKeyDown = (e) => {
//     if (e.key === 'Enter') {
//       fetchCustomers();
//     }
//   };

//   const handleViewClick = (customer_id) => {
//     navigate(`/CustomerView?customer_id=${customer_id}`);
//   };






// const currentCustomers = filteredByStatus;


// const handleAddComment = async (customer) => {
//   try {
//     const commentPayload = {
//       customer_id: customer.customer_id,
//       comment: newComment[customer.customer_id],
//       comment_by: Number(userId),
//       bypass_flag: 1,
//       comment_type: 1,
//     };

//     await axiosInstance.post(URL.COMMENT_ADD, commentPayload);

//     // Clear input for this customer
//     setNewComment((prev) => ({ ...prev, [customer.customer_id]: "" }));

//     fetchComments(customer.customer_id); // refresh comments
//   } catch (err) {
//     console.error("Failed to add comment", err);
//   }
// };

// const handleSearch = () => {
//   const filters = {};
//   if (filterType === "customer_id") filters.customer_id = filterValue;
//   if (filterType === "pan_number") filters.pan_number = filterValue;
//   if (filterType === "phone_number") filters.phone_number = filterValue;

//   // 🔹 pass status as number to backend
//   if (status) filters.status = reverseStatusMap[status]; // 1,3,4

//   setActiveFilters(filters);

//   // 🔹 call backend with status filter
//   fetchCustomers(1, filters);
// };




//   const exportToExcel = () => {
//   if (customers.length === 0) return;

// const exportData = filteredByStatus.map((c, index) => ({
//   "S No.": index + 1,
//   "CID": c.customer_id || "-",
//   "Borrower Name": c.full_name || "-",
//   "Gender": c.gender || "-",
//   "DOB": c.dob || "-",
//   "Phone No.": c.phone_number || "-",
//   "PAN Number": c.pan_number || "-",
//   "Pin Code": c.pin_code || "-",
//   "Status": c.status || "-",
//   "Channel": c.loan_amount ? "Web" : "App",
//   "Product Type": c.agent_code == null ? "PD" : "EDI",
//   "Registration Date": c.created_date || "-",
// }));
// //cdvds




//   const worksheet = XLSX.utils.json_to_sheet(exportData);
//   const workbook = XLSX.utils.book_new();
//   XLSX.utils.book_append_sheet(workbook, worksheet, "Customers");

//   XLSX.writeFile(workbook, "CustomerList.xlsx");
// };

// const exportRejectSummary = async () => {
//   try {
//     const response = await axiosInstance.get(
//       URL.REJECT_COMMNET,
//       {
//         responseType: "blob", // IMPORTANT for file download
//       }
//     );

//     const blob = new Blob([response.data], { type: "text/csv" });
//     const url = window.URL.createObjectURL(blob);

//     const link = document.createElement("a");
//     link.href = url;
//     link.setAttribute("download", "Reject_Comment_Summary.csv");
//     document.body.appendChild(link);
//     link.click();

//     link.remove();
//     window.URL.revokeObjectURL(url);
//   } catch (error) {
//     console.error("Reject summary export failed", error);
//   }
// };

import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axiosInstance from '../request';
import { URL } from "../api";
import getPrivilegeList from "./PrivilegeList";
import * as XLSX from "xlsx";

const CustomerList = () => {
  const [customers, setCustomers] = useState([]);
  const [filterType, setFilterType] = useState('');
  const [filterValue, setFilterValue] = useState('');
  const [status, setStatus] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;
  const [hasNextPage, setHasNextPage] = useState(false);
  const [activeFilters, setActiveFilters] = useState({});

  const navigate = useNavigate();
  const location = useLocation();
  const privilegeList = getPrivilegeList();
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState([]);
  const [selectedCustomerId, setSelectedCustomerId] = useState(null);
  const [selectedLoanId, setSelectedLoanId] = useState(null);
  const [newComment, setNewComment] = useState({});
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectCustomer, setRejectCustomer] = useState(null);

  const statusMap = { 1: "Pending", 3: "Approved", 4: "Reject" };
  const reverseStatusMap = { Pending: 1, Approved: 3, Reject: 4 };
  const userId = localStorage.getItem("userId");

  const openRejectModal = (customer) => {
    setRejectCustomer(customer);
    setShowRejectModal(true);
  };

  const fetchComments = async (customer_id) => {
    try {
      const res = await axiosInstance.get(URL.Comment_GET, { params: { customer_id } });
      const data = Array.isArray(res.data) ? res.data : [];
      setComments(data);
      setSelectedCustomerId(customer_id);
      setSelectedLoanId(data.length > 0 ? data[0].loan_id : null);
      setShowComments(true);
    } catch (error) {
      console.error("Failed to fetch comments:", error);
      setComments([]);
      setSelectedLoanId(null);
    }
  };

  const fetchCustomers = async (page = 1, filters = {}) => {
    try {
      const params = { ...filters };
      params.page = page - 1; // backend zero based
      params.size = rowsPerPage;

      const res = await axiosInstance.get(URL.GET_ALL, { params });
      const data = Array.isArray(res.data) ? res.data : [];

      setCustomers(data);
      setCurrentPage(page);
      setHasNextPage(data.length === rowsPerPage);

    } catch (error) {
      console.error("Failed to fetch customers:", error);
      setCustomers([]);
      setHasNextPage(false);
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const statusParam = params.get("status");
    if (statusParam) setStatus(statusParam);

    fetchCustomers(1, activeFilters);
  }, [location.search]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') fetchCustomers();
  };

  const handleViewClick = (customer_id) => {
    navigate(`/CustomerView?customer_id=${customer_id}`);
  };

  const handleAddComment = async (customer) => {
    try {
      const commentPayload = {
        customer_id: customer.customer_id,
        comment: newComment[customer.customer_id],
        comment_by: Number(userId),
        bypass_flag: 1,
        comment_type: 1,
      };
      await axiosInstance.post(URL.COMMENT_ADD, commentPayload);
      setNewComment(prev => ({ ...prev, [customer.customer_id]: "" }));
      fetchComments(customer.customer_id);
    } catch (err) {
      console.error("Failed to add comment", err);
    }
  };

  const handleSearch = () => {
    const filters = {};
    if (filterType === "customer_id") filters.customer_id = filterValue;
    if (filterType === "pan_number") filters.pan_number = filterValue;
    if (filterType === "phone_number") filters.phone_number = filterValue;
    if (status) filters.status = reverseStatusMap[status]; // 🔹 pass to backend
    setActiveFilters(filters);
    fetchCustomers(1, filters);
  };

  const exportToExcel = () => {
    if (customers.length === 0) return;
    const exportData = customers.map((c, index) => ({
      "S No.": index + 1,
      "CID": c.customer_id || "-",
      "Borrower Name": c.full_name || "-",
      "Gender": c.gender || "-",
      "DOB": c.dob || "-",
      "Phone No.": c.phone_number || "-",
      "PAN Number": c.pan_number || "-",
      "Pin Code": c.pin_code || "-",
      "Status": c.status || "-",
      "Channel": c.loan_amount ? "Web" : "App",
      "Product Type": c.agent_code == null ? "PD" : "EDI",
      "Registration Date": c.created_date || "-",
    }));
    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Customers");
    XLSX.writeFile(workbook, "CustomerList.xlsx");
  };

  const exportRejectSummary = async () => {
    try {
      const response = await axiosInstance.get(URL.REJECT_COMMNET, { responseType: "blob" });
      const blob = new Blob([response.data], { type: "text/csv" });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "Reject_Comment_Summary.csv");
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Reject summary export failed", error);
    }
  };


  // cxvbn
  // 🔹 Use backend filtered customers directly
  const currentCustomers = customers;

  return (
    <div className="container">
      <h3 className="mb-4">All Customer List</h3>
      {/* Filter Section */}
<div className="card mb-4 p-3 position-relative">
  <button
    className="btn btn-success btn-sm position-absolute"
    style={{ top: "10px", right: "10px" }}
    onClick={exportToExcel}
  >
    Export Excel
  </button>

  <button
  className="btn btn-danger btn-sm position-absolute"
  style={{ top: "45px", right: "10px" }}
  onClick={exportRejectSummary}
>
  Reject Summary Export
</button>


  <div className="row gx-2 gy-2 align-items-end">

          <div className="col-auto">
            <label className="form-label">Filter Type</label>
            <select
              className="form-select form-select-sm"
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              onKeyDown={(e) => e.preventDefault()}
            >
              <option value="">Select</option>
              <option value="customer_id">Customer ID</option>
              <option value="pan_number">PAN Number</option>
              <option value="phone_number">Phone Number</option>
            </select>
          </div>

          {filterType && (
            <div className="col-auto">
              <label className="form-label">
                {filterType === 'customer_id'
                  ? 'Customer ID'
                  : filterType === 'pan_number'
                    ? 'PAN Number'
                    : 'Phone Number'}
              </label>
              <input
                type={filterType === 'customer_id' ? 'number' : 'text'}
                className="form-control form-control-sm"
                value={filterValue}
                onChange={(e) => setFilterValue(e.target.value)}
                onKeyDown={handleKeyDown}
              />
            </div>
          )}

          <div className="col-auto">
  <label className="form-label">Status</label>
 <select
  className="form-select form-select-sm"
  value={status}
  onChange={(e) => setStatus(e.target.value)}
>
  <option value="">All</option>
  <option value="Pending">Pending</option>
  <option value="Reject">Reject</option>
  <option value="Approved">Approved</option>
</select>

</div>


          <div className="col-auto">
            <button className="btn btn-sm btn-primary mt-1" onClick={handleSearch}>
              Search
            </button>
          </div>
        </div>
      </div>

      <div className="table-responsive" style={{ overflowX: 'auto', whiteSpace: 'nowrap' }}>
        <table className="table tablestyle table-sm table-bordered table-hover align-middle">
          <thead className="table-dark">
            <tr>
              <th>S No.</th>
              <th>Cid</th>
              <th>Borrower Name</th>
              <th>Channel</th>
              <th>Gender</th>
              <th>DOB</th>
              <th>Phone No.</th>
              <th>PAN Number</th>
              <th>Pin Code</th>
              <th>Status</th>
              <th>Product Type</th>
              <th>Registration Date</th>
              {privilegeList.customerDetailsView && (
                <th>Action</th>
              )}
              <th>Reject Remarks</th>

              
            </tr>
          </thead>
          <tbody>
            {currentCustomers.map((customer, index) => (
              <tr key={customer.customer_id || index}>
                <td>{(currentPage - 1) * rowsPerPage + index + 1}</td>
                <td>{customer.customer_id || '-'}</td>
                <td>{customer.full_name || '-'}</td>
                <td>
                <span style={{ fontWeight: 600 }}>
                  {customer.loan_amount ? "Web" : "App"}
                </span>
              </td>
                <td>{customer.gender || '-'}</td>
                <td>{customer.dob || '-'}</td>
                <td>{customer.phone_number || '-'}</td>
                <td>{customer.pan_number || '-'}</td>
                <td>{customer.pin_code || '-'}</td>
                <td>{statusMap[customer.customer_status_id] || '-'}</td>
                <td>{customer.agent_code == null ? 'PD' : 'EDI'}</td>
                <td>{customer.created_date || '-'}</td>
                {privilegeList.customerDetailsView && (
                  <td>
                    <button
                      className="btn btn-sm btn-primary me-1"
                      onClick={() => handleViewClick(customer.customer_id)}
                    >
                      View
                    </button>
                    <button
                      className="btn btn-sm btn-secondary"
                      onClick={() => fetchComments(customer.customer_id)}
                    >
                      Comments
                    </button>
                  </td>
                )}
                <td>
                  {[1, 4].includes(customer.customer_status_id) ? (
                    <div className="d-flex gap-1">
                      {/* ADD COMMENT */}
                      <button
                      className="btn btn-sm btn-danger"
                      onClick={() => openRejectModal(customer)}
                    >
                      Add Comment
                    </button>
                    </div>
                  ) : (
                    "-"
                  )}
                </td>
              </tr>
            ))}
            {customers.length === 0 && (
              <tr>
                <td colSpan="12" className="text-center text-muted">
                  No customers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>

     <div className="d-flex justify-content-center mt-3">
  <div className="d-flex align-items-center" style={{ gap: "10px" }}>

    <button
      className="btn btn-sm btn-outline-primary"
      onClick={() => fetchCustomers(currentPage - 1, activeFilters)}
      disabled={currentPage === 1}
    >
      Prev
    </button>

    <span className="fw-semibold">Page {currentPage}</span>

    {hasNextPage && <span className="text-muted">...</span>}

    <button
      className="btn btn-sm btn-outline-primary"
      onClick={() => fetchCustomers(currentPage + 1, activeFilters)}
      disabled={!hasNextPage}
    >
      Next
    </button>

  </div>
</div>


{/* Comments Modal */}
        {showComments && (
          <>
            <div
              className="modal-backdrop fade show"
              style={{ backdropFilter: "blur(4px)" }}
            ></div>

            <div className="modal d-block" tabIndex="-1">
              <div className="modal-dialog modal-lg modal-dialog-centered">
                <div className="modal-content">
                  <div className="modal-header">
                    <h5 className="modal-title">
                      Comments - Customer ID: {selectedCustomerId}, Loan ID:{" "}
                      {selectedLoanId || "-"}
                    </h5>
                    <button
                      type="button"
                      className="btn-close"
                      onClick={() => setShowComments(false)}
                    ></button>
                  </div>
                  <div className="modal-body">
                    {comments.length > 0 ? (
                      comments.map((c) => (
                        <div key={c.id} className="border rounded p-2 mb-2 bg-light">
                          <div>
                            <strong>Date:</strong> {c.create_date} &nbsp; | &nbsp;
                            <strong>By:</strong> {c.commented_by_username}
                          </div>
                           <div>
                          <strong>Comment Type:</strong> {c.comment_type}
                        </div>
                        <div>
                            <strong>Comment:</strong> {c.comment}
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-muted">No comments available.</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
        {showRejectModal && (
  <>
    <div className="modal-backdrop fade show"></div>

    <div className="modal d-block" tabIndex="-1">
      <div className="modal-dialog modal-md modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">
              Add Reject Remark – CID: {rejectCustomer?.customer_id}
            </h5>
            <button
              type="button"
              className="btn-close"
              onClick={() => setShowRejectModal(false)}
            ></button>
          </div>

          <div className="modal-body">
            <label className="form-label">Reject Remark</label>
            <textarea
              className="form-control"
              rows="4"
              value={newComment[rejectCustomer?.customer_id] || ""}
              onChange={(e) =>
                setNewComment((prev) => ({
                  ...prev,
                  [rejectCustomer.customer_id]: e.target.value,
                }))
              }
            />
          </div>

          <div className="modal-footer">
            <button
              className="btn btn-secondary"
              onClick={() => setShowRejectModal(false)}
            >
              Cancel
            </button>

            <button
              className="btn btn-danger"
              disabled={!newComment[rejectCustomer?.customer_id]}
              onClick={() => {
                handleAddComment(rejectCustomer);
                setShowRejectModal(false);
              }}
            >
              Save Remark
            </button>
          </div>
        </div>
      </div>
    </div>
  </>
)}

      </div>
    </div>
  );
};

export default CustomerList;
