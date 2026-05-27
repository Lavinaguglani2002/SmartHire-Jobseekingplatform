import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import api from "./axios";

const EmployerSignup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [contactNo, setContactNo] = useState("");
  const [companyName, setCompanyName] = useState("");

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

    if (loading) return;

    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

    if (!passwordRegex.test(password)) {
      alert("Password must contain 8 characters, 1 uppercase, 1 number and 1 special character");
      return;
    }

    if (!/^\d{10}$/.test(contactNo)) {
      alert("Contact number must be exactly 10 digits");
      return;
    }

    setLoading(true);

    try {
      await api.post("/register", {
        name,
        email,
        password,
        role: "employer",
        contactNo,
        companyName,
      });

      alert("Employer Signup successful ✅");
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
        // Synched layout multi-tone mesh gradient background matrix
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
          // Frosted glass architecture setup
          background: "rgba(255, 255, 255, 0.16)",
          border: "1px solid rgba(255, 255, 255, 0.25)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          padding: "40px 35px",
        }}
      >
        <div className="text-center mb-4">
          {/* Frosted Glass Icon Badge Node */}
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
            🏢
          </div>

          {/* Crisp, clean headline tracking */}
          <h2
            className="fw-extrabold text-white mb-1"
            style={{
              fontSize: "32px",
              letterSpacing: "-0.5px"
            }}
          >
            Employer Signup
          </h2>

          <p style={{ color: "rgba(255, 255, 255, 0.9)", fontSize: "15px" }}>
            Create your company account to hire talent
          </p>
        </div>

        {/* Full Name Input */}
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

        {/* Password Input with wrapper toggle */}
        <div className="mb-3">
          <div className="position-relative">
            <input
              type={showPassword ? "text" : "password"}
              className="form-control"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                height: "52px",
                borderRadius: "12px",
                border: "1px solid rgba(255, 255, 255, 0.25)",
                backgroundColor: "rgba(255, 255, 255, 0.95)",
                color: "#0f172a",
                paddingLeft: "15px",
                paddingRight: "45px",
                fontSize: "15px",
                fontWeight: "500"
              }}
            />
            <span
              style={{
                position: "absolute",
                right: "15px",
                top: "14px",
                cursor: "pointer",
                fontSize: "16px",
                userSelect: "none",
                zIndex: 5,
                color: "#475569"
              }}
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>
          <small className="d-block mt-2 lh-sm fw-medium" style={{ color: "rgba(255, 255, 255, 0.9)", fontSize: "11px" }}>
            Must have 8 characters, 1 uppercase, 1 number & 1 special character
          </small>
        </div>

        {/* Contact Input */}
        <div className="mb-3">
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

        {/* Company Name Input */}
        <div className="mb-4">
          <input
            type="text"
            className="form-control"
            placeholder="Enter company name"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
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

        {/* Emerald Green Action Component Button */}
        <button
          type="submit"
          className="btn w-100 fw-bold text-white d-flex align-items-center justify-content-center border-0"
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
          {loading ? "Registering Company..." : "Sign Up as Employer"}
        </button>

        {/* Login Redirect Option */}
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

export default EmployerSignup;