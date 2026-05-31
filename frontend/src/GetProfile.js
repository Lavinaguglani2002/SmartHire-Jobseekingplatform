
//   import React, { useState, useCallback, useEffect } from "react"; // Fixed: Added useEffect import
//   import { useNavigate } from "react-router-dom";
//   import "bootstrap/dist/css/bootstrap.min.css";
//   import api from "./axios";

//   const GetProfile = () => {
//     const [profile, setProfile] = useState(null);
//     const navigate = useNavigate();

//     const token = localStorage.getItem("token");
    
//     // Safely parse role even if string values update dynamically
//     const userObj = JSON.parse(localStorage.getItem("user")) || {};
//     const role = localStorage.getItem("role") || userObj.role || "jobseeker";

//     // Fetch function explicit checking tokens
//     const fetchProfile = useCallback(async () => {
//       if (!token) {
//         navigate("/login");
//         return;
//       }
      
//       try {
//         const url = role.toLowerCase() === "jobseeker" ? "/getprofile" : "/getemployerprofile";

//         const res = await api.get(url, {
//           headers: { Authorization: `Bearer ${token}` },
//         });

//   setProfile(res.data.profile);

//   console.log("Profile Data:", res.data.profile);
//   console.log("Resume URL:", res.data.profile?.resume);
//       } catch (error) {
//         console.error("Error fetching profile details:", error);
        
//         // Fixed: If server returns 401 Unauthorized, clear broken/expired storage and redirect to login
//         if (error.response && error.response.status === 401) {
//           alert("Session expired. Please login again.");
//           localStorage.removeItem("token");
//           localStorage.removeItem("user");
//           localStorage.removeItem("role");
//           navigate("/login");
//         }
//       }
//     }, [role, token, navigate]);

//     useEffect(() => {
//       if (token) {
//         fetchProfile();
//       } else {
//         navigate("/login");
//       }
//     }, [fetchProfile, token, navigate]);
//     const handleUpdate = () => {
//       navigate(role === "jobseeker" ? "/jobseeker-profile" : "/employer-profile");
//     };

//     const handleCreate = () => {
//       navigate(role === "jobseeker" ? "/jobseeker-profile" : "/employer-profile");
//     };

//     if (!profile) {
//       return (
//         <div 
//           className="d-flex justify-content-center align-items-center min-vh-100"
//           style={{ background: "linear-gradient(135deg, #4f7cc3 0%, #3b5274 35%, #583d5c 65%)" }}
//         >
//           <div className="text-center text-white">
//             <div className="spinner-border mb-3" role="status">
//               <span className="visually-hidden">Loading...</span>
//             </div>
//             <h5 className="fw-semibold">Retrieving Secure Server Profile...</h5>
//           </div>
//         </div>
//       );
//     }

//     return (
//       <div 
//         style={{ 
//           minHeight: "100vh", 
//           background: "linear-gradient(135deg, #4f7cc3 0%, #3b5274 35%, #583d5c 65%, #c084fc 85%, #f472b6 100%)",
//           padding: "50px 0"
//         }}
//       >
//         <div className="container py-4 d-flex justify-content-center">
//           <div
//             className="card border-0 shadow-lg p-4 w-100 text-dark"
//             style={{ 
//               maxWidth: "700px", 
//               borderRadius: "24px",
//               background: "rgba(255, 255, 255, 0.25)", 
//               border: "1px solid rgba(255, 255, 255, 0.3)",
//               backdropFilter: "blur(20px)"
//             }}
//           >
//             {/* TOP PANEL */}
//             <div className="text-center mb-4">
//               <div className="position-relative d-inline-block">
//                 <img
//                   src={profile.pic || "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"}
//                   alt="Profile Avatar Dashboard"
//                   className="rounded-circle img-thumbnail shadow"
//                   style={{ width: "140px", height: "140px", objectFit: "cover", borderColor: "rgba(255,255,255,0.7)" }}
//                 />
//                 <span 
//                   className="position-absolute bottom-0 end-0 badge rounded-pill bg-dark border border-white px-2 py-1"
//                   style={{ fontSize: "11px", textTransform: "uppercase" }}
//                 >
//                   {role}
//                 </span>
//               </div>
              
//               <h2 className="mt-3 fw-extrabold mb-1" style={{ color: "#0f172a", letterSpacing: "-0.5px" }}>
//                 {profile.name || "Anonymous Professional"}
//               </h2>
//               <span className="badge bg-white text-dark px-3 py-2 rounded-pill shadow-sm fw-semibold mb-2">
//                 📧 {profile.email || "No Email Bound"}
//               </span>
//             </div>

//             <hr style={{ borderColor: "rgba(0,0,0,0.15)" }} />

//             {/* GRID DETAILS */}
//             <div className="p-2" style={{ backgroundColor: "rgba(255,255,255,0.15)", borderRadius: "16px" }}>
//               <div className="row g-3 px-2 py-3">
                
//                 <div className="col-sm-6">
//                   <span className="text-muted d-block small fw-bold">PHONE NUMBER</span>
//                   <span className="fw-semibold text-dark" style={{ color: "#0f172a" }}>📞 {profile.contactNo || "Not Disclosed"}</span>
//                 </div>
                
//                 <div className="col-sm-6">
//                   <span className="text-muted d-block small fw-bold">CURRENT LOCATION</span>
//                   <span className="fw-semibold text-dark" style={{ color: "#0f172a" }}>📍 {profile.location || "Not Disclosed"}</span>
//                 </div>

//                 {/* Dynamic Jobseeker Fields */}
//                 {role === "jobseeker" && (
//                   <>
//                     <div className="col-12 border-top pt-2 mt-3" style={{ borderColor: "rgba(0,0,0,0.05)" }}>
//                       <span className="text-muted d-block small fw-bold">CORE TECHNICAL SKILLSETS</span>
//                       <span className="fw-bold d-inline-block mt-1 bg-dark text-white px-2.5 py-1 rounded small" style={{ fontSize: "14px" }}>
//                         🛠️ {profile.skills || "Add your skills to catch corporate recruiters"}
//                       </span>
//                     </div>

//                     <div className="col-sm-6">
//                       <span className="text-muted d-block small fw-bold">HIGHEST EDUCATION</span>
//                       <span className="fw-semibold text-dark">🎓 {profile.education || "Not Added"}</span>
//                     </div>

//                     <div className="col-sm-6">
//                       <span className="text-muted d-block small fw-bold">TOTAL EXPERIENCES</span>
//                       <span className="fw-semibold text-dark">💼 {profile.experience || "Fresher Track"}</span>
//                     </div>

//                     <div className="col-12">
//                       <span className="text-muted d-block small fw-bold">PROFESSIONAL BIO</span>
//                       <div className="p-3 bg-white bg-opacity-50 mt-1" style={{ borderRadius: "12px", fontSize: "14px", fontStyle: "italic", color: "#334155" }}>
//                         📝 {profile.about || "Write a captivating bio to stand out from candidates."}
//                       </div>
//                     </div>



// {profile?.resume ? (
//   <div className="col-12 mt-3">
//     <h6 className="fw-bold mb-2">📄 Resume Preview</h6>

//     {/* Direct PDF Preview */}
//     <iframe
//       src={profile.resume}
//       width="100%"
//       height="500"
//       title="Resume Preview"
//       style={{
//         border: "1px solid #ddd",
//         borderRadius: "12px",
//         background: "#fff",
//       }}
//     />

//     <div className="d-grid gap-2 mt-3">
//       <a
//         href={profile.resume}
//         target="_blank"
//         rel="noopener noreferrer"
//         className="btn btn-dark fw-bold"
//       >
//         📄 Open Resume in New Tab
//       </a>

//       <a
//         href={`https://docs.google.com/gview?url=${encodeURIComponent(
//           profile.resume
//         )}&embedded=true`}
//         target="_blank"
//         rel="noopener noreferrer"
//         className="btn btn-outline-primary fw-bold"
//       >
//         👁 Open via Google Viewer
//       </a>
//     </div>
//   </div>
// ) : (
//   <div className="col-12 mt-2 text-center">
//     <span className="text-danger small fw-bold">
//       ⚠️ No Resume Linked on Server Track.
//     </span>
//   </div>
// )}
//                   </>
//                 )}

//                 {/* Dynamic Employer Fields */}
//                 {role === "employer" && (
//                   <>
//                     <div className="col-12 border-top pt-2 mt-3" style={{ borderColor: "rgba(0,0,0,0.05)" }}>
//                       <span className="text-muted d-block small fw-bold">REGISTERED ENTERPRISE NAME</span>
//                       <span className="fw-extrabold text-dark h5 d-block mt-1">🏢 {profile.companyName || "Corporate Body"}</span>
//                     </div>

//                     <div className="col-sm-6">
//                       <span className="text-muted d-block small fw-bold">OFFICIAL WEBSITE</span>
//                       {profile.website ? (
//                         <a href={profile.website} target="_blank" rel="noreferrer" className="fw-semibold text-primary d-block overflow-hidden text-nowrap text-truncate">
//                           🌐 {profile.website}
//                         </a>
//                       ) : (
//                         <span className="text-muted">Not added</span>
//                       )}
//                     </div>

//                     <div className="col-sm-6">
//                       <span className="text-muted d-block small fw-bold">INDUSTRY DOMAIN</span>
//                       <span className="fw-semibold text-dark">🏭 {profile.industry || "Not added"}</span>
//                     </div>

//                     <div className="col-12">
//                       <span className="text-muted d-block small fw-bold">COMPANY SCALE SIZE</span>
//                       <span className="badge bg-secondary mt-1 px-2.5 py-1.5">👥 {profile.companySize || "Not declared"} Employees</span>
//                     </div>

//                     <div className="col-12">
//                       <span className="text-muted d-block small fw-bold">ORGANIZATION DESCRIPTION</span>
//                       <div className="p-3 bg-white bg-opacity-50 mt-1" style={{ borderRadius: "12px", fontSize: "14px", color: "#334155" }}>
//                         📄 {profile.description || "Corporate summary not customized yet."}
//                       </div>
//                     </div>
//                   </>
//                 )}

//               </div>
//             </div>

//             {/* ACTION BUTTONS */}
//             <div className="row g-2 mt-4">
//               <div className="col-md-6">
//                 <button 
//                   className="btn btn-primary w-100 fw-bold py-2.5 shadow-sm" 
//                   onClick={handleUpdate}
//                   style={{ borderRadius: "12px", background: "#2563eb", border: "none" }}
//                 >
//                   ✏️ Modify Current Profile
//                 </button>
//               </div>
//               <div className="col-md-6">
//                 <button 
//                   className="btn btn-outline-dark w-100 fw-bold py-2.5 bg-white bg-opacity-25" 
//                   onClick={handleCreate}
//                   style={{ borderRadius: "12px", border: "1px solid #0f172a", color: "#0f172a" }}
//                 >
//                   ➕ Setup Alternate Node
//                 </button>
//               </div>
//             </div>

//           </div>
//         </div>
//       </div>
//     );
//   };

//   export default GetProfile;


import React, { useState, useCallback, useEffect } from "react"; 
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import api from "./axios";

const GetProfile = () => {
  const [profile, setProfile] = useState(null);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  
  // Safely parse role even if string values update dynamically
  const userObj = JSON.parse(localStorage.getItem("user")) || {};
  const role = localStorage.getItem("role") || userObj.role || "jobseeker";

  // Fetch function explicit checking tokens
  const fetchProfile = useCallback(async () => {
    if (!token) {
      navigate("/login");
      return;
    }
    
    try {
      const url = role.toLowerCase() === "jobseeker" ? "/getprofile" : "/getemployerprofile";

      const res = await api.get(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setProfile(res.data.profile);

      console.log("Profile Data:", res.data.profile);
      console.log("Resume URL:", res.data.profile?.resume);
    } catch (error) {
      console.error("Error fetching profile details:", error);
      
      if (error.response && error.response.status === 401) {
        alert("Session expired. Please login again.");
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        localStorage.removeItem("role");
        navigate("/login");
      }
    }
  }, [role, token, navigate]);

  useEffect(() => {
    if (token) {
      fetchProfile();
    } else {
      navigate("/login");
    }
  }, [fetchProfile, token, navigate]);

  const handleUpdate = () => {
    navigate(role === "jobseeker" ? "/jobseeker-profile" : "/employer-profile");
  };

  const handleCreate = () => {
    navigate(role === "jobseeker" ? "/jobseeker-profile" : "/employer-profile");
  };

  if (!profile) {
    return (
      <div 
        className="d-flex justify-content-center align-items-center min-vh-100"
        style={{ background: "linear-gradient(135deg, #4f7cc3 0%, #3b5274 35%, #583d5c 65%)" }}
      >
        <div className="text-center text-white">
          <div className="spinner-border mb-3" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <h5 className="fw-semibold">Retrieving Secure Server Profile...</h5>
        </div>
      </div>
    );
  }

  return (
    <div 
      style={{ 
        minHeight: "100vh", 
        background: "linear-gradient(135deg, #4f7cc3 0%, #3b5274 35%, #583d5c 65%, #c084fc 85%, #f472b6 100%)",
        padding: "50px 0"
      }}
    >
      <div className="container py-4 d-flex justify-content-center">
        <div
          className="card border-0 shadow-lg p-4 w-100 text-dark"
          style={{ 
            maxWidth: "700px", 
            borderRadius: "24px",
            background: "rgba(255, 255, 255, 0.25)", 
            border: "1px solid rgba(255, 255, 255, 0.3)",
            backdropFilter: "blur(20px)"
          }}
        >
          {/* TOP PANEL */}
          <div className="text-center mb-4">
            <div className="position-relative d-inline-block">
              <img
                src={profile.pic || "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"}
                alt="Profile Avatar Dashboard"
                className="rounded-circle img-thumbnail shadow"
                style={{ width: "140px", height: "140px", objectFit: "cover", borderColor: "rgba(255,255,255,0.7)" }}
              />
              <span 
                className="position-absolute bottom-0 end-0 badge rounded-pill bg-dark border border-white px-2 py-1"
                style={{ fontSize: "11px", textTransform: "uppercase" }}
              >
                {role}
              </span>
            </div>
            
            <h2 className="mt-3 fw-extrabold mb-1" style={{ color: "#0f172a", letterSpacing: "-0.5px" }}>
              {profile.name || "Anonymous Professional"}
            </h2>
            <span className="badge bg-white text-dark px-3 py-2 rounded-pill shadow-sm fw-semibold mb-2">
              📧 {profile.email || "No Email Bound"}
            </span>
          </div>

          <hr style={{ borderColor: "rgba(0,0,0,0.15)" }} />

          {/* GRID DETAILS */}
          <div className="p-2" style={{ backgroundColor: "rgba(255,255,255,0.15)", borderRadius: "16px" }}>
            <div className="row g-3 px-2 py-3">
              
              <div className="col-sm-6">
                <span className="text-muted d-block small fw-bold">PHONE NUMBER</span>
                <span className="fw-semibold text-dark" style={{ color: "#0f172a" }}>📞 {profile.contactNo || "Not Disclosed"}</span>
              </div>
              
              <div className="col-sm-6">
                <span className="text-muted d-block small fw-bold">CURRENT LOCATION</span>
                <span className="fw-semibold text-dark" style={{ color: "#0f172a" }}>📍 {profile.location || "Not Disclosed"}</span>
              </div>

              {/* Dynamic Jobseeker Fields */}
              {role.toLowerCase() === "jobseeker" && (
                <>
                  <div className="col-12 border-top pt-2 mt-3" style={{ borderColor: "rgba(0,0,0,0.05)" }}>
                    <span className="text-muted d-block small fw-bold">CORE TECHNICAL SKILLSETS</span>
                    <span className="fw-bold d-inline-block mt-1 bg-dark text-white px-3 py-1 rounded small" style={{ fontSize: "14px" }}>
                      🛠️ {profile.skills || "Add your skills to catch corporate recruiters"}
                    </span>
                  </div>

                  <div className="col-sm-6">
                    <span className="text-muted d-block small fw-bold">HIGHEST EDUCATION</span>
                    <span className="fw-semibold text-dark">🎓 {profile.education || "Not Added"}</span>
                  </div>

                  <div className="col-sm-6">
                    <span className="text-muted d-block small fw-bold">TOTAL EXPERIENCES</span>
                    <span className="fw-semibold text-dark">💼 {profile.experience || "Fresher Track"}</span>
                  </div>

                  <div className="col-12">
                    <span className="text-muted d-block small fw-bold">PROFESSIONAL BIO</span>
                    <div className="p-3 bg-white bg-opacity-50 mt-1" style={{ borderRadius: "12px", fontSize: "14px", fontStyle: "italic", color: "#334155" }}>
                      📝 {profile.about || "Write a captivating bio to stand out from candidates."}
                    </div>
                  </div>

                  {/* --- ENHANCED RESUME PREVIEW SECTION --- */}
                  {profile.resume ? (
                    <div className="col-12 mt-3 border-top pt-3" style={{ borderColor: "rgba(0,0,0,0.05)" }}>
                      <span className="text-muted d-block small fw-bold mb-2">📄 RESUME PORTFOLIO</span>
                      
                      {/* Interactive Cloud Preview Container */}
                      <div className="p-2 bg-white rounded-3 shadow-sm mb-3">
                        <iframe
                          src={`https://docs.google.com/gview?url=${encodeURIComponent(profile.resume)}&embedded=true`}
                          width="100%"
                          height="400"
                          title="Resume Live System Preview"
                          style={{
                            border: "none",
                            borderRadius: "8px",
                            background: "#ffffff",
                          }}
                        />
                      </div>

                      {/* Action Links */}
                      <div className="d-flex flex-wrap gap-2">
                        <a
                          href={profile.resume}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-sm btn-dark fw-bold px-3 py-2 flex-grow-1"
                          style={{ borderRadius: "10px" }}
                        >
                          👁️ Open Original Link
                        </a>

                        <a
                          href={`https://docs.google.com/gview?url=${encodeURIComponent(profile.resume)}&embedded=true`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-sm btn-outline-primary fw-bold px-3 py-2 flex-grow-1 bg-white"
                          style={{ borderRadius: "10px" }}
                        >
                          🌐 Fullscreen Engine View
                        </a>
                      </div>
                    </div>
                  ) : (
                    <div className="col-12 mt-3 text-center border-top pt-2">
                      <span className="text-danger small fw-bold">
                        ⚠️ No Resume Connected to this Server Node.
                      </span>
                    </div>
                  )}
                </>
              )}

              {/* Dynamic Employer Fields */}
              {role.toLowerCase() === "employer" && (
                <>
                  <div className="col-12 border-top pt-2 mt-3" style={{ borderColor: "rgba(0,0,0,0.05)" }}>
                    <span className="text-muted d-block small fw-bold">REGISTERED ENTERPRISE NAME</span>
                    <span className="fw-extrabold text-dark h5 d-block mt-1">🏢 {profile.companyName || "Corporate Body"}</span>
                  </div>

                  <div className="col-sm-6">
                    <span className="text-muted d-block small fw-bold">OFFICIAL WEBSITE</span>
                    {profile.website ? (
                      <a href={profile.website} target="_blank" rel="noreferrer" className="fw-semibold text-primary d-block overflow-hidden text-nowrap text-truncate">
                        🌐 {profile.website}
                      </a>
                    ) : (
                      <span className="text-muted">Not added</span>
                    )}
                  </div>

                  <div className="col-sm-6">
                    <span className="text-muted d-block small fw-bold">INDUSTRY DOMAIN</span>
                    <span className="fw-semibold text-dark">🏭 {profile.industry || "Not added"}</span>
                  </div>

                  <div className="col-12">
                    <span className="text-muted d-block small fw-bold">COMPANY SCALE SIZE</span>
                    <span className="badge bg-secondary mt-1 px-2.5 py-1.5">👥 {profile.companySize || "Not declared"} Employees</span>
                  </div>

                  <div className="col-12">
                    <span className="text-muted d-block small fw-bold">ORGANIZATION DESCRIPTION</span>
                    <div className="p-3 bg-white bg-opacity-50 mt-1" style={{ borderRadius: "12px", fontSize: "14px", color: "#334155" }}>
                      📄 {profile.description || "Corporate summary not customized yet."}
                    </div>
                  </div>
                </>
              )}

            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="row g-2 mt-4">
            <div className="col-md-6">
              <button 
                className="btn btn-primary w-100 fw-bold py-2.5 shadow-sm" 
                onClick={handleUpdate}
                style={{ borderRadius: "12px", background: "#2563eb", border: "none" }}
              >
                ✏️ Modify Current Profile
              </button>
            </div>
            <div className="col-md-6">
              <button 
                className="btn btn-outline-dark w-100 fw-bold py-2.5 bg-white bg-opacity-25" 
                onClick={handleCreate}
                style={{ borderRadius: "12px", border: "1px solid #0f172a", color: "#0f172a" }}
              >
                ➕ Setup Alternate Node
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default GetProfile;