import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Employer.css";
import "bootstrap/dist/css/bootstrap.min.css";
import api from "./axios";

const EmployerProfile = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    companyName: "",
    contactNo: "",
    location: "",
    industry: "",
    companySize: "",
    website: "",
    description: "",
    logo: "",
  });

  const [email, setEmail] = useState("");
  const [isEdit, setIsEdit] = useState(false);

  const token = localStorage.getItem("token");

  // ---------------- FETCH PROFILE ----------------
  const fetchProfile = async () => {
    try {
      const res = await api.get("/getemployerprofile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.data.profile) {
        setForm((prev) => ({
          ...res.data.profile,
          name: prev.name,
          companyName: prev.companyName,
          contactNo: prev.contactNo,
        }));
        setIsEdit(true);
      }
    } catch (err) {
      console.log("No existing profile");
    }
  };

  // ---------------- AUTH + INIT ----------------
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!token || !user) {
      alert("Please login first ❌");
      navigate("/login");
      return;
    }

    if (user.role !== "employer") {
      alert("Access denied ❌");
      navigate("/jobseeker-profile");
      return;
    }

    setEmail(user.email);

    setForm((prev) => ({
      ...prev,
      name: user.name || "",
      contactNo: user.contactNo || "",
      companyName: user.companyName || "",
    }));

    fetchProfile();
  }, [navigate, token]);

  // ---------------- HANDLE CHANGE ----------------
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // ---------------- SUBMIT ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isEdit) {
        await api.put("/updateemployerprofile", form, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        alert("Profile Updated ✅");
      } else {
        await api.post("/createemployerprofile", form, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        alert("Profile Created ✅");
        navigate("/");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Error ❌");
    }
  };

  return (
    <div style={{ minHeight: "100vh", paddingBottom: "30px" }}>

      {/* mt-3 se extra top gap bilkul organic tarike se khatam ho jayega */}
      <div className="container d-flex justify-content-center align-items-center mt-3 px-3">
        <form
          onSubmit={handleSubmit}
          className="shadow-lg text-white"
          style={{
            width: "100%",
            maxWidth: "520px", // Perfect clean narrow responsive width
            borderRadius: "20px",
            background: "rgba(255, 255, 255, 0.14)", // Translucent premium glass effect
            border: "1px solid rgba(255, 255, 255, 0.2)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            padding: "25px 30px",
          }}
        >
          <div className="text-center mb-3">
            <h3 className="fw-bold text-white mb-1" style={{ fontSize: "26px", letterSpacing: "-0.5px" }}>
              {isEdit ? "📝 Update Corporate Profile" : "🏢 Create Company Profile"}
            </h3>
            <p className="mb-0" style={{ color: "rgba(255, 255, 255, 0.75)", fontSize: "13.5px" }}>
              Manage your corporate identity and account data
            </p>
          </div>

          {/* Account Email (Disabled status style) */}
          <div className="mb-2">
            <label className="form-label small fw-bold mb-1" style={{ color: "rgba(255, 255, 255, 0.65)", fontSize: "12.5px" }}>Registered Email</label>
            <input 
              className="form-control text-muted" 
              value={email} 
              disabled 
              style={{
                height: "42px",
                borderRadius: "10px",
                backgroundColor: "rgba(239, 241, 245, 0.85)",
                fontSize: "14px",
                fontWeight: "500"
              }}
            />
          </div>

          {/* Row for Name & Company Name to reduce form lamba structure */}
          <div className="row g-2 mb-2">
            <div className="col-6">
              <label className="form-label small fw-bold mb-1" style={{ color: "rgba(255, 255, 255, 0.65)", fontSize: "12.5px" }}>Representative Name</label>
              <input 
                className="form-control text-muted" 
                name="name" 
                value={form.name} 
                readOnly 
                style={{ height: "42px", borderRadius: "10px", backgroundColor: "rgba(239, 241, 245, 0.85)", fontSize: "14px" }}
              />
            </div>
            <div className="col-6">
              <label className="form-label small fw-bold mb-1" style={{ color: "rgba(255, 255, 255, 0.65)", fontSize: "12.5px" }}>Company Name</label>
              <input 
                className="form-control text-muted" 
                name="companyName" 
                value={form.companyName} 
                readOnly 
                style={{ height: "42px", borderRadius: "10px", backgroundColor: "rgba(239, 241, 245, 0.85)", fontSize: "14px" }}
              />
            </div>
          </div>

          {/* Contact Field */}
          <div className="mb-2">
            <label className="form-label small fw-bold mb-1" style={{ color: "rgba(255, 255, 255, 0.65)", fontSize: "12.5px" }}>Contact Number</label>
            <input 
              className="form-control text-muted" 
              name="contactNo" 
              value={form.contactNo} 
              readOnly 
              style={{ height: "42px", borderRadius: "10px", backgroundColor: "rgba(239, 241, 245, 0.85)", fontSize: "14px" }}
            />
          </div>

          <hr style={{ borderTop: "1px dashed rgba(255,255,255,0.25)", margin: "15px 0 10px" }} />

          {/* Row for Location & Industry */}
          <div className="row g-2 mb-2">
            <div className="col-6">
              <label className="form-label small fw-bold mb-1" style={{ color: "rgba(255, 255, 255, 0.7)", fontSize: "12.5px" }}>Headquarters</label>
              <input 
                className="form-control" 
                name="location" 
                value={form.location} 
                onChange={handleChange} 
                placeholder="e.g. Noida, IN" 
                required
                style={{ height: "42px", borderRadius: "10px", fontSize: "14px" }}
              />
            </div>
            <div className="col-6">
              <label className="form-label small fw-bold mb-1" style={{ color: "rgba(255, 255, 255, 0.7)", fontSize: "12.5px" }}>Domain / Industry</label>
              <input 
                className="form-control" 
                name="industry" 
                value={form.industry} 
                onChange={handleChange} 
                placeholder="e.g. IT, FinTech" 
                required
                style={{ height: "42px", borderRadius: "10px", fontSize: "14px" }}
              />
            </div>
          </div>

          {/* Row for Company Size & Website */}
          <div className="row g-2 mb-2">
            <div className="col-6">
              <label className="form-label small fw-bold mb-1" style={{ color: "rgba(255, 255, 255, 0.7)", fontSize: "12.5px" }}>Team Size</label>
              <input 
                className="form-control" 
                name="companySize" 
                value={form.companySize} 
                onChange={handleChange} 
                placeholder="e.g. 50-200" 
                required
                style={{ height: "42px", borderRadius: "10px", fontSize: "14px" }}
              />
            </div>
            <div className="col-6">
              <label className="form-label small fw-bold mb-1" style={{ color: "rgba(255, 255, 255, 0.7)", fontSize: "12.5px" }}>Website Link</label>
              <input 
                className="form-control" 
                name="website" 
                value={form.website} 
                onChange={handleChange} 
                placeholder="https://..." 
                required
                style={{ height: "42px", borderRadius: "10px", fontSize: "14px" }}
              />
            </div>
          </div>

          {/* Description */}
          <div className="mb-2">
            <label className="form-label small fw-bold mb-1" style={{ color: "rgba(255, 255, 255, 0.7)", fontSize: "12.5px" }}>About Company</label>
            <textarea
              className="form-control"
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Brief description about your core corporate operations..."
              rows="2"
              required
              style={{ borderRadius: "10px", fontSize: "14px", paddingTop: "8px" }}
            />
          </div>

          {/* Logo URL */}
          <div className="mb-4">
            <label className="form-label small fw-bold mb-1" style={{ color: "rgba(255, 255, 255, 0.7)", fontSize: "12.5px" }}>Logo Web Address URL</label>
            <input
              className="form-control"
              name="logo"
              value={form.logo}
              onChange={handleChange}
              placeholder="https://example.com/logo.png"
              required
              style={{ height: "42px", borderRadius: "10px", fontSize: "14px" }}
            />
          </div>

          {/* Action Green Deploy Button */}
          <button 
            className="btn w-100 fw-bold text-white d-flex align-items-center justify-content-center"
            style={{
              height: "46px",
              borderRadius: "12px",
              backgroundColor: "#22c55e",
              border: "none",
              fontSize: "15px",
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
            {isEdit ? "💾 Update Profile Details" : "🚀 Confirm & Create Profile"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EmployerProfile;