import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import api from "./axios";

const CreateJob = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [job, setJob] = useState({
    jobTitle: "",
    description: "",
    qualification: "",
    responsibilities: "",
    location: "",
    salaryRange: ""
  });

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const handleChange = (e) => {
    setJob({ ...job, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    if (id) {
      api.get("/getjobs")
        .then(res => {
          const foundJob = res.data.find(j => j._id === id);
          if (foundJob) setJob(foundJob);
        });
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (id) {
        await api.put(`/updatejob/${id}`, job, {
          headers: { Authorization: `Bearer ${token}` }
        });
        alert("Job Updated Successfully 🎉");
        navigate("/my-jobs");
      } else {
        await api.post("/createjob", job, {
          headers: { Authorization: `Bearer ${token}` }
        });
        alert("Job Posted Successfully 🚀");
        navigate("/home");
      }
    } catch (err) {
      console.log(err.response?.data || err.message);
      alert("Error saving job entry ❌");
    }
  };

  if (role !== "employer") {
    return (
      <div 
        className="d-flex flex-column justify-content-center align-items-center" 
        style={{ height: "100vh", backgroundColor: "#f8fafc", color: "#ef4444" }}
      >
        <div className="p-4 shadow-sm bg-white rounded-4 text-center">
          <h3 className="fw-bold">❌ Access Denied</h3>
          <p className="text-muted mb-0">Only authenticated employers can access this dash.</p>
        </div>
      </div>
    );
  }

  return (
    <div 
      style={{ 
        minHeight: "100vh", 
        // 👇 Corporate Navy-Charcoal mix with a subtle aesthetic touch of Pink/Violet highlight
        background: "linear-gradient(135deg, #4f7cc3 0%, #3b5274 45%, #2a2538 75%, #1e1b24 100%)", 
        paddingBottom: "40px"
      }}
    >

      {/* mt-3 keeps the container tightly aligned below the navbar */}
      <div className="container d-flex justify-content-center align-items-center mt-3 px-3">
        <form 
          onSubmit={handleSubmit}
          className="shadow-lg text-white"
          style={{
            width: "100%",
            maxWidth: "500px", // Strict narrow width to keep it neat
            borderRadius: "20px",
            background: "rgba(255, 255, 255, 0.14)", // Glassmorphism glow
            border: "1px solid rgba(255, 255, 255, 0.2)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            padding: "25px 30px",
          }}
        >
          {/* Form Header */}
          <div className="text-center mb-3">
            <h3 className="fw-bold text-white mb-1" style={{ fontSize: "26px", letterSpacing: "-0.5px" }}>
              {id ? "📝 Edit Job Posting" : "💼 Post a New Job"}
            </h3>
            <p className="mb-0" style={{ color: "rgba(255, 255, 255, 0.75)", fontSize: "14px" }}>
              Fill in the requirements below to attract top talents
            </p>
          </div>

          {/* Job Title Field */}
          <div className="mb-2">
            <label className="form-label small fw-bold mb-1" style={{ color: "rgba(255, 255, 255, 0.7)", fontSize: "13px" }}>Job Title</label>
            <input
              name="jobTitle"
              value={job.jobTitle}
              placeholder="e.g. Senior React Developer"
              onChange={handleChange}
              className="form-control"
              required
              style={{
                height: "44px",
                borderRadius: "10px",
                border: "1px solid rgba(255, 255, 255, 0.3)",
                backgroundColor: "#ffffff",
                fontSize: "14.5px"
              }}
            />
          </div>

          {/* Description Field */}
          <div className="mb-2">
            <label className="form-label small fw-bold mb-1" style={{ color: "rgba(255, 255, 255, 0.7)", fontSize: "13px" }}>Job Description</label>
            <textarea
              name="description"
              value={job.description}
              placeholder="Describe the job role and expectations..."
              onChange={handleChange}
              className="form-control"
              rows="2"
              required
              style={{
                borderRadius: "10px",
                border: "1px solid rgba(255, 255, 255, 0.3)",
                backgroundColor: "#ffffff",
                fontSize: "14.5px",
                paddingTop: "8px"
              }}
            />
          </div>

          {/* Qualification Field */}
          <div className="mb-2">
            <label className="form-label small fw-bold mb-1" style={{ color: "rgba(255, 255, 255, 0.7)", fontSize: "13px" }}>Required Qualification</label>
            <input
              name="qualification"
              value={job.qualification}
              placeholder="e.g. B.Tech, MCA or equivalent"
              onChange={handleChange}
              className="form-control"
              required
              style={{
                height: "44px",
                borderRadius: "10px",
                border: "1px solid rgba(255, 255, 255, 0.3)",
                backgroundColor: "#ffffff",
                fontSize: "14.5px"
              }}
            />
          </div>

          {/* Responsibilities Field */}
          <div className="mb-2">
            <label className="form-label small fw-bold mb-1" style={{ color: "rgba(255, 255, 255, 0.7)", fontSize: "13px" }}>Key Responsibilities</label>
            <textarea
              name="responsibilities"
              value={job.responsibilities}
              placeholder="Mention day-to-day duties..."
              onChange={handleChange}
              className="form-control"
              rows="2"
              required
              style={{
                borderRadius: "10px",
                border: "1px solid rgba(255, 255, 255, 0.3)",
                backgroundColor: "#ffffff",
                fontSize: "14.5px",
                paddingTop: "8px"
              }}
            />
          </div>

          {/* Job Location Field */}
          <div className="mb-2">
            <label className="form-label small fw-bold mb-1" style={{ color: "rgba(255, 255, 255, 0.7)", fontSize: "13px" }}>Job Location</label>
            <input
              name="location"
              value={job.location}
              placeholder="e.g. Remote / New Delhi"
              onChange={handleChange}
              className="form-control"
              required
              style={{
                height: "44px",
                borderRadius: "10px",
                border: "1px solid rgba(255, 255, 255, 0.3)",
                backgroundColor: "#ffffff",
                fontSize: "14.5px"
              }}
            />
          </div>

          {/* Salary Range Field */}
          <div className="mb-4">
            <label className="form-label small fw-bold mb-1" style={{ color: "rgba(255, 255, 255, 0.7)", fontSize: "13px" }}>Salary Range</label>
            <input
              name="salaryRange"
              value={job.salaryRange}
              placeholder="e.g. ₹8 LPA - ₹12 LPA"
              onChange={handleChange}
              className="form-control"
              required
              style={{
                height: "44px",
                borderRadius: "10px",
                border: "1px solid rgba(255, 255, 255, 0.3)",
                backgroundColor: "#ffffff",
                fontSize: "14.5px"
              }}
            />
          </div>

          {/* Action Button */}
          <button 
            type="submit"
            className="btn w-100 fw-bold text-white d-flex align-items-center justify-content-center"
            style={{
              height: "48px",
              borderRadius: "12px",
              backgroundColor: "#22c55e",
              border: "none",
              fontSize: "15.5px",
              transition: "all 0.2s ease-in-out",
              boxShadow: "0 6px 16px rgba(34, 197, 94, 0.3)",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = "#16a34a";
              e.currentTarget.style.transform = "translateY(-1.5px)";
              e.currentTarget.style.boxShadow = "0 10px 20px rgba(34, 197, 94, 0.4)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = "#22c55e";
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 6px 16px rgba(34, 197, 94, 0.3)";
            }}
          >
            {id ? "💾 Save Changes" : "🚀 Deploy Job Posting"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateJob;