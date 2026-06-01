import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../axios";

function ScheduleInterviewModal({ show, onClose, applicationId, fetchApplications }) {
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [mode, setMode] = useState("online");
  const [location, setLocation] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Session expired. Please log in again. ❌");
      navigate("/login");
      return;
    }

    try {
      setIsSubmitting(true);
      
      const finalLocation = mode === "online" ? (location || "Google Meet / Zoom Link will be shared") : location;

      await api.post(
        "/scheduleinterview",
        {
          applicationId,
          date,
          time,
          mode,
          location: finalLocation,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert("Interview scheduled successfully! 🎉");
      
      if (typeof fetchApplications === "function") {
        fetchApplications(); 
      }
      onClose();
      navigate("/getcandidateinterviews"); 
      
    } catch (error) {
      console.error("Scheduling Error:", error);
      alert(error.response?.data?.message || "Failed to schedule interview. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleModeChange = (e) => {
    const selectedMode = e.target.value;
    setMode(selectedMode);
    if (selectedMode === "online") {
      setLocation("");
    }
  };

  if (!show) return null;

  return (
    <div className="custom-modal-backdrop px-2"> {/* Mobile padding safeguard */}
      <div className="custom-modal-dialog shadow-lg border-0">
        <div className="modal-content p-3 p-sm-4 border-0" style={{ borderRadius: "16px", boxSizing: "border-box" }}>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-bold mb-0 text-dark fs-5">📅 Schedule Interview</h5>
            <button type="button" className="btn-close" onClick={onClose} aria-label="Close"></button>
          </div>
          
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label small fw-bold text-secondary">Date</label>
              <input
                type="date"
                className="form-control text-dark"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
                style={{ borderRadius: "8px", fontSize: "14px", height: "40px" }}
              />
            </div>
            
            <div className="mb-3">
              <label className="form-label small fw-bold text-secondary">Time</label>
              <input
                type="time"
                className="form-control text-dark"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
                style={{ borderRadius: "8px", fontSize: "14px", height: "40px" }}
              />
            </div>
            
            <div className="mb-3">
              <label className="form-label small fw-bold text-secondary">Mode</label>
              <select
                className="form-select text-dark"
                value={mode}
                onChange={handleModeChange}
                style={{ borderRadius: "8px", fontSize: "14px", height: "40px" }}
              >
                <option value="online">Online (Virtual Platform)</option>
                <option value="offline">Offline (In-Person Office)</option>
              </select>
            </div>
            
            {mode === "offline" ? (
              <div className="mb-3 animate-fade-in">
                <label className="form-label small fw-bold text-secondary">Office Location Address</label>
                <input
                  type="text"
                  className="form-control text-dark"
                  placeholder="e.g., Suite 404, Building Alpha"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  required={mode === "offline"}
                  style={{ borderRadius: "8px", fontSize: "14px" }}
                />
              </div>
            ) : (
              <div className="mb-3">
                <label className="form-label small fw-bold text-secondary">Meeting Link / Instructions (Optional)</label>
                <input
                  type="text"
                  className="form-control text-dark"
                  placeholder="e.g., Zoom/Meet URL setup link"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  style={{ borderRadius: "8px", fontSize: "14px" }}
                />
              </div>
            )}
            
            <div className="d-flex justify-content-end gap-2 mt-4 pt-2 border-top">
              <button 
                type="button" 
                className="btn btn-light fw-semibold px-3 py-2 text-secondary small" 
                onClick={onClose} 
                disabled={isSubmitting}
                style={{ borderRadius: "8px", fontSize: "14px" }}
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="btn btn-primary fw-bold px-3 py-2 small" 
                disabled={isSubmitting}
                style={{ borderRadius: "8px", background: "#2563eb", border: "none", fontSize: "14px" }}
              >
                {isSubmitting ? "Processing... ⏳" : "Schedule Now"}
              </button>
            </div>
          </form>
        </div>
      </div>
      
      {/* Scope optimized CSS wrapper */}
      <style>{`
        .custom-modal-backdrop {
          position: fixed;
          top: 0; left: 0; right: 0; bottom: 0;
          background: rgba(15, 23, 42, 0.6);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 999999; /* Higher priority stack index */
          backdrop-filter: blur(4px);
          overflow-y: auto;
          box-sizing: border-box;
        }
        .custom-modal-dialog {
          background: white;
          border-radius: 16px;
          width: 100%;
          max-width: 400px; /* Perfectly structured standard limit */
          margin: auto;
          box-sizing: border-box;
        }
        .animate-fade-in {
          animation: fadeIn 0.25s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}

export default ScheduleInterviewModal;