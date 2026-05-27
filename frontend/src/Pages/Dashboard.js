import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import ApplyButton from "./ApplyButton";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Dashboard.css";
import api from "../axios";

const Dashboard = () => {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));
  const email = user?.email || "";

  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const appliedJobIds = applications.map((app) => app.jobId?._id);

  // 🔐 Redirect if not logged in
  useEffect(() => {
    if (!token) navigate("/login");
  }, [token, navigate]);

  // 📦 Fetch Jobs
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await api.get("/getjobs");
        if (role === "employer") {
          setJobs(res.data.filter((j) => j.employerId?.email === email));
        } else {
          setJobs(res.data);
        }
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    if (token) fetchJobs();
  }, [role, email, token]);

  // 📌 Fetch Applications with useCallback to prevent memory leakage loops
  const fetchApplications = useCallback(async () => {
    try {
      const url = role === "jobseeker" ? "/myapplications" : "/employerapplications";
      const res = await api.get(url, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setApplications(res.data);
    } catch (err) {
      console.log(err);
    }
  }, [role, token]);

  useEffect(() => {
    if (token) fetchApplications();
  }, [role, fetchApplications, token]);

  // 🚪 Logout
  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  // ❌ Delete Job
  const handleDeleteJob = async (id) => {
    if (!window.confirm("Are you sure you want to delete this job posting?")) return;

    try {
      await api.delete(`/deletejob/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setJobs(jobs.filter((j) => j._id !== id));
      alert("Job Deleted Successfully ✅");
    } catch (err) {
      console.log(err);
      alert("Delete action failed");
    }
  };

  // ✔ Mark Application Completed
  const handleMarkCompleted = async (id) => {
    try {
      await api.put(`/updatestatus/${id}`, { status: "completed" }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchApplications();
    } catch (err) {
      console.log(err);
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100 text-white" style={{ background: "#3b5274" }}>
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading Dashboard...</span>
        </div>
      </div>
    );
  }

  return (
    <div 
      style={{ 
        minHeight: "100vh", 
        // 🌌 Premium Deep Corporate Navy Blue & Amethyst Velvet with Pink Highlights
        background: "linear-gradient(135deg, #4f7cc3 0%, #3b5274 35%, #583d5c 65%, #c084fc 85%, #f472b6 100%)",
        paddingBottom: "60px"
      }}
    >
      {/* 🟢 MAIN CONTENT CONTAINER */}
      <div className="container py-5">
        
        {/* Header section with white high contrast text */}
        <div className="text-center mb-5 text-white">
          <h1 className="fw-bold display-6 mb-2">Welcome Back, {user?.name} 👋</h1>
          <p className="opacity-75">Here is your recruitment & application activity tracker</p>
          
          <div className="d-flex justify-content-center gap-3 mt-4">
            <button className="btn btn-primary px-4 fw-bold shadow-sm" style={{ borderRadius: "10px" }} onClick={() => navigate("/myapplications")}>
              My Applications 📄
            </button>
            <button className="btn btn-success px-4 fw-bold shadow-sm" style={{ borderRadius: "10px" }} onClick={() => navigate("/getcandidateinterviews")}>
              My Interviews 📅
            </button>
            <button className="btn btn-danger px-4 fw-bold shadow-sm" style={{ borderRadius: "10px" }} onClick={handleLogout}>
              Logout 🚪
            </button>
          </div>
        </div>

        {/* ==============================================
            💼 JOBSEEKER STATS LAYOUT 
           ============================================== */}
        {role === "jobseeker" && (
          <div className="row text-dark g-3 mb-5">
            <div className="col-md-4">
              <div className="card border-0 shadow-sm text-center p-3" style={{ borderRadius: "16px", background: "rgba(255, 255, 255, 0.85)" }}>
                <h6 className="text-muted fw-bold mb-1">Applications Sent</h6>
                <h3 className="text-primary fw-extrabold mb-0">{applications.length}</h3>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card border-0 shadow-sm text-center p-3" style={{ borderRadius: "16px", background: "rgba(255, 255, 255, 0.85)" }}>
                <h6 className="text-muted fw-bold mb-1">Open Vacancies Available</h6>
                <h3 className="text-success fw-extrabold mb-0">{jobs.length}</h3>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card border-0 shadow-sm text-center p-3" style={{ borderRadius: "16px", background: "rgba(255, 255, 255, 0.85)" }}>
                <h6 className="text-muted fw-bold mb-1">Scheduled Interviews</h6>
                <h3 className="text-warning fw-extrabold mb-0">
                  {applications.filter(a => a.status === "interview_scheduled").length}
                </h3>
              </div>
            </div>
          </div>
        )}

        {/* ==============================================
            🛠️ EMPLOYER CONSOLE SECTION
           ============================================== */}
        {role === "employer" && (
          <>
            <h3 className="fw-bold mb-4 text-white border-start border-4 border-white ps-3">📂 Your Posted Positions</h3>
            {jobs.length === 0 ? (
              <div className="alert border-0 text-center text-white mb-5" style={{ background: "rgba(255, 255, 255, 0.15)", borderRadius: "14px" }}>
                You haven't posted any job openings yet.
              </div>
            ) : (
              <div className="row g-4 mb-5">
                {jobs.map((job) => (
                  <div className="col-md-6 col-lg-4" key={job._id}>
                    <div className="card border-0 shadow-lg h-100" style={{ borderRadius: "20px", background: "rgba(255, 255, 255, 0.22)", border: "1px solid rgba(255, 255, 255, 0.28)", backdropFilter: "blur(18px)" }}>
                      <div className="card-body p-4 d-flex flex-column justify-content-between">
                        <div>
                          {/* Rich Contrast Black Code Text Fields */}
                          <h5 className="fw-bold mb-2" style={{ color: "#0f172a" }}>{job.jobTitle}</h5>
                          <p className="mb-3 fw-semibold" style={{ color: "#1e1b4b", fontSize: "14px" }}>📍 Location: {job.location}</p>
                        </div>
                        <div>
                          <h6 className="fw-extrabold mb-3 pt-2 border-top" style={{ color: "#166534", borderColor: "rgba(15,23,42,0.1) !important" }}>
                            Budget: ₹ {job.salaryRange}
                          </h6>
                          <div className="d-flex gap-2 w-100">
                            <button className="btn btn-warning fw-bold text-dark w-50" style={{ borderRadius: "10px", height: "38px" }} onClick={() => navigate(`/updatejob/${job._id}`)}>
                              ✏️ Edit
                            </button>
                            <button className="btn btn-danger fw-bold text-white w-50" style={{ borderRadius: "10px", height: "50px" }} onClick={() => handleDeleteJob(job._id)}>
                              🗑️ Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* EMPLOYER INCOMING CANDIDATE APPLICATIONS CARD MAPPING */}
            <h3 className="mt-5 mb-4 text-white fw-bold border-start border-4 border-white ps-3">📥 Received Applicants Profile</h3>
            {applications.length === 0 ? (
              <div className="alert border-0 text-center text-white" style={{ background: "rgba(255, 255, 255, 0.15)", borderRadius: "14px" }}>
                No jobseekers have applied for your postings yet.
              </div>
            ) : (
              <div className="row g-4">
                {applications.map((app) => (
                  <div className="col-md-6" key={app._id}>
                    <div className="card border-0 shadow-lg h-100" style={{ borderRadius: "20px", background: "rgba(255, 255, 255, 0.22)", border: "1px solid rgba(255, 255, 255, 0.28)", backdropFilter: "blur(18px)" }}>
                      <div className="card-body p-4 d-flex justify-content-between align-items-start gap-2">
                        {/* Left Info Column */}
                        <div style={{ color: "#1e293b" }}>
                          <h5 className="fw-bold mb-2" style={{ color: "#0f172a" }}>{app.jobId?.jobTitle || "Job Position"}</h5>
                          <p className="mb-1"><strong>Candidate:</strong> {app.userId?.name || "Unknown"}</p>
                          <p className="mb-2"><strong>Email:</strong> {app.userId?.email || "Unknown"}</p>
                          {app.resume && (
                            <a href={app.resume} target="_blank" rel="noreferrer" className="btn btn-sm btn-dark px-3 fw-bold mt-1" style={{ borderRadius: "8px", fontSize: "12px" }}>
                              📄 View Resume
                            </a>
                          )}
                        </div>
                        
                        {/* Right Status Column - Layout Alignment Protected */}
                        <div className="text-end d-flex flex-column align-items-end" style={{ minWidth: "130px" }}>
                          <button
                            className="btn btn-success btn-sm fw-bold w-100 mb-2"
                            style={{ borderRadius: "8px", fontSize: "12px", padding: "6px 10px" }}
                            disabled={app.status === "completed"}
                            onClick={() => handleMarkCompleted(app._id)}
                          >
                            {app.status === "completed" ? "Completed ✅" : "Mark Done"}
                          </button>
                          <span className={`badge px-3 py-2 ${app.status === "completed" ? "bg-success" : "bg-warning text-dark"}`} style={{ borderRadius: "20px", fontSize: "11px" }}>
                            {app.status ? app.status.charAt(0).toUpperCase() + app.status.slice(1) : "Pending"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* ==============================================
            💼 JOBSEEKER JOBS GRID SECTION
           ============================================== */}
        {role === "jobseeker" && (
          <>
            <h3 className="fw-bold mb-4 text-white border-start border-4 border-white ps-3">💼 Open Market Vacancies</h3>
            <div className="row g-4">
              {jobs.map((job) => (
                <div className="col-md-6 col-lg-4" key={job._id}>
                  <div className="card border-0 shadow-lg h-100" style={{ borderRadius: "20px", background: "rgba(255, 255, 255, 0.22)", border: "1px solid rgba(255, 255, 255, 0.28)", backdropFilter: "blur(18px)" }}>
                    <div className="card-body p-4 d-flex flex-column justify-content-between">
                      <div>
                        <h5 className="fw-bold mb-2" style={{ color: "#0f172a" }}>{job.jobTitle}</h5>
                        <p className="mb-3 fw-semibold" style={{ color: "#1e1b4b", fontSize: "14px" }}>📍 {job.location}</p>
                      </div>
                      <div>
                        <h6 className="fw-extrabold mb-3 pt-2 border-top" style={{ color: "#166534", borderColor: "rgba(15,23,42,0.1) !important" }}>
                          💰 ₹ {job.salaryRange}
                        </h6>
                        {appliedJobIds.includes(job._id) ? (
                          <button className="btn btn-success w-100 fw-bold py-2" disabled style={{ borderRadius: "10px" }}>
                            Applied Successfully ✅
                          </button>
                        ) : (
                          <ApplyButton jobId={job._id} onApplied={fetchApplications} />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

      </div>
    </div>
  );
};

export default Dashboard;