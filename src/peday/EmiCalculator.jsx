// import React, { useState } from 'react';
// import axiosInstance from '../request';
// import { URL } from '../api';

// const EmiCalculator = () => {
//   const [formData, setFormData] = useState({
//     loanAmount: "",
//     interestRate: "",
//     tenureDays: "",
//     platformFee: "",
//     collectionFee: "",
//     convenienceFee: "",
//     repaymentType: "1"
//   });

//   const [emiList, setEmiList] = useState([]);
//   const [loading, setLoading] = useState(false);

//   // Pagination
//   const [currentPage, setCurrentPage] = useState(1);
//   const recordsPerPage = 10;

//   const handleChange = (e) => {
//     setFormData({...formData, [e.target.name]: e.target.value});
//   };

//   const calculateEmi = async () => {
//     setLoading(true);
//     setEmiList([]);

//     try {
//       const {
//         loanAmount,
//         interestRate,
//         tenureDays,
//         platformFee,
//         collectionFee,
//         convenienceFee,
//         repaymentType
//       } = formData;

//       const response = await axiosInstance.get(
//         `${URL.EMI_CALCULATE}?loanAmount=${loanAmount}&interestRate=${interestRate}&tenureDays=${tenureDays}&platformFee=${platformFee}&collectionFee=${collectionFee}&convenienceFee=${convenienceFee}&repaymentType=${repaymentType}`
//       );

//       setEmiList(response.data);
//     } catch (error) {
//       console.error("Error fetching EMI:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Pagination calculation
//   const indexOfLastRecord = currentPage * recordsPerPage;
//   const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
//   const currentRecords = emiList.slice(indexOfFirstRecord, indexOfLastRecord);

//   const totalPages = Math.ceil(emiList.length / recordsPerPage);
//   const paginate = (pageNumber) => setCurrentPage(pageNumber);

//   const getPageNumbers = () => {
//     const pages = [];
//     if (totalPages <= 5) {
//       for (let i = 1; i <= totalPages; i++) pages.push(i);
//     } else {
//       if (currentPage <= 3) {
//         pages.push(1, 2, 3, "...", totalPages);
//       } else if (currentPage >= totalPages - 2) {
//         pages.push(1, "...", totalPages - 2, totalPages - 1, totalPages);
//       } else {
//         pages.push(1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages);
//       }
//     }
//     return pages;
//   };

//   return (
//     <div className="container mt-4">
//       <h3 className="mb-4">EMI Calculator</h3>

//       {/* Form  */}
//       <div className="card p-3 shadow-sm mb-4">
//         <div className="row">

//           {/* Inputs */}
//           {[
//             { label: "Loan Amount", name: "loanAmount" },
//             { label: "Interest Rate (per day %)", name: "interestRate" },
//             { label: "Tenure Days", name: "tenureDays" },
//             { label: "Platform Fee %", name: "platformFee" },
//             { label: "Collection Fee %", name: "collectionFee" },
//             { label: "Convenience Fee %", name: "convenienceFee" }
//           ].map((field, idx) => (
//             <div className="col-md-4 mb-3" key={idx}>
//               <label>{field.label}</label>
//               <input
//                 type="number"
//                 className="form-control"
//                 name={field.name}
//                 value={formData[field.name]}
//                 onChange={handleChange}
//               />
//             </div>
//           ))}

//           {/* Repayment Type */}
//           <div className="col-md-4 mb-3">
//             <label>Repayment Type</label>
//             <select
//               className="form-control"
//               name="repaymentType"
//               value={formData.repaymentType}
//               onChange={handleChange}
//             >
//               <option value="1">Daily EMI</option>
//               <option value="4">Single EMI</option>
//             </select>
//           </div>

//         </div>

//         <button className="btn btn-primary mt-2" onClick={calculateEmi}>
//           Calculate EMI
//         </button>
//       </div>

//       {/* Loading */}
//       {loading && <div className="alert alert-info">Calculating...</div>}

//       {/* EMI Table */}
//       {emiList.length > 0 && (
//         <div className="card p-3 shadow-sm">
//           <h5 className="mb-3">EMI Schedule</h5>

//           <div className="table-responsive">
//             <table className="table table-bordered table-hover">
//               <thead className="table-dark">
//                 <tr>
//                   <th>S.No</th>
//                   <th>EMI Number</th>
//                   <th>EMI Date</th>
//                   <th>Principal</th>
//                   <th>Interest</th>
//                   <th>Fees</th>
//                   <th>EMI Amount</th>
//                   <th>Outstanding</th>
//                 </tr>
//               </thead>
//               <tbody>

//                 {currentRecords.map((emi, index) => (
//                   <tr key={index}>
//                     <td>{indexOfFirstRecord + index + 1}</td>
//                     <td>{emi.emiNumber}</td>
//                     <td>{emi.emiDate}</td>
//                     <td>₹{emi.principal}</td>
//                     <td>₹{emi.interest}</td>
//                     <td>₹{emi.fees}</td>
//                     <td className="fw-bold">₹{emi.emiAmount}</td>
//                     <td>₹{emi.outstandingAmount}</td>
//                   </tr>
//                 ))}

//               </tbody>
//             </table>
//           </div>

//           {/* Pagination */}
//           {totalPages > 1 && (
//             <nav className="mt-3">
//               <ul className="pagination justify-content-center">

//                 <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
//                   <button className="page-link" onClick={() => paginate(currentPage - 1)}>Prev</button>
//                 </li>

//                 {getPageNumbers().map((number, idx) => (
//                   <li
//                     key={idx}
//                     className={`page-item ${currentPage === number ? "active" : ""} ${number === "..." ? "disabled" : ""}`}
//                   >
//                     <button
//                       className="page-link"
//                       onClick={() => typeof number === "number" && paginate(number)}
//                       disabled={number === "..."}
//                     >
//                       {number}
//                     </button>
//                   </li>
//                 ))}

//                 <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
//                   <button className="page-link" onClick={() => paginate(currentPage + 1)}>Next</button>
//                 </li>

//               </ul>
//             </nav>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export default EmiCalculator;


import React, { useState } from 'react';
import axiosInstance from '../request';
import { URL } from '../api';

const EmiCalculator = () => {
  const [formData, setFormData] = useState({
    loanAmount: "",
    interestRate: "",
    tenureDays: "",
    platformFee: "",
    collectionFee: "",
    convenienceFee: "",
    repaymentType: "1"
  });

  const [emiList, setEmiList] = useState([]);
  const [loading, setLoading] = useState(false);

  // Modal State
  const [showModal, setShowModal] = useState(false);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 10;

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const calculateEmi = async () => {
    setLoading(true);
    setEmiList([]);

    try {
      const {
        loanAmount,
        interestRate,
        tenureDays,
        platformFee,
        collectionFee,
        convenienceFee,
        repaymentType
      } = formData;

      const response = await axiosInstance.get(
        `${URL.EMI_CALCULATE}?loanAmount=${loanAmount}&interestRate=${interestRate}&tenureDays=${tenureDays}&platformFee=${platformFee}&collectionFee=${collectionFee}&convenienceFee=${convenienceFee}&repaymentType=${repaymentType}`
      );

      setEmiList(response.data);

      // 🔥 Open Popup After Receiving EMI Data
      setShowModal(true);
    } catch (error) {
      console.error("Error fetching EMI:", error);
    } finally {
      setLoading(false);
    }
  };

  // Pagination calculation
  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = emiList.slice(indexOfFirstRecord, indexOfLastRecord);

  const totalPages = Math.ceil(emiList.length / recordsPerPage);
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  const getPageNumbers = () => {
    const pages = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, "...", totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, "...", totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, "...", currentPage - 1, currentPage, currentPage + 1, "...", totalPages);
      }
    }
    return pages;
  };

  return (
    <div className="container mt-4">
      <h3 className="mb-4">EMI Calculator</h3>

      {/* Form  */}
      <div className="card p-3 shadow-sm mb-4">
        <div className="row">

          {/* Inputs */}
          {[
            { label: "Loan Amount", name: "loanAmount" },
            { label: "Interest Rate (per day %)", name: "interestRate" },
            { label: "Tenure Days", name: "tenureDays" },
            { label: "Platform Fee %", name: "platformFee" },
            { label: "Collection Fee %", name: "collectionFee" },
            { label: "Convenience Fee %", name: "convenienceFee" }
          ].map((field, idx) => (
            <div className="col-md-4 mb-3" key={idx}>
              <label>{field.label}</label>
              <input
                type="number"
                className="form-control"
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
              />
            </div>
          ))}

          {/* Repayment Type */}
          <div className="col-md-4 mb-3">
            <label>Repayment Type</label>
            <select
              className="form-control"
              name="repaymentType"
              value={formData.repaymentType}
              onChange={handleChange}
            >
              <option value="1">Daily EMI</option>
              <option value="4">Single EMI</option>
            </select>
          </div>

        </div>

        <button className="btn btn-primary mt-2" onClick={calculateEmi}>
          Calculate EMI
        </button>
      </div>

      {/* Loading */}
      {loading && <div className="alert alert-info">Calculating...</div>}

      {/* ======================= */}
      {/*   EMI POPUP MODAL       */}
      {/* ======================= */}
      {showModal && (
        <div
          className="modal show fade"
          style={{ display: "block", background: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-lg">
            <div className="modal-content">

              <div className="modal-header">
                <h5 className="modal-title">EMI Schedule</h5>
                <button className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>

              {/* Scrollable area */}
              <div className="modal-body" style={{ maxHeight: "70vh", overflowY: "auto" }}>
                <div className="table-responsive">
                  <table className="table table-bordered table-hover">
                    <thead className="table-dark">
                      <tr>
                        <th>S.No</th>
                        <th>EMI Number</th>
                        <th>EMI Date</th>
                        <th>Principal</th>
                        <th>Interest</th>
                        <th>Fees</th>
                        <th>EMI Amount</th>
                        <th>Outstanding</th>
                      </tr>
                    </thead>
                    <tbody>
                      {emiList.map((emi, index) => (
                        <tr key={index}>
                          <td>{index + 1}</td>
                          <td>{emi.emiNumber}</td>
                          <td>{emi.emiDate}</td>
                          <td>₹{emi.principal}</td>
                          <td>₹{emi.interest}</td>
                          <td>₹{emi.fees}</td>
                          <td className="fw-bold">₹{emi.emiAmount}</td>
                          <td>₹{emi.outstandingAmount}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
                  Close
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default EmiCalculator;
