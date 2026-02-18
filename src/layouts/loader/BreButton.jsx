import React, { useEffect, useState } from "react";
import { Button, Card, CardBody, Spinner, Alert } from "reactstrap";
import axiosInstance from "../../request.jsx"; // your axios config
import { URL } from "../../api.jsx";

const BreButton = () => {
  const [schedulerStatus, setSchedulerStatus] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  // ✅ Fetch scheduler status from backend
  const fetchStatus = () => {
    setLoading(true);
    axiosInstance.get(URL.STATUS_BRE_BUTTON)
      .then(res => {
        setSchedulerStatus(res.data === "Scheduler is ON");
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setMessage("Failed to fetch scheduler status.");
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchStatus();
  }, []);

  // ✅ Helper to show temporary message
  const showMessage = (msg, duration = 3000) => {
    setMessage(msg);
    setTimeout(() => setMessage(""), duration);
  };

  // ✅ Toggle scheduler
  const toggleScheduler = () => {
    setLoading(true);
    axiosInstance.post(`${URL.TOGGLE_BRE_BUTTON}?enable=${!schedulerStatus}`)
      .then(res => {
        setSchedulerStatus(!schedulerStatus);
        showMessage(res.data); // show once
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        showMessage("Failed to toggle scheduler.");
        setLoading(false);
      });
  };

  // ✅ Manual run of BRE
  const runNow = () => {
    setLoading(true);
    axiosInstance.post(URL.RUN_NOW_BRE_ALL)
      .then(res => {
        showMessage(res.data); // show once
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        showMessage("Failed to run BRE manually.");
        setLoading(false);
      });
  };

  return (
    <Card style={{ width: "50%", margin: "20px auto" }}>
      <CardBody>
        <h4>BRE Scheduler Control</h4>
        {loading && <Spinner />}

        {/* Message alert at top */}
        {message && <Alert color="info">{message}</Alert>}

        <div style={{ marginTop: "20px", display: "flex", gap: "10px" }}>
          <Button color={schedulerStatus ? "danger" : "success"} onClick={toggleScheduler}>
            {schedulerStatus ? "Turn OFF Scheduler" : "Turn ON Scheduler"}
          </Button>

          <Button color="primary" onClick={runNow}>
            Run BRE Manually
          </Button>
        </div>

        {/* Persistent scheduler status at bottom */}
        <div style={{ marginTop: "20px" }}>
          Current Scheduler Status: <strong>{schedulerStatus ? "ON" : "OFF"}</strong>
        </div>
      </CardBody>
    </Card>
  );
};

export default BreButton;
