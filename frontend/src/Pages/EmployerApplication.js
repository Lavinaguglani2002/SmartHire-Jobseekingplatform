
import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../axios";
import ScheduleInterviewModal from "./Interview";

function EmployerApplications() {
  const { id } = useParams();
  const [apps, setApps] = useState([]);
  const token = localStorage.getItem("token");

  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [selectedAppId, setSelectedAppId] = useState(null);

  const openInterviewModal = (app) => {
    setSelectedAppId(app._id);
    setShowModal(true);
  };

  const closeInterviewModal = () => {
    setShowModal(false);
    setSelectedAppId(null);
  };

  // Fetch applications
  const fetchApps = async () => {
    try {
      const url = id ? `/employerapplications/${id}` : `/employerapplications`;

      const res = await api.get(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setApps(res.data);
    } catch (error) {
      console.log("Error fetching applications:", error);
    }
  };

  useEffect(() => {
    fetchApps();
  }, [id, token]);

  // Update status
  const updateStatus = async (appId, status) => {
    try {
      await api.put(
        `/updateapplication/${appId}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setApps(apps.map(app => app._id === appId ? { ...app, status } : app));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <div className="container py-4 px-2"> {/* Phone par padding sahi rakhne ke liye px-2 kiya */}
        <h2 className="text-center mb-4 fs-4 fw-bold">📄 Job Applications</h2> {/* fs-4 for responsive title */}

        {apps.length === 0 ? (
          <p className="text-center text-muted">No applications found</p>
        ) : (
          /* 🔥 RESPONSIVE FIX 1: Wrapper to allow smooth swiping on mobile */
          <div className="table-responsive shadow-sm rounded border">
            <table className="table table-bordered table-striped align-middle mb-0" style={{ minWidth: "600px" }}>
              <thead className="table-dark">
                <tr className="text-nowrap">
                  <th>Candidate</th>
                  <th>Email</th>
                  <th>Resume</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {apps.map(app => {
                  const resumeUrl = app.resume || app.userId?.resume;

                  return (
                    <tr key={app._id}>
                      {/* text-nowrap se text ajeeb tarah wrap nahi hoga */}
                      <td className="text-nowrap fw-semibold">{app.userId?.name || "N/A"}</td>
                      <td>{app.userId?.email || "N/A"}</td>
                      <td>
                        {resumeUrl ? (
                          <div className="d-flex flex-column gap-2" style={{ width: "140px" }}> {/* 🔥 RESPONSIVE FIX 2: Mobile specific width */}
                            {/* Live Google Preview Iframe */}
                            <div style={{ width: "100%", height: "90px", overflow: "hidden", border: "1px solid #dee2e6", borderRadius: "6px" }}>
                              <iframe
                                src={`https://docs.google.com/gview?url=${encodeURIComponent(resumeUrl)}&embedded=true`}
                                width="100%"
                                height="100%"
                                title="Resume Thumb"
                                style={{ border: "none" }}
                              />
                            </div>
                            {/* Full Screen Open Button */}
                            <a
                              href={resumeUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="btn btn-sm btn-info text-white text-center py-1 px-2"
                              style={{ fontSize: "11px", borderRadius: "4px" }}
                            >
                              Open Resume
                            </a>
                          </div>
                        ) : (
                          <span className="text-danger small">No Resume</span>
                        )}
                      </td>
                      <td className="text-nowrap">
                        {app.status === "accepted" && (
                          <button
                            className="btn btn-info btn-sm text-white"
                            onClick={() => openInterviewModal(app)}
                          >
                            📅 Schedule
                          </button>
                        )}
                        {app.status === "rejected" && (
                          <span className="badge bg-danger p-2">Rejected</span>
                        )}
                        {app.status === "pending" && (
                          <span className="badge bg-warning text-dark p-2">Pending</span>
                        )}
                        {app.status === "interview_scheduled" && (
                          <span className="badge bg-primary p-2">Scheduled</span>
                        )}
                      </td>
                      <td className="text-nowrap">
                        <div className="d-flex gap-1"> 
                          <button
                            className="btn btn-success btn-sm px-2"
                            disabled={
                              app.status === "accepted" ||
                              app.status === "rejected" ||
                              app.status === "interview_scheduled"
                            }
                            onClick={() => updateStatus(app._id, "accepted")}
                          >
                            Accept
                          </button>

                          <button
                            className="btn btn-danger btn-sm px-2"
                            disabled={
                              app.status === "accepted" ||
                              app.status === "rejected" ||
                              app.status === "interview_scheduled"
                            }
                            onClick={() => updateStatus(app._id, "rejected")}
                          >
                            Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Schedule Interview Modal */}
      <ScheduleInterviewModal
        show={showModal}
        onClose={closeInterviewModal}
        applicationId={selectedAppId}
        fetchApplications={fetchApps}
      />
    </div>
  );
}

export default EmployerApplications;

