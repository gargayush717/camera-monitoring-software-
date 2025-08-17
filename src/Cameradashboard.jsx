import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

export default function CameraDashboard() {
  const [view, setView] = useState("all");
  const [alerts, setAlerts] = useState([]);
  const [filters, setFilters] = useState({ type: "", severity: "", zone: "" });
  const [time, setTime] = useState("12:00");
  const [selectedIncident, setSelectedIncident] = useState(null);

  const [showModal, setShowModal] = useState(false);
  const video1 = "/videos/video1.mp4";

  useEffect(() => {
    setAlerts([
      {
        id: 1,
        type: "Intrusion",
        severity: "High",
        zone: "Floor 2",
        time: "12:05",
        image:
          "https://ak6.picdn.net/shutterstock/videos/4478756/thumb/1.jpg?i10c=img.resize(height:160"
      },
      {
        id: 2,
        type: "Loitering",
        severity: "Medium",
        zone: "Lobby",
        time: "12:10",
        image:
          "https://ak6.picdn.net/shutterstock/videos/4478756/thumb/1.jpg?i10c=img.resize(height:160"
      },
      {
        id: 3,
        type: "Smoke",
        severity: "Critical",
        zone: "Server Room",
        time: "12:12",
        image:
          "https://ak6.picdn.net/shutterstock/videos/4478756/thumb/1.jpg?i10c=img.resize(height:160"
      },
      {
        id: 4,
        type: "Door Force Open",
        severity: "Low",
        zone: "Parking",
        time: "12:15",
        image:
          "https://ak6.picdn.net/shutterstock/videos/4478756/thumb/1.jpg?i10c=img.resize(height:160)"
      }
    ]);
  }, []);

  const filteredAlerts = alerts.filter(
    (a) =>
      (filters.type ? a.type === filters.type : true) &&
      (filters.severity ? a.severity === filters.severity : true) &&
      (filters.zone ? a.zone === filters.zone : true)
  );

  const renderView = () => {
    const cameraSets = {
      cam1: [1],
      cam2: [2],
      two: [1, 2],
      four: [1, 2, 3, 4],
      all: [1, 2, 3, 4, 5, 6]
    };
    return (cameraSets[view] || []).map((cam) => (
      <div
        key={cam}
        className={`${
          (cameraSets[view] || []).length <= 2 ? "col-md-6" : "col-md-4"
        } mb-3`}
      >
        <video src={video1} className="w-100" autoPlay loop muted />
        <p className="text-center mt-2">Camera {cam}</p>
      </div>
    ));
  };

  return (
    <div className="container-fluid mt-4">
      <div className="row">
        {/* Left Side - Camera View */}
        <div className="col-md-8">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h3 className="mb-0">Live Camera Feed</h3>
            <Link to="/" className="btn btn-primary btn-sm">
              Go to Camera Feed
            </Link>
          </div>

          <div className="mb-3">
            {["cam1", "cam2", "two", "four", "all"].map((btn) => (
              <button
                key={btn}
                className="btn btn-outline-primary me-2"
                onClick={() => setView(btn)}
              >
                {btn === "cam1" && "Camera 1"}
                {btn === "cam2" && "Camera 2"}
                {btn === "two" && "2 Cameras"}
                {btn === "four" && "4 Cameras"}
                {btn === "all" && "All 6"}
              </button>
            ))}
          </div>

          <div className="row">{renderView()}</div>
        </div>

        {/* Right Side - Alert Summary */}
        <div className="col-md-4">
          <h4 className="mb-3">Alert Summary</h4>

          {/* Filters */}
          <div className="card p-3 mb-3">
            <select
              className="form-select mb-2"
              onChange={(e) =>
                setFilters({ ...filters, type: e.target.value })
              }
            >
              <option value="">Alert Type</option>
              <option>Intrusion</option>
              <option>Loitering</option>
              <option>Smoke</option>
              <option>Door Force Open</option>
            </select>
            <select
              className="form-select mb-2"
              onChange={(e) =>
                setFilters({ ...filters, severity: e.target.value })
              }
            >
              <option value="">Severity</option>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
              <option>Critical</option>
            </select>
            <select
              className="form-select mb-2"
              onChange={(e) => setFilters({ ...filters, zone: e.target.value })}
            >
              <option value="">Zone</option>
              <option>Lobby</option>
              <option>Floor 2</option>
              <option>Server Room</option>
              <option>Parking</option>
            </select>
          </div>

          {/* Time Filter */}
          <div className="card p-3 mb-3">
            <input
              type="time"
              className="form-control"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
          </div>

          {/* Alerts List with View Details */}
          <div className="card p-3">
            {filteredAlerts.map((alert) => (
              <div
                key={alert.id}
                className={`alert d-flex align-items-center justify-content-between mb-2 ${
                  alert.severity === "Critical"
                    ? "alert-danger"
                    : alert.severity === "High"
                    ? "alert-warning"
                    : alert.severity === "Medium"
                    ? "alert-info"
                    : "alert-secondary"
                }`}
              >
                <div>
                  <strong>{alert.type}</strong> - {alert.zone} ({alert.time})
                </div>

                <div className="d-flex align-items-center">
                  <img
                    src={alert.image}
                    alt="thumb"
                    style={{
                      width: 50,
                      height: "auto",
                      borderRadius: 4,
                      marginRight: 8
                    }}
                  />
                  <button
                    className="btn btn-sm btn-primary"
                    onClick={() => {
                      setSelectedIncident(alert);
                      setShowModal(true);
                    }}
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && selectedIncident && (
        <div
          className="modal fade show"
          style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5>Incident Details</h5>
                <button
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <p>
                  <strong>Type:</strong> {selectedIncident.type}
                </p>
                <p>
                  <strong>Severity:</strong> {selectedIncident.severity}
                </p>
                <p>
                  <strong>Zone:</strong> {selectedIncident.zone}
                </p>
                <p>
                  <strong>Time:</strong> {selectedIncident.time}
                </p>
                <img
                  src={selectedIncident.image}
                  className="img-fluid rounded mb-3"
                  alt="Snapshot"
                />
                <h6>Linked Sensors</h6>
                <ul>
                  <li>Motion Sensor - Zone 2</li>
                  <li>Door Sensor - Zone 2</li>
                </ul>
                <h6>Operator Notes</h6>
                <textarea
                  className="form-control"
                  rows="3"
                  placeholder="Enter notes..."
                ></textarea>
                <button className="btn btn-success btn-sm mt-2">
                  Save Notes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
