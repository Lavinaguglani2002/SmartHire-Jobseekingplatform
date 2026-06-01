import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const Navbar = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false); // React state toggle handles mobile responsive event

  const role = localStorage.getItem("role");
  const user = JSON.parse(localStorage.getItem("user"));
  const firstLetter = user?.name ? user.name.charAt(0).toUpperCase() : "";

  const handleLogout = () => {
    localStorage.clear();
    navigate("/", { replace: true });
  };

  const buttonStyle = {
    padding: "8px 20px",
    fontWeight: "700",
    border: "none",
    background: "rgba(255,255,255,0.08)",
    color: "white",
    borderRadius: "25px",
    transition: "all 0.3s ease",
    fontSize: "15px",
    letterSpacing: "0.5px",
    width: "100%", // Mobile view par standard click area stretch karega
  };

  const hoverIn = (e) => {
    e.currentTarget.style.background = "#2563eb";
    e.currentTarget.style.boxShadow = "0 4px 14px rgba(37,99,235,0.4)";
  };

  const hoverOut = (e) => {
    e.currentTarget.style.background = "rgba(255,255,255,0.08)";
    e.currentTarget.style.boxShadow = "none";
  };

  return (
    <nav
      className="navbar navbar-expand-lg shadow-sm navbar-dark"
      style={{
        background: "linear-gradient(90deg,#020617,#0f172a,#1e293b)",
        fontFamily: "Poppins, sans-serif"
      }}
    >
      <div className="container-fluid px-3 px-md-4 py-1">
        {/* LOGO */}
        <span
          className="navbar-brand fw-bold text-white d-flex align-items-center"
          style={{
            cursor: "pointer",
            letterSpacing: "1px",
            fontSize: "20px"
          }}
          onClick={() => { navigate("/"); setIsOpen(false); }}
        >
          🚀 SMART HIRE
        </span>

        {/* MOBILE MENU ICON */}
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          style={{ border: "none", padding: "6px" }}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* MENU CONTAINER */}
        <div className={`collapse navbar-collapse ${isOpen ? "show mt-3" : ""}`} id="navbarMenu">
          {/* Responsive positioning: mobile par flex column aur left align, desktop par align horizontal */}
          <div className="ms-auto d-flex flex-column flex-lg-row align-items-start align-items-lg-center gap-2 gap-lg-3 custom-nav-links-wrapper w-100 w-lg-auto">

            <div className="w-100 w-lg-auto">
              <button
                style={buttonStyle}
                onMouseOver={hoverIn}
                onMouseOut={hoverOut}
                onClick={() => { navigate("/home"); setIsOpen(false); }}
              >
                Home
              </button>
            </div>

            <div className="w-100 w-lg-auto">
              <button
                style={buttonStyle}
                onMouseOver={hoverIn}
                onMouseOut={hoverOut}
                onClick={() => { navigate("/dashboard"); setIsOpen(false); }}
              >
                Dashboard
              </button>
            </div>

            {/* PROFILE DROPDOWN */}
            <div className="dropdown w-100 w-lg-auto">
              <button
                className="dropdown-toggle"
                style={buttonStyle}
                data-bs-toggle="dropdown"
                onMouseOver={hoverIn}
                onMouseOut={hoverOut}
              >
                👤 Profile
              </button>

              <ul className="dropdown-menu dropdown-menu-dark shadow border-0 rounded-3 position-absolute">
                {role === "jobseeker" && (
                  <>
                    <li><button className="dropdown-item py-2" onClick={() => { navigate("/jobseeker-profile"); setIsOpen(false); }}>Create Profile</button></li>
                    <li><button className="dropdown-item py-2" onClick={() => { navigate("/getprofile"); setIsOpen(false); }}>My Profile</button></li>
                    <li><button className="dropdown-item py-2" onClick={() => { navigate("/updateprofile"); setIsOpen(false); }}>Update Profile</button></li>
                  </>
                )}

                {role === "employer" && (
                  <>
                    <li><button className="dropdown-item py-2" onClick={() => { navigate("/employer-profile"); setIsOpen(false); }}>Create Profile</button></li>
                    <li><button className="dropdown-item py-2" onClick={() => { navigate("/getemployerprofile"); setIsOpen(false); }}>My Profile</button></li>
                    <li><button className="dropdown-item py-2" onClick={() => { navigate("/updateemployer-profile"); setIsOpen(false); }}>Update Profile</button></li>
                  </>
                )}
              </ul>
            </div>

            {/* JOBS DROPDOWN */}
            <div className="dropdown w-100 w-lg-auto">
              <button
                className="dropdown-toggle"
                style={buttonStyle}
                data-bs-toggle="dropdown"
                onMouseOver={hoverIn}
                onMouseOut={hoverOut}
              >
                💼 Jobs
              </button>

              <ul className="dropdown-menu dropdown-menu-dark shadow border-0 rounded-3 position-absolute">
                {role === "jobseeker" && (
                  <>
                    <li><button className="dropdown-item py-2" onClick={() => { navigate("/getalljobs"); setIsOpen(false); }}>All Jobs</button></li>
                    <li><button className="dropdown-item py-2" onClick={() => { navigate("/myapplications"); setIsOpen(false); }}>Applied Jobs</button></li>
                  </>
                )}

                {role === "employer" && (
                  <>
                    <li><button className="dropdown-item py-2" onClick={() => { navigate("/createjob"); setIsOpen(false); }}>Create Job</button></li>
                    <li><button className="dropdown-item py-2" onClick={() => { navigate("/getalljobs"); setIsOpen(false); }}>My Jobs</button></li>
                    <li><button className="dropdown-item py-2" onClick={() => { navigate("/employerapplications"); setIsOpen(false); }}>Applications</button></li>
                  </>
                )}
              </ul>
            </div>

            <div className="w-100 w-lg-auto">
              <button
                style={buttonStyle}
                onMouseOver={hoverIn}
                onMouseOut={hoverOut}
                onClick={() => { navigate("/contact"); setIsOpen(false); }}
              >
                Contact
              </button>
            </div>

            {/* AVATAR + LOGOUT SECTION */}
            <div className="d-flex align-items-center justify-content-between w-100 w-lg-auto gap-3 mt-2 mt-lg-0 pt-2 pt-lg-0 border-top border-secondary border-lg-0">
              {/* Dynamic user name initial badge */}
              <div
                className="d-flex align-items-center justify-content-center text-white fw-bold rounded-circle shadow-sm"
                style={{
                  width: "38px",
                  height: "38px",
                  minWidth: "38px",
                  background: "linear-gradient(135deg,#6366f1,#2563eb)",
                  fontSize: "14px"
                }}
              >
                {firstLetter || "U"}
              </div>

              <button
                className="btn btn-danger fw-bold shadow-sm"
                onClick={handleLogout}
                style={{
                  borderRadius: "20px",
                  padding: "8px 20px",
                  fontSize: "14px",
                  minWidth: "100px"
                }}
              >
                Logout
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Cross platform dynamic css fixes */}
      <style>{`
        @media (max-width: 991.98px) {
          .custom-nav-links-wrapper {
            background: rgba(15, 23, 42, 0.95);
            padding: 15px;
            border-radius: 12px;
            border: 1px solid rgba(255, 255, 255, 0.05);
          }
          .dropdown-menu.position-absolute {
            position: static !important; /* Mobile dropdowns overflow block fix */
            background: rgba(255,255,255,0.05) !important;
            border: 1px solid rgba(255,255,255,0.1) !important;
            margin-top: 5px !important;
            margin-bottom: 5px !important;
          }
          .dropdown-item {
            color: rgba(255,255,255,0.8) !important;
          }
          .border-lg-0 {
            border: none !important;
          }
        }
        @media (min-width: 992px) {
          .w-lg-auto {
            width: auto !important;
          }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;