import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import ApplyButton from "./Pages/ApplyButton";
import "bootstrap/dist/css/bootstrap.min.css";
import api from "./axios";

const GetAllJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");
  const [appliedJobIds, setAppliedJobIds] = useState([]);

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user")) || {};
  const role = user.role;
  const email = user.email;
  const token = localStorage.getItem("token");

  // 🔍 FETCH JOBS WITH QUERY PARAMS
  const fetchJobs = useCallback(async () => {
    try {
      let url = "/getjobs";
      const params = [];
      
      if (keyword.trim()) params.push(`keyword=${encodeURIComponent(keyword.trim())}`);
      if (location.trim()) params.push(`location=${encodeURIComponent(location.trim())}`);
      
      if (params.length > 0) {
        url += `?${params.join("&")}`;
      }
      
      const res = await api.get(url);
      setJobs(res.data);
    } catch (error) {
      console.error("Error fetching jobs ecosystem:", error);
    }
  }, [keyword, location]);

  // 📌 FETCH APPLIED JOBS
  const fetchAppliedJobs = useCallback(async () => {
    if (!token) return;
    try {
      const res = await api.get("/myapplications", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const ids = res.data.map((app) => app.jobId?._id).filter(Boolean);
      setAppliedJobIds(ids);
    } catch (error) {
      console.error("Error getting applications status:", error);
    }
  }, [token]);

  // Sync states on Mount and Parameter Changes
  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  useEffect(() => {
    fetchAppliedJobs();
  }, [fetchAppliedJobs]);

  // ❌ DELETE JOB
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this job posting permanently?");
    if (!confirmDelete) return;

    try {
      await api.delete(`/deletejob/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setJobs(jobs.filter((job) => job._id !== id));
      alert("Job Deleted Successfully ✅");
    } catch (error) {
      alert("Delete action execution failed.");
    }
  };

  return (
    <div 
      style={{ 
        minHeight: "100vh", 
        background: "linear-gradient(135deg, #4f7cc3 0%, #3b5274 35%, #583d5c 65%, #c084fc 85%, #f472b6 100%)",
        paddingBottom: "60px"
      }}
    >
      <div className="container py-5">
        
        {/* 🔥 Header */}
        <h2 className="text-center mb-4 fw-extrabold text-white" style={{ letterSpacing: "-1px" }}>
          🚀 Discover Available Opportunities
        </h2>

        {/* 🔍 SEARCH FILTERS CONTAINER */}
        <div 
          className="row p-3 mb-5 mx-1 shadow-lg align-items-center"
          style={{
            borderRadius: "20px",
            background: "rgba(255, 255, 255, 0.18)",
            border: "1px solid rgba(255, 255, 255, 0.25)",
            backdropFilter: "blur(15px)",
            WebkitBackdropFilter: "blur(15px)"
          }}
        >
          <div className="col-md-5 mb-2 mb-md-0">
            <div className="position-relative">
              <input
                type="text"
                className="form-control border-0 px-3 shadow-sm"
                value={keyword}
                placeholder="Search by title, role or tech stack..."
                onChange={(e) => setKeyword(e.target.value)}
                style={{ height: "48px", borderRadius: "12px", fontSize: "14.5px" }}
              />
            </div>
          </div>

          <div className="col-md-4 mb-2 mb-md-0">
            <input
              type="text"
              className="form-control border-0 px-3 shadow-sm"
              value={location}
              placeholder="Filter by city/location..."
              onChange={(e) => setLocation(e.target.value)}
              style={{ height: "48px", borderRadius: "12px", fontSize: "14.5px" }}
            />
          </div>

          <div className="col-md-3">
            <button 
              className="btn w-100 fw-bold text-white shadow" 
              onClick={fetchJobs}
              style={{ 
                height: "55px", 
                borderRadius: "12px", 
                backgroundColor: "#2563eb",
                border: "none",
                letterSpacing: "0.3px"
              }}
            >
              🔍 Search Vacancies
            </button>
          </div>
        </div>

        {/* 📦 JOBS CARDS MAPPING MATRIX */}
        <div className="row g-4">
          {jobs.length === 0 ? (
            <div className="col-12 text-center text-white opacity-75 py-5">
              <h3>No matching jobs found active at this time.</h3>
              <p>Try resetting or modifying your search keywords.</p>
            </div>
          ) : (
            jobs.map((job) => (
              <div className="col-md-6 col-lg-4" key={job._id}>
                <div 
                  className="card shadow-lg border-0 h-100 transition-up"
                  style={{
                    borderRadius: "22px",
                    background: "rgba(255, 255, 255, 0.25)", 
                    border: "1px solid rgba(255, 255, 255, 0.3)",
                    backdropFilter: "blur(20px)",
                    WebkitBackdropFilter: "blur(20px)",
                  }}
                >
                  <div className="card-body p-4 d-flex flex-column justify-content-between">
                    
                    {/* Top Block: Meta details */}
                    <div className="mb-3">
                      <h5 className="card-title fw-extrabold mb-3" style={{ fontSize: "20px", color: "#0f172a", letterSpacing: "-0.3px" }}>
                        {job.jobTitle}
                      </h5>

                      <div style={{ fontSize: "14.5px", color: "#1e293b", lineHeight: "1.6" }}>
                        <p className="mb-2">
                          <strong style={{ color: "#1e1b4b" }}>Description:</strong> {job.description}
                        </p>
                        <p className="mb-2">
                          <strong style={{ color: "#1e1b4b" }}>Qualification:</strong> {job.qualification}
                        </p>
                        <p className="mb-2">
                          <strong style={{ color: "#1e1b4b" }}>Responsibilities:</strong> {job.responsibilities}
                        </p>
                        <p className="mb-0 mt-3 pt-2 border-top" style={{ borderColor: "rgba(255,255,255,0.15)" }}>
                          <strong>Location:</strong> 📍 <span className="badge bg-dark bg-opacity-25 text-dark fw-bold">{job.location}</span>
                        </p>
                      </div>
                    </div>

                    {/* Mid Block: Money Matrix & Employer Tags */}
                    <div>
                      <div className="d-flex justify-content-between align-items-center py-2.5 mb-3 border-top border-bottom" style={{ borderColor: "rgba(15, 23, 42, 0.12)" }}>
                        <span className="fw-extrabold" style={{ color: "#14532d", fontSize: "17px" }}>
                          💰 ₹ {job.salaryRange}
                        </span>
                        <span className="small fw-semibold text-muted bg-white bg-opacity-50 px-2 py-0.5 rounded-pill" style={{ fontSize: "11px" }}>
                          By: {job.employerId?.email ? job.employerId.email.split('@')[0] : "Corporate Enterprise"}
                        </span>
                      </div>

                      {/* Bottom Action Controllers */}
                      {role?.toLowerCase() === "jobseeker" && (
                        appliedJobIds.includes(job._id) ? (
                          <button className="btn btn-success w-100 fw-bold py-2.5" disabled style={{ borderRadius: "12px" }}>
                            Applied Successfully ✅
                          </button>
                        ) : (
                          <div className="w-100">
                            <ApplyButton jobId={job._id} />
                          </div>
                        )
                      )}

                      {/* 🛠️ BALANCED EMPLOYER CONTROLS */}
                      {role?.toLowerCase() === "employer" && job.employerId?.email === email && (
                        <div className="d-flex flex-column gap-2 w-100">
                          
                          {/* Row 1: Unified Sizing buttons split */}
                          <div className="d-flex gap-2 w-100">
                            <button
                              className="btn btn-warning fw-bold text-dark w-50"
                              onClick={() => navigate(`/updatejob/${job._id}`)}
                              style={{ borderRadius: "12px", fontSize: "13.5px", height: "42px", border: "none" }}
                            >
                              ✏️ Edit Post
                            </button>

                            <button
                              className="btn btn-danger fw-bold text-white w-50"
                              onClick={() => handleDelete(job._id)}
                              style={{ borderRadius: "12px", fontSize: "13.5px", height: "42px", border: "none" }}
                            >
                              🗑️ Remove
                            </button>
                          </div>

                          {/* Row 2: Applications Sub-route monitor */}
                          <button
                            className="btn fw-bold w-100 text-white"
                            onClick={() => navigate(`/employerapplications/${job._id}`)}
                            style={{ 
                              borderRadius: "12px", 
                              fontSize: "14px", 
                              height: "42px",
                              backgroundColor: "#0f172a", 
                              border: "none"
                            }}
                          >
                            👥 View Registered Applicants
                          </button>

                        </div>
                      )}
                    </div>

                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default GetAllJobs;