import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import api from "./axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("jobseeker");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // ✅ If already logged in → go to dashboard
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) navigate("/home");
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) return alert("Enter email & password ❌");

    try {
      const res = await api.post("/login", {
        email,
        password,
        role
      });

      console.log("LOGIN RESPONSE:", res.data);

      // ✅ Login successful → save token & user details safely
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      localStorage.setItem("role", res.data.user.role);
      localStorage.setItem("email", res.data.user.email);
      localStorage.setItem("contactNo", res.data.user.contactNo);
      localStorage.setItem("companyName", res.data.user.companyName || "");

      // ✅ Redirect based on role
      if (res.data.user.role === "employer") {
        navigate("/employer-profile");
      } else {
        navigate("/jobseeker-profile");
      }

    } catch (err) {
      console.log("ERROR:", err.response);

      if (err.response?.status === 403) {
        alert("Please verify your email first ❌");
        navigate("/verifyotp", { state: { email } });
      } else {
        alert(err.response?.data?.message || "Login failed ❌");
      }
    }
  };

  return (
    <div 
      className="d-flex justify-content-center align-items-center px-3"
      style={{ 
        minHeight: "100vh", 
        // Synced layout multi-tone mesh gradient background matrix
        background: "linear-gradient(135deg, #4f7cc3 0%, #3b5274 35%, #583d5c 65%, #c084fc 85%, #f472b6 100%)",
        padding: "40px 0"
      }}
    >
      <form 
        onSubmit={handleLogin} 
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
          padding: "40px 35px"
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
            🔐
          </div>

          {/* Crisp, clean headline tracking */}
          <h2 
            className="fw-extrabold text-white mb-1"
            style={{ 
              fontSize: "32px", 
              letterSpacing: "-0.5px" 
            }}
          >
            Welcome Back
          </h2>
          <p style={{ color: "rgba(255, 255, 255, 0.9)", fontSize: "15px" }}>
            Login to access your dashboard
          </p>
        </div>

        {/* Role Selector */}
        <div className="mb-3">
          <select 
            className="form-select" 
            onChange={(e) => setRole(e.target.value)} 
            value={role}
            style={{
              height: "52px",
              borderRadius: "12px",
              border: "1px solid rgba(255, 255, 255, 0.25)",
              backgroundColor: "rgba(255, 255, 255, 0.95)",
              color: "#0f172a",
              paddingLeft: "15px",
              fontSize: "15px",
              fontWeight: "600",
              cursor: "pointer"
            }}
          >
            <option value="jobseeker">💼 Job Seeker</option>
            <option value="employer">🏢 Employer / Corporate</option>
          </select>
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

        {/* Password Input */}
        <div className="mb-4">
          <input
            type="password"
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
              fontSize: "15px",
              fontWeight: "500"
            }}
          />
        </div>

        {/* Emerald Green Action Button */}
        <button 
          type="submit" 
          className="btn w-100 fw-bold text-white d-flex align-items-center justify-content-center border-0"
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
          Login
        </button>

        {/* Redirect Option with Dynamic Destination Match */}
        <p className="text-center mt-4 mb-0" style={{ color: "rgba(255, 255, 255, 0.9)", fontSize: "14px" }}>
          Don't have an account?{" "}
          <span
            onClick={() => navigate(role === "employer" ? "/employer-signup" : "/signup")}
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
            Sign up
          </span>
        </p>
        <button 
  type="button"
  onClick={() => navigate("/forgot-password")} 
  className="btn btn-link p-0 text-decoration-none fw-semibold tracking-wide shadow-none"
  style={{ 
    fontSize: "13px", 
    color: "#dc3545", 
    transition: "color 0.2s ease-in-out" 
  }}
  onMouseOver={(e) => e.target.style.color = "#a71d2a"} 
  onMouseOut={(e) => e.target.style.color = "#dc3545"}
>
  Forgot Password?
</button>

      </form>
    </div>
  );
};

export default Login;