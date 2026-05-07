import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Employer.css";
import Navbar from "./Navbar";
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

    // ✅ FIRST CHECK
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

    // ✅ SAFE USE
    setEmail(user.email);

    // ✅ AUTO FILL (Signup data)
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
    <div>
      <Navbar />

      <div className="container d-flex justify-content-center align-items-center min-vh-100">
        <form
          onSubmit={handleSubmit}
          className="bg-white p-4 shadow w-100"
          style={{ maxWidth: "500px", borderRadius: "12px" }}
        >
          <h2 className="text-center mb-3 text-black">
            {isEdit ? "Update Employer Profile" : "Create Employer Profile"}
          </h2>

          {/* EMAIL */}
          <input className="form-control mb-2" value={email} disabled />

          {/* READONLY (Signup data) */}
          <input className="form-control mb-2" name="name" value={form.name} readOnly />
          <input className="form-control mb-2" name="companyName" value={form.companyName} readOnly />
          <input className="form-control mb-2" name="contactNo" value={form.contactNo} readOnly />

          {/* EDITABLE FIELDS */}
          <input className="form-control mb-2" name="location" value={form.location} onChange={handleChange} placeholder="Location" />
          <input className="form-control mb-2" name="industry" value={form.industry} onChange={handleChange} placeholder="Industry" />
          <input className="form-control mb-2" name="companySize" value={form.companySize} onChange={handleChange} placeholder="Company Size" />
          <input className="form-control mb-2" name="website" value={form.website} onChange={handleChange} placeholder="Website" />

          <textarea
            className="form-control mb-2"
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Description"
          />

          <input
            className="form-control mb-3"
            name="logo"
            value={form.logo}
            onChange={handleChange}
            placeholder="Logo URL"
          />

          <button className="btn btn-primary w-100">
            {isEdit ? "Update Profile" : "Create Profile"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default EmployerProfile;