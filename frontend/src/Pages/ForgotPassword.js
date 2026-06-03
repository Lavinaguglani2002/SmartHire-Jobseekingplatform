import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../axios";

const ForgotPasswordOTP = () => {
  const navigate = useNavigate();

  // State variables
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [step, setStep] = useState(1); // Step 1: Email Form, Step 2: OTP & Password Form
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // --- STEP 1: Send OTP to Email ---
  const handleSendOTP = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      const response = await api.post("/send-otp", { email });
      setMessage(response.data.message);
      setStep(2); // Move to OTP and Password entry step
    } catch (err) {
      setError(err.response?.data?.message || "An error occurred while sending OTP ❌");
    } finally {
      setLoading(false);
    }
  };

  // --- STEP 2: Verify OTP & Change Password ---
  const handleResetPassword = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match ❌");
      setLoading(false);
      return;
    }

    try {
      const response = await api.post("/reset-otp-password", {
        email,
        otp,
        newPassword,
      });

      setMessage(response.data.message + " Redirecting to login... ✅");

      setTimeout(() => {
        navigate("/login");
      }, 3000);
    } catch (err) {
      setError(err.response?.data?.message || "Invalid or expired OTP ❌");
    } finally {
      setLoading(false);
    }
  };

  // Styled Design System
  const styles = {
    container: {
      maxWidth: "420px",
      margin: "60px auto",
      padding: "35px",
      backgroundColor: "#ffffff",
      borderRadius: "16px",
      boxShadow: "0 10px 25px rgba(0, 0, 0, 0.08)",
      fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
      color: "#333",
    },
    heading: {
      textAlign: "center",
      marginBottom: "10px",
      fontWeight: "700",
      color: "#1a1a1a",
      fontSize: "24px",
    },
    subText: {
      fontSize: "14px",
      color: "#666",
      textAlign: "center",
      marginBottom: "25px",
      lineHeight: "1.5",
    },
    inputGroup: {
      marginBottom: "20px",
    },
    label: {
      display: "block",
      fontWeight: "600",
      marginBottom: "8px",
      fontSize: "14px",
      color: "#444",
    },
    input: {
      width: "100%",
      padding: "12px 16px",
      borderRadius: "8px",
      border: "1px solid #ced4da",
      fontSize: "15px",
      boxSizing: "border-box",
      transition: "border-color 0.2s, box-shadow 0.2s",
      outline: "none",
      backgroundColor: "#f8f9fa",
    },
    primaryBtn: {
      width: "100%",
      padding: "12px",
      backgroundColor: "#4f46e5", // Indigo theme
      color: "#fff",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      fontWeight: "600",
      fontSize: "16px",
      transition: "background-color 0.2s",
      boxShadow: "0 4px 12px rgba(79, 70, 229, 0.2)",
    },
    secondaryBtn: {
      width: "100%",
      padding: "10px",
      backgroundColor: "transparent",
      color: "#666",
      border: "1px solid #dee2e6",
      borderRadius: "8px",
      cursor: "pointer",
      fontWeight: "500",
      fontSize: "14px",
      marginTop: "12px",
      transition: "all 0.2s",
    },
    alertSuccess: {
      backgroundColor: "#ecfdf5",
      color: "#065f46",
      padding: "12px",
      borderRadius: "8px",
      marginTop: "20px",
      fontSize: "14px",
      textAlign: "center",
      fontWeight: "500",
      border: "1px solid #a7f3d0",
    },
    alertError: {
      backgroundColor: "#fef2f2",
      color: "#991b1b",
      padding: "12px",
      borderRadius: "8px",
      marginTop: "20px",
      fontSize: "14px",
      textAlign: "center",
      fontWeight: "500",
      border: "1px solid #fca5a5",
    },
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Reset Password</h2>

      {/* --- STEP 1 UI: Email Input --- */}
      {step === 1 && (
        <form onSubmit={handleSendOTP}>
          <p style={styles.subText}>
            Enter your registered email address. We will send you a 6-digit OTP to reset your password.
          </p>
          
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address</label>
            <input
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={styles.input}
              onFocus={(e) => {
                e.target.style.borderColor = "#4f46e5";
                e.target.style.backgroundColor = "#fff";
                e.target.style.boxShadow = "0 0 0 3px rgba(79, 70, 229, 0.15)";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#ced4da";
                e.target.style.backgroundColor = "#f8f9fa";
                e.target.style.boxShadow = "none";
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              ...styles.primaryBtn,
              backgroundColor: loading ? "#818cf8" : "#4f46e5",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Sending OTP..." : "Send OTP"}
          </button>
        </form>
      )}

      {/* --- STEP 2 UI: OTP & Password Inputs --- */}
      {step === 2 && (
        <form onSubmit={handleResetPassword}>
          <p style={{ ...styles.subText, color: "#10b981", fontWeight: "500", marginBottom: "20px" }}>
            OTP sent to your email (<span style={{ fontWeight: "600" }}>{email}</span>) successfully! ✉️
          </p>

          {/* OTP Field */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>6-Digit OTP</label>
            <input
              type="text"
              placeholder="• • • • • •"
              maxLength="6"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              required
              style={{
                ...styles.input,
                letterSpacing: "8px",
                textAlign: "center",
                fontSize: "20px",
                fontWeight: "600",
              }}
              onFocus={(e) => {
                e.target.style.borderColor = "#4f46e5";
                e.target.style.backgroundColor = "#fff";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#ced4da";
                e.target.style.backgroundColor = "#f8f9fa";
              }}
            />
          </div>

          {/* New Password Field */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>New Password</label>
            <input
              type="password"
              placeholder="Min. 6 characters"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              required
              style={styles.input}
              onFocus={(e) => {
                e.target.style.borderColor = "#4f46e5";
                e.target.style.backgroundColor = "#fff";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#ced4da";
                e.target.style.backgroundColor = "#f8f9fa";
              }}
            />
          </div>

          {/* Confirm Password Field */}
          <div style={styles.inputGroup}>
            <label style={styles.label}>Confirm New Password</label>
            <input
              type="password"
              placeholder="Re-enter password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              style={styles.input}
              onFocus={(e) => {
                e.target.style.borderColor = "#4f46e5";
                e.target.style.backgroundColor = "#fff";
              }}
              onBlur={(e) => {
                e.target.style.borderColor = "#ced4da";
                e.target.style.backgroundColor = "#f8f9fa";
              }}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            style={{
              ...styles.primaryBtn,
              backgroundColor: loading ? "#34d399" : "#10b981", // Emerald green for final step action
              boxShadow: "0 4px 12px rgba(16, 185, 129, 0.2)",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Verifying..." : "Verify & Reset Password"}
          </button>

          {/* Back Button */}
          <button
            type="button"
            onClick={() => setStep(1)}
            style={styles.secondaryBtn}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "#f1f5f9";
              e.target.style.color = "#333";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "transparent";
              e.target.style.color = "#666";
            }}
          >
            Back (Change Email)
          </button>
        </form>
      )}

      {/* Status Notifications */}
      {message && <div style={styles.alertSuccess}>{message}</div>}
      {error && <div style={styles.alertError}>{error}</div>}
    </div>
  );
};

export default ForgotPasswordOTP;