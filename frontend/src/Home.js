import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import ApplyButton from "./Pages/ApplyButton";
import ContactUs from "./Pages/Contact";

import api from "./axios";

const HomePage = () => {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [totalApplications, setTotalApplications] = useState(0);
  const [applications, setApplications] = useState([]);

  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));

  const email = user?.email || "";
  const appliedJobIds = applications.map(app => app.jobId?._id);

  // 🔐 Redirect if unauthenticated
  useEffect(() => {
    if (!token) navigate("/login");
  }, [token, navigate]);

  // 📦 Fetch Jobs base listings
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await api.get("/getjobs");
        if (role === "employer") {
          const myJobs = res.data.filter(
            (job) => job.employerId?.email === email
          );
          setJobs(myJobs);
        } else {
          setJobs(res.data);
        }
      } catch (err) {
        console.log(err);
      }
    };
    if (token) fetchJobs();
  }, [role, email, token]);

  // 📌 Fetch Applications via useCallback to prevent memory leakage loops
  const fetchApplications = useCallback(async () => {
    try {
      const res = await api.get("/myapplications", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setApplications(res.data);
    } catch (err) {
      console.log(err);
    }
  }, [token]);

  useEffect(() => {
    if (role === "jobseeker" && token) {
      fetchApplications();
    }
  }, [role, token, fetchApplications]);

  // 📊 Fetch Employer application stats count 
  const fetchApplicationsCount = useCallback(async () => {
    try {
      const res = await api.get("/employerapplicationscount", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTotalApplications(res.data.totalApplications);
    } catch (error) {
      console.log(error);
    }
  }, [token]);

  useEffect(() => {
    if (role === "employer" && token) {
      fetchApplicationsCount();
    }
  }, [role, token, fetchApplicationsCount]);

  // ❌ Delete Job Posting handler
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this job posting?")) return;

    try {
      await api.delete(`/deletejob/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setJobs(jobs.filter((job) => job._id !== id));
      alert("Job Deleted Successfully ✅");
    } catch (err) {
      alert("Delete action failed");
    }
  };

  return (
    <div 
      style={{ 
        minHeight: "100vh", 
        // Gradient matches the professional aesthetic pink highlight theme layout
        background: "linear-gradient(135deg, #4f7cc3 0%, #3b5274 35%, #583d5c 65%, #c084fc 85%, #f472b6 100%)",
        paddingBottom: "20px"
      }}
    >

      {/* 🔥 HERO HEROACTION SECTIONS PANEL */}
      <div className="container py-5 text-white">
        {role === "employer" ? (
          <div className="text-center p-4 rounded-4 shadow-sm" style={{ background: "rgba(255, 255, 255, 0.12)", backdropFilter: "blur(10px)" }}>
            <h1 className="fw-bold display-6">Welcome back, {user?.name} 👋</h1>
            <p style={{ color: "rgba(255, 255, 255, 0.85)" }}>Manage your company vacancies and filter applications on the fly</p>
            <div className="d-flex justify-content-center gap-3 mt-4 flex-wrap">
              <button className="btn btn-success px-4 fw-bold shadow-sm" style={{ borderRadius: "10px", height: "44px" }} onClick={() => navigate("/createjob")}>
                ➕ Post New Job
              </button>
              <button className="btn btn-primary px-4 fw-bold shadow-sm" style={{ borderRadius: "10px", height: "44px" }} onClick={() => navigate("/dashboard")}>
                📊 Dashboard
              </button>
              <button className="btn btn-warning px-4 fw-bold text-dark shadow-sm" style={{ borderRadius: "10px", height: "44px" }} onClick={() => navigate("/employerapplications")}>
                📥 Applications Inbox
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center py-3">
            <h1 className="fw-bold display-4 text-white mb-2" style={{ letterSpacing: "-1px" }}>Find Your Dream Job 🚀</h1>
            <p className="fs-5 mb-4" style={{ color: "rgba(255, 255, 255, 0.85)" }}>Explore thousands of curated corporate career paths instantly</p>
            <button className="btn btn-light btn-lg px-5 fw-bold shadow" style={{ borderRadius: "30px", color: "#2563eb" }} onClick={() => navigate("/getalljobs")}>
              Explore Open Positions
            </button>
          </div>
        )}
      </div>

      {/* 🔥 STATS SUMMARY CARDS BLOCK (EMPLOYER ONLY) */}
      {role === "employer" && (
        <div className="container mb-5">
          <div className="row g-3">
            <div className="col-md-4">
              <div className="card border-0 shadow-sm text-center p-3 text-dark" style={{ borderRadius: "16px", background: "rgba(255, 255, 255, 0.85)", backdropFilter: "blur(8px)" }}>
                <h6 className="text-muted fw-bold mb-1">Total Active Postings</h6>
                <h3 className="text-primary fw-extrabold mb-0">{jobs.length}</h3>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card border-0 shadow-sm text-center p-3 text-dark" style={{ borderRadius: "16px", background: "rgba(255, 255, 255, 0.85)", backdropFilter: "blur(8px)" }}>
                <h6 className="text-muted fw-bold mb-1">Total Received Applications</h6>
                <h3 className="text-success fw-extrabold mb-0">{totalApplications}</h3>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card border-0 shadow-sm text-center p-3 text-dark" style={{ borderRadius: "16px", background: "rgba(255, 255, 255, 0.85)", backdropFilter: "blur(8px)" }}>
                <h6 className="text-muted fw-bold mb-1">Gateway Recruiter Status</h6>
                <h3 className="text-warning fw-extrabold mb-0">Active</h3>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 📦 CORE JOB CARDS SECTION GRID */}
      <div className="container pb-5">
        <h3 className="mb-4 fw-bold text-white border-start border-4 border-white ps-3">
          {role === "employer" ? "📂 Your Active Openings" : "💼 Featured Opportunities"}
        </h3>

        {jobs.length === 0 ? (
          <div className="alert border-0 text-center text-white" style={{ background: "rgba(255, 255, 255, 0.15)", borderRadius: "14px" }}>
            No current job openings available right now 😔
          </div>
        ) : (
          <div className="row g-4">
            {jobs.map((job) => (
              <div className="col-md-6 col-lg-4" key={job._id}>
                <div 
                  className="card border-0 shadow-lg h-100" 
                  style={{ 
                    borderRadius: "20px", 
                    background: "rgba(255, 255, 255, 0.22)", 
                    border: "1px solid rgba(255, 255, 255, 0.28)",
                    backdropFilter: "blur(18px)",
                    WebkitBackdropFilter: "blur(18px)"
                  }}
                >
                  {/* Card Content with pitch black readable high contrast typography */}
                  <div className="card-body p-4 d-flex flex-column justify-content-between">
                    <div>
                      <h5 className="fw-bold mb-2" style={{ color: "#0f172a", fontSize: "19px" }}>{job.jobTitle}</h5>
                      <p className="fw-bold mb-3" style={{ color: "#1e1b4b", fontSize: "13px" }}>📍 {job.location}</p>
                      
                      <div className="mb-3" style={{ fontSize: "13.5px", color: "#1e293b" }}>
                        <p className="mb-1"><strong>Required:</strong> {job.qualification}</p>
                        <p className="mb-0 text-truncate"><strong>Duties:</strong> {job.responsibilities}</p>
                      </div>
                    </div>

                    <div>
                      <h6 className="fw-extrabold mb-3 pt-2 border-top" style={{ color: "#166534", fontSize: "16px", borderColor: "rgba(15,23,42,0.1) !important" }}>
                        💰 ₹ {job.salaryRange}
                      </h6>

                      {/* JOBSEEKER ACTION CONSOLE */}
                      {role === "jobseeker" && (
                        appliedJobIds.includes(job._id) ? (
                          <button className="btn btn-success w-100 fw-bold py-2" disabled style={{ borderRadius: "10px" }}>
                            Applied Successfully ✅
                          </button>
                        ) : (
                          <ApplyButton jobId={job._id} onApplied={fetchApplications} />
                        )
                      )}

                      {/* 🛠️ FIXED EMPLOYER SYSTEM PANEL - OUT OF BOX FIX */}
                      {role === "employer" && job.employerId?.email === email && (
                        <div className="d-flex flex-column gap-2 w-100">
                          {/* Row 1: Horizontal split structure panels */}
                          <div className="d-flex gap-2 w-100">
                            <button
                              className="btn btn-warning fw-bold text-dark w-50"
                              onClick={() => navigate(`/updatejob/${job._id}`)}
                              style={{ borderRadius: "10px", fontSize: "13.5px", height: "38px", border: "none" }}
                            >
                              ✏️ Edit
                            </button>
                            <button
                              className="btn btn-danger fw-bold text-white w-50"
                              onClick={() => handleDelete(job._id)}
                              style={{ borderRadius: "10px", fontSize: "13.5px", height: "50px", border: "none" }}
                            >
                              🗑️ Delete
                            </button>
                          </div>
                          {/* Row 2: Applications panel stacked full-width below to avoid layout crash */}
                          <button
                            className="btn fw-bold w-100 text-white"
                            onClick={() => navigate(`/employerapplications/${job._id}`)}
                            style={{ 
                              borderRadius: "10px", 
                              fontSize: "13.5px", 
                              height: "38px", 
                              backgroundColor: "#0f172a", 
                              border: "none" 
                            }}
                          >
                            👥 View Applicants
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 📘 ABOUT PLATFORM COMPONENT SEPARATOR */}
      <div className="text-center py-5 mt-4" style={{ background: "#0b1220", color: "white" }}>
        <h2 className="fw-bold mb-3" style={{ fontSize: "32px", letterSpacing: "-0.5px" }}>About Smart Hire 🚀</h2>
        <p className="px-3" style={{ maxWidth: "750px", margin: "auto", fontSize: "16px", color: "#9ca3af", lineHeight: "1.7" }}>
          Smart Hire is a modern career platform designed to connect talented job seekers with the right opportunities. 
          Our platform helps candidates discover jobs, build strong profiles, and apply easily, while enabling companies 
          to find skilled professionals efficiently through a smart and user-friendly system.    
        </p>
        <button className="btn mt-4 px-4 py-2 fw-bold" style={{ borderRadius: "30px", background: "linear-gradient(90deg,#06b6d4,#3b82f6)", border: "none", color: "white" }} onClick={() => navigate("/about")}>
          Read More →
        </button>
      </div>

      <ContactUs />
    </div>
  );
};

export default HomePage;