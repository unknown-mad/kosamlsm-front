import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Spinner,
  Button,
  Input,
  Form,
  Label,
  Modal,
  ModalHeader,
  ModalBody,
  Popover,
  PopoverBody,
} from "reactstrap";
import axiosInstance from "../request";
import { URL } from "../api";
import getPrivilegeList from "./PrivilegeList";

const Wallet = () => {
  const navigate = useNavigate();
  const privilegeList = getPrivilegeList();
  const [wallets, setWallets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [collections, setCollections] = useState([]);
  const [collectionLoading, setCollectionLoading] = useState(false);

  // Add Balance modal
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [selectedWallet, setSelectedWallet] = useState(null);
  const [balanceType, setBalanceType] = useState(1); // 1 = From Collection, 2 = New Balance
  const [amount, setAmount] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);
  const [addLoading, setAddLoading] = useState(false);
  const [addError, setAddError] = useState("");
  const [addSuccess, setAddSuccess] = useState("");

  // Info popover - last 10 balance additions
  const [popoverOpen, setPopoverOpen] = useState(null);
  const [transactions, setTransactions] = useState({});
  const [transLoading, setTransLoading] = useState({});

  const fetchWallets = async () => {
    setLoading(true);
    try {
      const res = await axiosInstance.get(URL.WALLET_LIST);
      const data = Array.isArray(res?.data) ? res.data : res?.data?.wallets || [];
      setWallets(data);
    } catch (err) {
      console.error("Error fetching wallets:", err);
      // Mock data for demo when API not ready
      setWallets([
        { wallet_id: "W001", branch_name: "Main Branch", wallet_balance: 50000 },
        { wallet_id: "W002", branch_name: "North Branch", wallet_balance: 25000 },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const fetchCollections = async () => {
    if (!privilegeList.collectionTabView) return;
    setCollectionLoading(true);
    try {
      const res = await axiosInstance.get(
        `${URL.COLLECTION_LIST}?page=0&size=5`
      );
      const data = Array.isArray(res?.data) ? res.data : [];
      setCollections(data);
    } catch (err) {
      console.error("Error fetching collections:", err);
      setCollections([]);
    } finally {
      setCollectionLoading(false);
    }
  };

  useEffect(() => {
    fetchWallets();
    fetchCollections();
  }, []);

  const openAddModal = (wallet) => {
    setSelectedWallet(wallet);
    setBalanceType(1);
    setAmount("");
    setOtp("");
    setOtpSent(false);
    setAddError("");
    setAddSuccess("");
    setAddModalOpen(true);
  };

  const handleSendOtp = async () => {
    const amt = parseFloat(amount);
    if (!amount || amt <= 0) {
      setAddError("Please enter a valid amount.");
      return;
    }
    setAddError("");
    setOtpLoading(true);
    try {
      await axiosInstance.post(URL.WALLET_SEND_OTP, {
        wallet_id: selectedWallet?.wallet_id,
        amount: amt,
        balance_type: balanceType,
      });
      setOtpSent(true);
      setAddSuccess("OTP sent successfully. Check your registered mobile/email.");
    } catch (err) {
      setAddError(err?.response?.data?.message || "Failed to send OTP.");
    } finally {
      setOtpLoading(false);
    }
  };

  const handleVerifyAndAdd = async () => {
    if (!otp || otp.trim().length < 4) {
      setAddError("Please enter a valid OTP.");
      return;
    }
    setAddError("");
    setAddLoading(true);
    try {
      await axiosInstance.post(URL.WALLET_BALANCE_ADD, {
        wallet_id: selectedWallet?.wallet_id,
        amount: parseFloat(amount),
        otp: otp.trim(),
        balance_type: balanceType,
      });
      setAddSuccess("Balance added successfully.");
      fetchWallets();
      setTimeout(() => {
        setAddModalOpen(false);
      }, 1500);
    } catch (err) {
      setAddError(err?.response?.data?.message || "Failed to add balance. Invalid OTP.");
    } finally {
      setAddLoading(false);
    }
  };

  const togglePopover = async (walletId) => {
    if (popoverOpen === walletId) {
      setPopoverOpen(null);
      return;
    }
    setPopoverOpen(walletId);
    if (!transactions[walletId]) {
      setTransLoading((p) => ({ ...p, [walletId]: true }));
      try {
        const res = await axiosInstance.get(
          `${URL.WALLET_LAST_TRANSACTIONS}?wallet_id=${walletId}&limit=10`
        );
        const list = Array.isArray(res?.data) ? res.data : res?.data?.transactions || [];
        setTransactions((t) => ({ ...t, [walletId]: list }));
      } catch (err) {
        setTransactions((t) => ({ ...t, [walletId]: [] }));
      } finally {
        setTransLoading((p) => ({ ...p, [walletId]: false }));
      }
    }
  };

  return (
    <div className="container" style={{ fontSize: "14px" }}>
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <h3 className="mb-0">Wallet</h3>
        <div className="d-flex gap-2">
          {privilegeList.collectionTabView && (
            <Button color="primary" size="sm" onClick={() => navigate("/CollectionList")}>
              <i className="bi bi-cash-coin me-2"></i>Demand/Collection
            </Button>
          )}
        </div>
      </div>

      {loading ? (
        <div className="d-flex align-items-center mt-3" style={{ gap: 8 }}>
          <Spinner size="sm" /> <span>Loading wallets...</span>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>S.No.</th>
                <th>Wallet ID</th>
                <th>Branch Name</th>
                <th>Wallet Balance</th>
                <th>Collection</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {wallets.length > 0 ? (
                wallets.map((item, index) => (
                  <tr key={item.wallet_id || index}>
                    <td>{index + 1}</td>
                    <td>{item.wallet_id}</td>
                    <td>{item.branch_name}</td>
                    <td>₹{Number(item.wallet_balance || 0).toLocaleString()}</td>
                    <td>₹{Number(item.collection || item.collection_balance || 0).toLocaleString()}</td>
                    <td>
                      <div className="d-flex align-items-center gap-2">
                        <Button
                          color="info"
                          size="sm"
                          id={`info-${item.wallet_id}`}
                          onClick={() => togglePopover(item.wallet_id)}
                        >
                          <i className="bi bi-info-circle"></i>
                        </Button>
                        <Popover
                          placement="bottom"
                          isOpen={popoverOpen === item.wallet_id}
                          target={`info-${item.wallet_id}`}
                          toggle={() => setPopoverOpen(null)}
                        >
                          <PopoverBody>
                            <strong>Last 10 Balance Additions</strong>
                            <hr className="my-2" />
                            {transLoading[item.wallet_id] ? (
                              <small>Loading...</small>
                            ) : (transactions[item.wallet_id] || []).length === 0 ? (
                              <small className="text-muted">No transactions found.</small>
                            ) : (
                              <div className="small">
                                {(transactions[item.wallet_id] || []).map((tx, i) => (
                                  <div key={i} className="d-flex justify-content-between py-1 border-bottom">
                                    <span>₹{Number(tx.amount || 0).toLocaleString()}</span>
                                    <span>
                                      {tx.created_at
                                        ? new Date(tx.created_at).toLocaleString()
                                        : tx.date || "-"}
                                    </span>
                                  </div>
                                ))}
                              </div>
                            )}
                          </PopoverBody>
                        </Popover>
                        <Button
                          color="primary"
                          size="sm"
                          onClick={() => openAddModal(item)}
                        >
                          Add Balance
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="text-center text-muted">
                    No wallet records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}

      {privilegeList.collectionTabView && (
        <div className="mt-5">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="mb-0">Collection</h5>
            <Button color="primary" size="sm" onClick={() => navigate("/CollectionList")}>
              View All
            </Button>
          </div>
          {collectionLoading ? (
            <div className="d-flex align-items-center mt-2" style={{ gap: 8 }}>
              <Spinner size="sm" /> <span>Loading collections...</span>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-bordered table-hover align-middle">
                <thead className="table-dark">
                  <tr>
                    <th>S.No.</th>
                    <th>Cust Name</th>
                    <th>C.ID</th>
                    <th>L.ID</th>
                    <th>Collection Date</th>
                    <th>Amount (₹)</th>
                  </tr>
                </thead>
                <tbody>
                  {collections.length > 0 ? (
                    collections.map((item, index) => (
                      <tr key={index}>
                        <td>{index + 1}</td>
                        <td>{item.full_name || "-"}</td>
                        <td>{item.customer_id || "-"}</td>
                        <td>{item.loan_id || "-"}</td>
                        <td>
                          {item.tran_date
                            ? `${item.tran_date.split("-")[2]}-${item.tran_date.split("-")[1]}-${item.tran_date.split("-")[0]}`
                            : "-"}
                        </td>
                        <td>₹{Number(item.tran_amount || 0).toLocaleString()}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="text-center text-muted">
                        No collection records found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Add Balance Modal */}
      <Modal isOpen={addModalOpen} toggle={() => setAddModalOpen(false)} size="sm">
        <ModalHeader toggle={() => setAddModalOpen(false)}>
          Add Balance - {selectedWallet?.wallet_id}
        </ModalHeader>
        <ModalBody>
          {selectedWallet && (
            <>
              <p className="mb-2">
                <strong>Branch:</strong> {selectedWallet.branch_name}
              </p>
              <p className="mb-3">
                <strong>Current Balance:</strong> ₹
                {Number(selectedWallet.wallet_balance || 0).toLocaleString()}
              </p>
              <Form>
                <Label className="fw-bold">Type of Balance</Label>
                <div className="d-flex gap-4 mt-2 mb-3">
                  <label className="d-flex align-items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="balanceType"
                      checked={balanceType === 1}
                      onChange={() => setBalanceType(1)}
                      disabled={otpSent}
                    />
                    <span>Collection</span>
                  </label>
                  <label className="d-flex align-items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="balanceType"
                      checked={balanceType === 2}
                      onChange={() => setBalanceType(2)}
                      disabled={otpSent}
                    />
                    <span>New Balance</span>
                  </label>
                </div>
                <Label className="fw-bold">Amount</Label>
                <Input
                  type="number"
                  min="1"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Enter amount"
                  bsSize="sm"
                  disabled={otpSent}
                />

                {!otpSent ? (
                  <Button
                    color="primary"
                    size="sm"
                    className="mt-3 w-100"
                    onClick={handleSendOtp}
                    disabled={otpLoading}
                  >
                    {otpLoading ? "Sending..." : "Send OTP"}
                  </Button>
                ) : (
                  <>
                    <Label className="fw-bold mt-3">Enter OTP</Label>
                    <Input
                      type="text"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                      placeholder="6 digit OTP"
                      bsSize="sm"
                      maxLength={6}
                    />
                    <Button
                      color="success"
                      size="sm"
                      className="mt-3 w-100"
                      onClick={handleVerifyAndAdd}
                      disabled={addLoading}
                    >
                      {addLoading ? "Adding..." : "Verify OTP & Add Balance"}
                    </Button>
                  </>
                )}

                {addError && (
                  <div className="alert alert-danger mt-2 py-2 mb-0 small">{addError}</div>
                )}
                {addSuccess && (
                  <div className="alert alert-success mt-2 py-2 mb-0 small">{addSuccess}</div>
                )}
              </Form>
            </>
          )}
        </ModalBody>
      </Modal>
    </div>
  );
};

export default Wallet;
