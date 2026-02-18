// import React, { useEffect, useState } from "react";
// import { Table, Spinner, Alert, Input, Button } from "reactstrap";
// import axiosInstance from "../../request"; // token pre-configured
// import { URL } from "../../api";
// import * as XLSX from "xlsx";
// import { saveAs } from "file-saver";

// const LoanOutstandingReporting = () => {
//   const today = new Date().toISOString().split("T")[0];

//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [fromDate, setFromDate] = useState(today);
//   const [toDate, setToDate] = useState(today);

//   // Dropdown search
//   const [searchBy, setSearchBy] = useState(""); // loan_id or customer_id
//   const [searchText, setSearchText] = useState("");

//   // Fetch data from API
//   const fetchDisbursals = async (params = {}) => {
//     setLoading(true);
//     setError("");
//     try {
//       const res = await axiosInstance.get(URL.DISBURSAL_OUTSTANDING_REPORTING, {
//         params: { fromDate, toDate, ...params },
//       });
//       setData(res.data || []);
//     } catch (err) {
//       console.error("API Error:", err.response || err);
//       setError("Failed to fetch disbursal reporting data.");
//       setData([]);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchDisbursals();
//   }, []);

//   const handleSearch = () => {
//     const params = {};
//     if (searchBy && searchText) {
//       params[searchBy] = searchText;
//     }
//     fetchDisbursals(params);
//   };

//   const exportToExcel = () => {
//     if (!data || data.length === 0) return;
//     const ws = XLSX.utils.json_to_sheet(data);
//     const wb = XLSX.utils.book_new();
//     XLSX.utils.book_append_sheet(wb, ws, "Loan Outstanding Report");
//     const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
//     const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
//     saveAs(blob, "Loan_Outstanding_Report.xlsx");
//   };

// const filteredData = Array.isArray(data)
//   ? data.filter((row) => {
//       if (!searchBy || !searchText) return true;
//       if (searchBy === "customer_id")
//         return row.customer_id?.toString().includes(searchText);
//       if (searchBy === "loan_id")
//         return row.loan_id?.toString().includes(searchText);
//       return true;
//     })
//   : [];


//   return (
//     <>
//       {/* Filters */}
//       <div
//         style={{
//           display: "flex",
//           flexWrap: "wrap",
//           gap: "10px",
//           marginBottom: "20px",
//           alignItems: "flex-end",
//         }}
//       >
//         {/* From Date */}
//         <div style={{ display: "flex", flexDirection: "column" }}>
//           <label style={{ fontSize: "12px", fontWeight: "500" }}>From Date</label>
//           <Input
//             type="date"
//             value={fromDate}
//             max={today}
//             onChange={(e) => setFromDate(e.target.value)}
//             style={{ fontSize: "12px", fontWeight: "500", width: "150px" }}
//           />
//         </div>

//         {/* To Date */}
//         <div style={{ display: "flex", flexDirection: "column" }}>
//           <label style={{ fontSize: "12px", fontWeight: "500" }}>To Date</label>
//           <Input
//             type="date"
//             value={toDate}
//             max={today}
//             onChange={(e) => setToDate(e.target.value)}
//             style={{ fontSize: "12px", fontWeight: "500", width: "150px" }}
//           />
//         </div>

//         {/* Dropdown: Search by */}
//         <div style={{ display: "flex", flexDirection: "column" }}>
//           <label style={{ fontSize: "12px", fontWeight: "500" }}>Search By</label>
//           <Input
//             type="select"
//             value={searchBy}
//             onChange={(e) => {
//               setSearchBy(e.target.value);
//               setSearchText(""); // reset input
//             }}
//             style={{ fontSize: "12px", fontWeight: "500", width: "130px" }}
//           >
//             <option value="">Select</option>
//             <option value="customer_id">Customer ID</option>
//             <option value="loan_id">Loan ID</option>
//           </Input>
//         </div>

//         {/* Search Input */}
//         {searchBy && (
//           <div style={{ display: "flex", flexDirection: "column" }}>
//             <label style={{ fontSize: "12px", fontWeight: "500" }}>Enter {searchBy === "customer_id" ? "Customer ID" : "Loan ID"}</label>
//             <Input
//               type="text"
//               value={searchText}
//               onChange={(e) => setSearchText(e.target.value)}
//               style={{ fontSize: "12px", fontWeight: "500", width: "120px" }}
//               placeholder={`Search by ${searchBy}`}
//             />
//           </div>
//         )}

//         {/* Search + Export side by side */}
//         <div style={{ display: "flex", alignItems: "flex-end", gap: "10px", marginTop: "24px" }}>
//           <Button
//             color="primary"
//             onClick={handleSearch}
//             style={{ fontSize: "12px", fontWeight: "500", height: "38px" }}
//           >
//             Search
//           </Button>
//           <Button
//             color="success"
//             onClick={exportToExcel}
//             style={{ fontSize: "12px", fontWeight: "500", height: "38px" }}
//           >
//             Export to Excel
//           </Button>
//         </div>
//       </div>

//       {loading && <Spinner color="primary" />}
//       {error && <Alert color="danger">{error}</Alert>}

//       {!loading && !error && (
//         <div style={{ overflowX: "auto" }}>
//           <Table bordered striped hover responsive style={{ whiteSpace: "nowrap" }}>
//             <thead>
//               <tr>
//                 <th>S.No.</th>
//                 <th>Customer ID</th>
//                 <th>Loan ID</th>
//                 <th>Disbursal Amount</th>
//                 <th>Disbursal Date</th>
//                 <th>Payout ID</th>
//                 <th>Total Outstanding Principal</th>
//                 <th>Total Outstanding Interest</th>
//                 <th>Total Outstanding EMI</th>
//                 <th>Total Fees</th>
//                 <th>Loan Amount</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredData.length > 0 ? (
//                 filteredData.map((row, i) => (
//                   <tr key={i}>
//                     <td>{i + 1}</td>
//                     <td>{row.customer_id}</td>
//                     <td>{row.loan_id}</td>
//                     <td>₹{row.disbursal_amount?.toFixed(2)}</td>
//                     <td>{row.disbursal_date}</td>
//                     <td>{row.payout_id}</td>
//                     <td>₹{row.totalOutstandingPrincipal?.toFixed(2) || "0.00"}</td>
//                     <td>₹{row.totalOutstandingInterest?.toFixed(2) || "0.00"}</td>
//                     <td>₹{row.totalOutstandingEmiAmount?.toFixed(2) || "0.00"}</td>
//                     <td>₹{row.totalFees?.toFixed(2) || "0.00"}</td>
//                     <td>₹{row.loan_amount?.toFixed(2) || "0.00"}</td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="11" style={{ textAlign: "center" }}>
//                     No data found.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </Table>
//         </div>
//       )}
//     </>
//   );
// };

// export default LoanOutstandingReporting;


import React, { useEffect, useState } from "react";
import { Table, Spinner, Alert, Input, Button } from "reactstrap";
import axiosInstance from "../../request";
import { URL } from "../../api";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

const PAGE_SIZE = 10;

const LoanOutstandingReporting = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Search
  const [searchBy, setSearchBy] = useState("");
  const [searchText, setSearchText] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch data
  const fetchDisbursals = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axiosInstance.get(URL.DISBURSAL_OUTSTANDING_REPORTING);
      setData(Array.isArray(res.data) ? res.data : []);
      setCurrentPage(1); // reset page on fetch
    } catch (err) {
      console.error("API Error:", err.response || err);
      setError("Failed to fetch disbursal reporting data.");
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDisbursals();
  }, []);

  // Filter
  const filteredData = Array.isArray(data)
    ? data.filter((row) => {
        if (!searchBy || !searchText) return true;
        if (searchBy === "customer_id")
          return row.customer_id?.toString().includes(searchText);
        if (searchBy === "loan_id")
          return row.loan_id?.toString().includes(searchText);
        return true;
      })
    : [];

  // Pagination calculations
  const totalPages = Math.ceil(filteredData.length / PAGE_SIZE);
  const startIndex = (currentPage - 1) * PAGE_SIZE;
  const paginatedData = filteredData.slice(
    startIndex,
    startIndex + PAGE_SIZE
  );

  // Export current filtered data
  const exportToExcel = () => {
    if (!filteredData.length) return;
    const ws = XLSX.utils.json_to_sheet(filteredData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Loan Outstanding Report");
    const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    const blob = new Blob([excelBuffer], {
      type: "application/octet-stream",
    });
    saveAs(blob, "Loan_Outstanding_Report.xlsx");
  };

  return (
    <>
      {/* Search + Export */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          marginBottom: "20px",
          alignItems: "flex-end",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <label style={{ fontSize: "12px", fontWeight: "500" }}>
            Search By
          </label>
          <Input
            type="select"
            value={searchBy}
            onChange={(e) => {
              setSearchBy(e.target.value);
              setSearchText("");
              setCurrentPage(1);
            }}
            style={{ fontSize: "12px", fontWeight: "500", width: "130px" }}
          >
            <option value="">Select</option>
            <option value="customer_id">Customer ID</option>
            <option value="loan_id">Loan ID</option>
          </Input>
        </div>

        {searchBy && (
          <div style={{ display: "flex", flexDirection: "column" }}>
            <label style={{ fontSize: "12px", fontWeight: "500" }}>
              Enter {searchBy === "customer_id" ? "Customer ID" : "Loan ID"}
            </label>
            <Input
              type="text"
              value={searchText}
              onChange={(e) => {
                setSearchText(e.target.value);
                setCurrentPage(1);
              }}
              style={{ fontSize: "12px", fontWeight: "500", width: "140px" }}
            />
          </div>
        )}

        <Button
          color="success"
          onClick={exportToExcel}
          style={{ fontSize: "12px", fontWeight: "500", height: "38px" }}
        >
          Export to Excel
        </Button>
      </div>

      {loading && <Spinner color="primary" />}
      {error && <Alert color="danger">{error}</Alert>}

      {!loading && !error && (
        <>
          <div style={{ overflowX: "auto" }}>
            <Table bordered striped hover responsive style={{ whiteSpace: "nowrap" }}>
              <thead>
                <tr>
                  <th>S.No.</th>
                  <th>Customer ID</th>
                  <th>Customer Name</th>
                  <th>Loan ID</th>
                  <th>Product</th>
                  <th>Repayment Type</th>
                  <th>Disbursal Amount</th>
                  <th>Disbursal Date</th>
                  <th>Payout ID</th>
                  <th>Total Outstanding Principal</th>
                  <th>Total Outstanding Interest</th>
                  <th>Total Outstanding EMI</th>
                  <th>Total Fees</th>
                  <th>Total OverDue Amount</th>
                  <th>Loan Amount</th>
                  <th>Emi Amount</th>
                </tr>
              </thead>
              <tbody>
                {paginatedData.length ? (
                  paginatedData.map((row, i) => (
                    <tr key={i}>
                      <td>{startIndex + i + 1}</td>
                      <td>{row.customer_id}</td>
                      <td>{row.customer_name}</td>
                      <td>{row.loan_id}</td>
                      <td>{row.product_name}</td>
                      <td>{row.repayment_type_name}</td>
                      <td>₹{row.disbursal_amount?.toFixed(2)}</td>
                      <td>{row.disbursal_date}</td>
                      <td>{row.payout_id}</td>
                      <td>₹{row.totalOutstandingPrincipal?.toFixed(2) || "0.00"}</td>
                      <td>₹{row.totalOutstandingInterest?.toFixed(2) || "0.00"}</td>
                      <td>₹{row.totalOutstandingEmiAmount?.toFixed(2) || "0.00"}</td>
                      <td>₹{row.totalFees?.toFixed(2) || "0.00"}</td>
                      <td>₹{row.totalOverdueAmount?.toFixed(2) || "0.00"}</td>
                      <td>₹{row.loan_amount?.toFixed(2) || "0.00"}</td>
                      <td>₹{row.emi_amount?.toFixed(2) || "0.00"}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="14" style={{ textAlign: "center" }}>
                      No data found.
                    </td>
                  </tr>
                )}
              </tbody>
            </Table>
          </div>

          {/* Pagination Controls */}
          {totalPages > 1 && (
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: "10px",
                marginTop: "10px",
              }}
            >
              <Button
                size="sm"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
              >
                Prev
              </Button>

              <span style={{ fontSize: "12px" }}>
                Page {currentPage} of {totalPages}
              </span>

              <Button
                size="sm"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
              >
                Next
              </Button>
            </div>
          )}
        </>
      )}
    </>
  );
};

export default LoanOutstandingReporting;
