import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import api from "./axios";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [contactNo, setContactNo] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (token) {
      navigate("/");
    }
  }, [navigate, token]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if (!passwordRegex.test(password)) {
      alert("Password must contain 8 characters, 1 uppercase, 1 number and 1 special symbol");
      return;
    }

    if (!/^\d{10}$/.test(contactNo)) {
      alert("Contact number must be 10 digits");
      return;
    }

    setLoading(true);

    try {
      await api.post("/register", {
        name,
        email,
        password,
        role: "jobseeker",
        contactNo,
      });

      alert("Signup successful ✅");
      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message || "Signup failed ❌");
    }

    setLoading(false);
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center px-3"
      style={{
        minHeight: "100vh",
        // Perfectly matched vibrant dual-tone rich premium gradient mesh loop look
        background: "linear-gradient(135deg, #4f7cc3 0%, #3b5274 35%, #583d5c 65%, #c084fc 85%, #f472b6 100%)",
        padding: "40px 0",
      }}
    >
      <form
        onSubmit={handleSubmit}
        className="shadow-lg border-0"
        style={{
          width: "100%",
          maxWidth: "440px",
          borderRadius: "24px",
          // Perfect Transparent Glassmorphism effect overlay
          background: "rgba(255, 255, 255, 0.16)",
          border: "1px solid rgba(255, 255, 255, 0.25)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          padding: "40px 35px",
        }}
      >
        <div className="text-center mb-4">
          {/* Animated Wave Icon Badge overlay */}
          <div
            style={{
              width: "68px",
              height: "68px",
              borderRadius: "20px",
              background: "rgba(255, 255, 255, 0.2)",
              backdropFilter: "blur(5px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 15px",
              fontSize: "28px",
              border: "1px solid rgba(255, 255, 255, 0.3)",
              boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.15)",
            }}
          >
            👋
          </div>

          {/* Fully Readable High-Contrast Crisp White Typography */}
          <h2
            className="fw-extrabold text-white mb-1"
            style={{
              fontSize: "32px",
              letterSpacing: "-0.5px"
            }}
          >
            Create Account
          </h2>

          <p style={{ color: "rgba(255, 255, 255, 0.85)", fontSize: "15px" }}>
            Get started with your profile today
          </p>
        </div>

        {/* Name Input */}
        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{
              height: "52px",
              borderRadius: "12px",
              border: "1px solid rgba(255, 255, 255, 0.25)",
              backgroundColor: "rgba(255, 255, 255, 0.95)",
              color: "#0f172a",
              paddingLeft: "15px",
              fontSize: "15px",
              fontWeight: "500"
            }}
          />
        </div>

        {/* Email Input */}
        <div className="mb-3">
          <input
            type="email"
            className="form-control"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              height: "52px",
              borderRadius: "12px",
              border: "1px solid rgba(255, 255, 255, 0.25)",
              backgroundColor: "rgba(255, 255, 255, 0.95)",
              color: "#0f172a",
              paddingLeft: "15px",
              fontSize: "15px",
              fontWeight: "500"
            }}
          />
        </div>

        {/* Password Input Group */}
        <div className="mb-3">
          <div className="input-group">
            <input
              type={showPassword ? "text" : "password"}
              className="form-control"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                height: "52px",
                borderRadius: "12px 0 0 12px",
                border: "1px solid rgba(255, 255, 255, 0.25)",
                borderRight: "none",
                backgroundColor: "rgba(255, 255, 255, 0.95)",
                color: "#0f172a",
                paddingLeft: "15px",
                fontSize: "15px",
                fontWeight: "500"
              }}
            />
            <button
              type="button"
              className="btn"
              onClick={() => setShowPassword(!showPassword)}
              style={{
                background: "rgba(255, 255, 255, 0.95)",
                color: "#475569",
                borderRadius: "0 12px 12px 0",
                border: "1px solid rgba(255, 255, 255, 0.25)",
                borderLeft: "none",
                padding: "0 18px",
                fontWeight: "600",
                fontSize: "14px"
              }}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
          <small className="d-block mt-2 lh-sm fw-medium" style={{ color: "rgba(255, 255, 255, 0.9)", fontSize: "11px" }}>
            Must have 8 characters, 1 uppercase, 1 number & 1 special symbol
          </small>
        </div>

        {/* Contact Input */}
        <div className="mb-4">
          <input
            type="text"
            className="form-control"
            placeholder="Enter contact number"
            maxLength="10"
            value={contactNo}
            onChange={(e) => setContactNo(e.target.value.replace(/[^0-9]/g, ""))}
            required
            style={{
              height: "52px",
              borderRadius: "12px",
              border: "1px solid rgba(255, 255, 255, 0.25)",
              backgroundColor: "rgba(255, 255, 255, 0.95)",
              color: "#0f172a",
              paddingLeft: "15px",
              fontSize: "15px",
              fontWeight: "500"
            }}
          />
        </div>

        {/* Beautiful Premium Emerald Green Accent Call To Action Button */}
        <button
          className="btn w-100 fw-bold text-white text-center d-flex align-items-center justify-content-center border-0"
          disabled={loading}
          style={{
            height: "52px",
            borderRadius: "12px",
            backgroundColor: "#22c55e", 
            fontSize: "16px",
            transition: "all 0.2s ease-in-out",
            boxShadow: "0 8px 20px rgba(34, 197, 94, 0.35)",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.backgroundColor = "#16a34a";
            e.currentTarget.style.transform = "translateY(-1px)";
            e.currentTarget.style.boxShadow = "0 12px 24px rgba(34, 197, 94, 0.5)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.backgroundColor = "#22c55e";
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 8px 20px rgba(34, 197, 94, 0.35)";
          }}
        >
          {loading ? "Creating Profile..." : "Sign Up"}
        </button>

        {/* Account Redirect Line */}
        <p className="text-center mt-4 mb-0" style={{ color: "rgba(255, 255, 255, 0.9)", fontSize: "14px" }}>
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="fw-bold ms-1"
            style={{
              cursor: "pointer",
              color: "#ffffff",
              textDecoration: "underline",
              transition: "opacity 0.2s"
            }}
            onMouseOver={(e) => e.currentTarget.style.opacity = "0.85"}
            onMouseOut={(e) => e.currentTarget.style.opacity = "1"}
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
};

export default Signup;