import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const LandingPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/home");
    }
  }, [navigate]);

  return (
    <div
      className="container-fluid vh-100 d-flex justify-content-center align-items-center"
      style={{
        backgroundColor: "#0b0f19",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* --- BACKGROUND GLOWS --- */}
      <div 
        style={{
          position: "absolute", width: "500px", height: "500px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, rgba(0,0,0,0) 70%)",
          top: "-10%", left: "-5%", pointerEvents: "none"
        }} 
      />
      <div 
        style={{
          position: "absolute", width: "550px", height: "550px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(6, 182, 212, 0.12) 0%, rgba(0,0,0,0) 70%)",
          bottom: "-15%", right: "-5%", pointerEvents: "none"
        }} 
      />

      {/* --- CARD CONTAINER --- */}
      <div
        className="card p-5 text-center"
        style={{
          width: "420px",
          borderRadius: "28px",
          backgroundColor: "#111827", 
          border: "1px solid rgba(255, 255, 255, 0.08)",
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
          zIndex: 1
        }}
      >
        {/* Icon Badge */}
        <div 
          className="mx-auto mb-4 d-flex align-items-center justify-content-center"
          style={{
            width: "68px", height: "68px", borderRadius: "22px",
            background: "linear-gradient(135deg, rgba(99, 102, 241, 0.15), rgba(6, 182, 212, 0.15))",
            border: "1px solid rgba(99, 102, 241, 0.3)",
          }}
        >
          <span style={{ fontSize: "30px" }}>👋</span>
        </div>

        <h2 
          className="fw-extrabold mb-2" 
          style={{ color: "#ffffff", letterSpacing: "-0.5px", fontSize: "30px" }}
        >
          Welcome
        </h2>

        <p className="mb-4" style={{ color: "#94a3b8", fontSize: "15px" }}>
          Select your role to explore the platform
        </p>

        {/* --- BUTTONS SECTION --- */}
        <div className="d-grid gap-3 mt-2">
          {/* Job Seeker Button */}
          <Link
            to="/signup"
            className="btn py-3 fw-bold text-white d-flex align-items-center justify-content-center gap-2"
            style={{
              background: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)",
              borderRadius: "14px",
              border: "none",
              fontSize: "16px",
              transition: "all 0.2s ease-in-out",
              boxShadow: "0 4px 15px rgba(99, 102, 241, 0.3)",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 8px 25px rgba(99, 102, 241, 0.5)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 15px rgba(99, 102, 241, 0.3)";
            }}
          >
            Job Seeker <span>→</span>
          </Link>

          {/* Employer Button - Text color set to black */}
          <Link
            to="/employer-signup"
            className="btn py-3 fw-bold text-center"
            style={{
              background: "rgba(255, 255, 255, 0.08)",
              color: "#000000", 
              borderRadius: "14px",
              border: "1px solid rgba(255, 255, 255, 0.18)",
              fontSize: "16px",
              transition: "all 0.2s ease-in-out",
              backdropFilter: "blur(8px)",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = "rgba(255, 255, 255, 0.15)";
              e.currentTarget.style.borderColor = "#6366f1";
              e.currentTarget.style.boxShadow = "0 8px 20px rgba(99,102,241,0.35)";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = "rgba(255, 255, 255, 0.08)";
              e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.18)";
              e.currentTarget.style.boxShadow = "none";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Employer
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;