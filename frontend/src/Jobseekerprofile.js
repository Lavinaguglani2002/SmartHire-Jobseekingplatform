// import React, { useEffect, useState ,useCallback} from "react";
// import { useNavigate } from "react-router-dom";
// import "./Jobseekerprofile.css";
// import api from "./axios";

// const JobSeekerProfile = () => {
//   const navigate = useNavigate();

//   const [pic, setPic] = useState(null);
//   const [picUrl, setPicUrl] = useState("");
//   const [resume, setResume] = useState(null);
//   const [resumeUrl, setResumeUrl] = useState("");
//   const [email, setEmail] = useState("");
//   const [profileExists, setProfileExists] = useState(false);

//   const [profile, setProfile] = useState({
//     name: "",
//     contactNo: "",
//     location: "",
//     skills: "",
//     experience: "",
//     education: "",
//     about: "",
//   });

//   const [completion, setCompletion] = useState(0);

//   // ---------------- AUTH CHECK ----------------
// useEffect(() => {
//   const token = localStorage.getItem("token");
//   const user = JSON.parse(localStorage.getItem("user"));

//   if (!token || !user) {
//     navigate("/login");
//     return;
//   }

//   if (user.role !== "jobseeker") {
//     alert("Access denied ❌");
//     navigate("/");
//     return;
//   }

//   setEmail(user.email);

//   // ✅ ADD THIS
//   setProfile((prev) => ({
//     ...prev,
//     name: user.name || "",
//     contactNo: user.contactNo || "",
//   }));

//   api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
// }, [navigate]); 
//  // ---------------- COMPLETION CALC ----------------
//   const calculateCompletion = (data) => {
//     let filled = 0;
//     let total = 7;

//     if (data.name) filled++;
//     if (data.contactNo) filled++;
//     if (data.location) filled++;
//     if (data.skills) filled++;
//     if (data.experience) filled++;
//     if (data.education) filled++;
//     if (data.about) filled++;

//     setCompletion(Math.round((filled / total) * 100));
//   };

//   // ---------------- FETCH PROFILE ----------------
//   const fetchProfile = useCallback(async () => {
//     try {
//       const res = await api.get("/getprofile");

//       if (res.data.profile) {
//         const data = res.data.profile;

//         setProfileExists(true);



//         const formatted = {
//   ...data,

//   // 🔥 signup wale fix
//   name: profile.name,
//   contactNo: profile.contactNo,
// };
//         setProfile(formatted);
//         setPicUrl(data.pic || "");
//         setResumeUrl(data.resume || "");
//         calculateCompletion(formatted);
//       } else {
//         setProfileExists(false);
//       }
//     } catch (err) {
//       console.log("No profile found");
//       setProfileExists(false);
//     }
//   }, []);

//   // ---------------- LOAD PROFILE ----------------
//   useEffect(() => {
//     if (email) {
//       fetchProfile();
//     }
//   }, [email, fetchProfile]);

//   // ---------------- HANDLE INPUT ----------------
//   const handleChange = (e) => {
//     const updated = { ...profile, [e.target.name]: e.target.value };
//     setProfile(updated);
//     calculateCompletion(updated);
//   };

//   // ---------------- CLOUDINARY UPLOAD PIC ----------------
//   const uploadPic = async (file) => {
//     const data = new FormData();
//     data.append("file", file);
//     data.append("upload_preset", "service");

//     const res = await fetch(
//       "https://api.cloudinary.com/v1_1/dnrels1zh/image/upload",
//       { method: "POST", body: data }
//     );

//     const result = await res.json();
//     if (result.secure_url) setPicUrl(result.secure_url);
//   };

//   // ---------------- CLOUDINARY UPLOAD RESUME ----------------
//   const uploadResume = async (file) => {
//     const data = new FormData();
//     data.append("file", file);
//     data.append("upload_preset", "smarthire");

//     const res = await fetch(
//       "https://api.cloudinary.com/v1_1/dt4rialwg/auto/upload",
//       { method: "POST", body: data }
//     );

//     const result = await res.json();
//     if (result.secure_url) setResumeUrl(result.secure_url);
//   };

//   useEffect(() => {
//     if (pic) uploadPic(pic);
//   }, [pic]);

//   useEffect(() => {
//     if (resume) uploadResume(resume);
//   }, [resume]);

//   // ---------------- CREATE PROFILE ----------------
//   const handleSubmit = async () => {
//     if (!profile.name) return alert("Name required");
//     if (!picUrl || !resumeUrl) return alert("Upload pic & resume");

//     try {
//       const res = await api.post("/createprofile", {
//         ...profile,
//         email,
//         pic: picUrl,
//         resume: resumeUrl,
//       });

//       alert(res.data.message);
//       navigate("/");
//     } catch (err) {
//       alert(err.response?.data?.message || "Error");
//     }
//   };

//   // ---------------- UPDATE PROFILE ----------------
//   const handleUpdate = async () => {
//     if (!profile.name) return alert("Name required");

//     try {
//       const res = await api.put("/updateprofile", {
//         ...profile,
//         pic: picUrl,
//         resume: resumeUrl,
//       });

//       alert(res.data.message);
//       navigate("/");
//     } catch (err) {
//       alert(err.response?.data?.message || "Update failed");
//     }
//   };

//   //... spread operator-copy arrays values 
//   return (
//     <div>
    
//     <div className="container d-flex justify-content-center align-items-center min-vh-100 bg-light">

//       <div className="card shadow-lg p-4 w-100" style={{ maxWidth: "600px", borderRadius: "15px" }}>

//         {/* HEADING */}
//         <div className="text-center mb-3">
//           <h2 className="fw-bold">Job Seeker Profile 👤</h2>
//           <p className="text-muted">Complete your profile to get better jobs</p>
//           <div className="mb-3">

//   <p className="fw-bold">
//     Profile Completion : {completion}%
//   </p>

//   <div className="progress">
//     <div
//       className="progress-bar bg-success"
//       role="progressbar"
//       style={{ width: `${completion}%` }}
//     >
//       {completion}%
//     </div>
//   </div>

// </div>
//         </div>

//         {/* PIC */}
//         <div className="mb-3">
//           <label className="form-label">📸 Profile Picture</label>
//           <input
//             type="file"
//             className="form-control"
//             onChange={(e) => setPic(e.target.files[0])}
//           />
//           {picUrl && (
//             <div className="text-center mt-2">
//               <img
//                 src={picUrl}
//                 alt="profile"
//                 className="rounded-circle"
//                 width="100"
//                 height="100"
//               />
//             </div>
//           )}
//         </div>

//         {/* RESUME */}
//         <div className="mb-3">
//           <label className="form-label">📄 Resume</label>
//           <input
//             type="file"
//             className="form-control"
//             onChange={(e) => setResume(e.target.files[0])}
//           />
//           {resumeUrl && (
//             <p className="text-success mt-2">Resume Uploaded ✅</p>
//           )}
//         </div>

//         {/* EMAIL */}
//         <div className="mb-3">
//           <input value={email} readOnly className="form-control bg-light" />
//         </div>

//         {/* INPUTS */}
//         <div className="mb-2">
//           <input className="form-control" name="name" value={profile.name} readOnly placeholder="Full Name" />
//         </div>

//         <div className="mb-2">
//           <input className="form-control" name="contactNo" value={profile.contactNo} readOnly placeholder="Contact Number" />
//         </div>

//         <div className="mb-2">
//           <input className="form-control" name="location" value={profile.location} onChange={handleChange} placeholder="Location" />
//         </div>

//         <div className="mb-2">
//           <input className="form-control" name="skills" value={profile.skills} onChange={handleChange} placeholder="Skills" />
//         </div>

//         <div className="mb-2">
//           <input className="form-control" name="experience" value={profile.experience} onChange={handleChange} placeholder="Experience" />
//         </div>

//         <div className="mb-2">
//           <input className="form-control" name="education" value={profile.education} onChange={handleChange} placeholder="Education" />
//         </div>

//         <div className="mb-3">
//           <textarea className="form-control" name="about" value={profile.about} onChange={handleChange} placeholder="About you" />
//         </div>

//         {/* BUTTONS */}
//         {/* <div className="d-grid gap-2">
//           <button className="btn btn-success" onClick={handleSubmit}>
//             💾 Save Profile
//           </button>

//           <button className="btn btn-primary" onClick={handleUpdate}>
//             ✏️ Update Profile
//           </button>
//         </div> */}

//         <div className="d-grid gap-2">

//   {!profileExists && (
//     <button className="btn btn-success" onClick={handleSubmit}>
//       💾 Save Profile
//     </button>
//   )}

//   {profileExists && (
//     <button className="btn btn-primary" onClick={handleUpdate}>
//       ✏️ Update Profile
//     </button>
//   )}

// </div>

//       </div>
//     </div>
//   </div>
//   );

// };

// export default JobSeekerProfile;


// import React, { useEffect, useState, useCallback } from "react";
// import { useNavigate } from "react-router-dom";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "./Jobseekerprofile.css";
// import api from "./axios";

// const JobSeekerProfile = () => {
//   const navigate = useNavigate();

//   const [picUrl, setPicUrl] = useState("");
//   const [resumeUrl, setResumeUrl] = useState("");
//   const [email, setEmail] = useState("");
//   const [profileExists, setProfileExists] = useState(false);
//   const [isPicUploading, setIsPicUploading] = useState(false);
//   const [isResumeUploading, setIsResumeUploading] = useState(false);

//   const [profile, setProfile] = useState({
//     name: "",
//     contactNo: "",
//     location: "",
//     skills: "",
//     experience: "",
//     education: "",
//     about: "",
//   });

//   const [completion, setCompletion] = useState(0);

//   // ---------------- AUTH CHECK ----------------
//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     const user = JSON.parse(localStorage.getItem("user"));

//     if (!token || !user) {
//       navigate("/login");
//       return;
//     }

//     if (user.role !== "jobseeker") {
//       alert("Access denied ❌");
//       navigate("/");
//       return;
//     }

//     setEmail(user.email);

//     setProfile((prev) => ({
//       ...prev,
//       name: user.name || "",
//       contactNo: user.contactNo || "",
//     }));

//     api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
//   }, [navigate]);

//   // ---------------- COMPLETION CALC ----------------
//   const calculateCompletion = (data) => {
//     let filled = 0;
//     const total = 7;

//     if (data.name) filled++;
//     if (data.contactNo) filled++;
//     if (data.location) filled++;
//     if (data.skills) filled++;
//     if (data.experience) filled++;
//     if (data.education) filled++;
//     if (data.about) filled++;

//     setCompletion(Math.round((filled / total) * 100));
//   };

//   // ---------------- FETCH PROFILE ----------------
//   const fetchProfile = useCallback(async () => {
//     try {
//       const res = await api.get("/getprofile");

//       if (res.data.profile) {
//         const data = res.data.profile;
//         setProfileExists(true);

//         const formatted = {
//           ...data,
//           name: data.name || profile.name,
//           contactNo: data.contactNo || profile.contactNo,
//         };
//         setProfile(formatted);
//         setPicUrl(data.pic || "");
//         setResumeUrl(data.resume || "");
//         calculateCompletion(formatted);
//       } else {
//         setProfileExists(false);
//       }
//     } catch (err) {
//       console.log("No profile found");
//       setProfileExists(false);
//     }
//   }, [profile.name, profile.contactNo]);

//   // ---------------- LOAD PROFILE ----------------
//   useEffect(() => {
//     if (email) {
//       fetchProfile();
//     }
//   }, [email, fetchProfile]);

//   // ---------------- HANDLE INPUT ----------------
//   const handleChange = (e) => {
//     const updated = { ...profile, [e.target.name]: e.target.value };
//     setProfile(updated);
//     calculateCompletion(updated);
//   };

//   // ---------------- DIRECT CLOUDINARY UPLOAD PIC ----------------
//   const handlePicChange = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     try {
//       setIsPicUploading(true);
//       const data = new FormData();
//       data.append("file", file);
//       data.append("upload_preset", "smarthire");

//       const res = await fetch(
//         "https://api.cloudinary.com/v1_1/dfaqnneo0/image/upload",
//         { method: "POST", body: data }
//       );

//       const result = await res.json();
//       if (result.secure_url) {
//         setPicUrl(result.secure_url);
//         alert("Profile Picture Uploaded Successfully! 📸");
//       } else {
//         alert("Upload preset error or Cloudinary configuration missing!");
//       }
//     } catch (err) {
//       console.error("Picture upload failed", err);
//       alert("Image uploading failed. Please check internet connection.");
//     } finally {
//       setIsPicUploading(false);
//     }
//   };

//   // ---------------- DIRECT CLOUDINARY UPLOAD RESUME ----------------
//   const handleResumeChange = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     try {
//       setIsResumeUploading(true);
//       const data = new FormData();
//       data.append("file", file);
//       data.append("upload_preset", "smarthire");

//       const res = await fetch(
//         "https://api.cloudinary.com/v1_1/dfaqnneo0/auto/upload",
//         { method: "POST", body: data }
//       );

//       const result = await res.json();
//       if (result.secure_url) {
//         setResumeUrl(result.secure_url);
//         alert("Resume Uploaded Successfully! 📄");
//       } else {
//         alert("Upload preset 'smarthire' rejected the payload.");
//       }
//     } catch (err) {
//       console.error("Resume upload failed", err);
//       alert("Resume uploading failed. Please try again.");
//     } finally {
//       setIsResumeUploading(false);
//     }
//   };

//   // ---------------- CREATE PROFILE ----------------
//   const handleSubmit = async () => {
//     if (!profile.name) return alert("Name required");
//     if (!picUrl || !resumeUrl) return alert("Please wait for Pic and Resume to upload completely ⏳");

//     try {
//       const res = await api.post("/createprofile", {
//         ...profile,
//         email,
//         pic: picUrl,
//         resume: resumeUrl,
//       });

//       alert(res.data.message);
//       navigate("/");
//     } catch (err) {
//       alert(err.response?.data?.message || "Error creating profile");
//     }
//   };

//   // ---------------- UPDATE PROFILE ----------------
//   const handleUpdate = async () => {
//     if (!profile.name) return alert("Name required");

//     try {
//       const res = await api.put("/updateprofile", {
//         ...profile,
//         pic: picUrl,
//         resume: resumeUrl,
//       });

//       alert(res.data.message);
//       navigate("/");
//     } catch (err) {
//       alert(err.response?.data?.message || "Update failed");
//     }
//   };

//   return (
//     <div 
//       style={{ 
//         minHeight: "100vh", 
//         background: "linear-gradient(135deg, #4f7cc3 0%, #3b5274 35%, #583d5c 65%, #c084fc 85%, #f472b6 100%)",
//         padding: "40px 0"
//       }}
//     >
//       <div className="container py-4">
//         <div className="row g-4 align-items-stretch">
          
//           {/* LEFT PANEL: PROFILE SCORE & AVATAR */}
//           <div className="col-lg-4">
//             <div 
//               className="card border-0 shadow-lg p-4 text-center h-100"
//               style={{ 
//                 borderRadius: "24px", 
//                 background: "rgba(255, 255, 255, 0.25)", 
//                 border: "1px solid rgba(255, 255, 255, 0.3)",
//                 backdropFilter: "blur(20px)",
//                 display: "flex",
//                 flexDirection: "column",
//                 justifyContent: "space-between"
//               }}
//             >
//               <div>
//                 <h4 className="fw-bold text-black mb-3">Identity Overview</h4>
                
//                 <div className="position-relative my-4 d-inline-block">
//                   <img
//                     src={picUrl || "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"}
//                     alt="profile avatar"
//                     className="rounded-circle img-thumbnail shadow-sm"
//                     style={{ width: "130px", height: "130px", objectFit: "cover", borderColor: "rgba(255,255,255,0.6)" }}
//                   />
//                   {isPicUploading && (
//                     <div className="position-absolute top-50 start-50 translate-middle badge bg-dark opacity-75 p-2">
//                       Uploading...
//                     </div>
//                   )}
//                 </div>

//                 <h3 className="fw-bold mb-1" style={{ color: "#0f172a" }}>{profile.name || "Candidate Name"}</h3>
//                 <p className="badge bg-dark px-3 py-2 rounded-pill" style={{ fontSize: "12px" }}>{email}</p>
//                 <p className="fw-semibold text-black mt-1">📞 {profile.contactNo || "No Phone Connected"}</p>
//               </div>

//               <div className="mt-4 pt-3 border-top border-white-50">
//                 <div className="d-flex justify-content-between align-items-center mb-2">
//                   <span className="fw-bold text-black" style={{ fontSize: "14px" }}>Profile Score</span>
//                   <span className="fw-extrabold text-black" style={{ fontSize: "16px" }}>{completion}%</span>
//                 </div>
//                 <div className="progress shadow-inner" style={{ height: "12px", borderRadius: "10px", background: "rgba(15,23,42,0.15)" }}>
//                   <div
//                     className="progress-bar progress-bar-striped progress-bar-animated bg-success"
//                     role="progressbar"
//                     style={{ width: `${completion}%`, borderRadius: "10px" }}
//                   />
//                 </div>
//                 <p className="text-black small mt-2 mb-0">Fill all inputs to secure corporate visibility</p>
//               </div>
//             </div>
//           </div>

//           {/* RIGHT PANEL: CORE FORM DATA */}
//           <div className="col-lg-8">
//             <div 
//               className="card border-0 shadow-lg p-4 h-100"
//               style={{ 
//                 borderRadius: "24px", 
//                 background: "rgba(255, 255, 255, 0.22)", 
//                 border: "1px solid rgba(255, 255, 255, 0.28)",
//                 backdropFilter: "blur(18px)"
//               }}
//             >
//               <h3 className="fw-bold text-black mb-1">Professional Portfolio</h3>
//               <p className="text-black mb-4" style={{ fontSize: "14px" }}>Update parameters to sync with server channels.</p>
              
//               <div className="row g-3">
//                 <div className="col-md-6">
//                   <label className="form-label fw-bold small" style={{ color: "#0f172a" }}>Full Name</label>
//                   <input className="form-control border-0 py-2 bg-white-50 text-muted" name="name" value={profile.name} readOnly style={{ borderRadius: "10px" }} />
//                 </div>

//                 <div className="col-md-6">
//                   <label className="form-label fw-bold small" style={{ color: "#0f172a" }}>Contact No</label>
//                   <input className="form-control border-0 py-2 bg-white-50 text-muted" name="contactNo" value={profile.contactNo} readOnly style={{ borderRadius: "10px" }} />
//                 </div>

//                 {/* PIC UPLOAD */}
//                 <div className="col-md-6">
//                   <label className="form-label fw-bold small" style={{ color: "#0f172a" }}>
//                     📸 {isPicUploading ? "Uploading Avatar... ⏳" : "Change Profile Picture"}
//                   </label>
//                   <input type="file" accept="image/*" className="form-control border-0 bg-white" onChange={handlePicChange} disabled={isPicUploading} style={{ borderRadius: "10px" }} />
//                   {picUrl && <div className="text-dark fw-bold small mt-1">✓ Avatar Cloud Link Ready</div>}
//                 </div>

//                 {/* RESUME UPLOAD */}
//                 <div className="col-md-6">
//                   <label className="form-label fw-bold small" style={{ color: "#0f172a" }}>
//                     📄 {isResumeUploading ? "Uploading Resume... ⏳" : "Sync Resume (PDF/Docs)"}
//                   </label>
//                   <input type="file" accept=".pdf,.doc,.docx" className="form-control border-0 bg-white" onChange={handleResumeChange} disabled={isResumeUploading} style={{ borderRadius: "10px" }} />
//                   {resumeUrl && <div className="text-success fw-bold small mt-1">✓ Resume Synced on Cloud Server ✅</div>}
//                 </div>

//                 <div className="col-md-6">
//                   <label className="form-label fw-bold small" style={{ color: "#0f172a" }}>📍 Target Location</label>
//                   <input className="form-control border-0 py-2 bg-white" name="location" value={profile.location} onChange={handleChange} placeholder="e.g., Mumbai, Remote" style={{ borderRadius: "10px" }} />
//                 </div>

//                 <div className="col-md-6">
//                   <label className="form-label fw-bold small" style={{ color: "#0f172a" }}>🚀 Technical Skillsets</label>
//                   <input className="form-control border-0 py-2 bg-white" name="skills" value={profile.skills} onChange={handleChange} placeholder="e.g., React, Node, SQL" style={{ borderRadius: "10px" }} />
//                 </div>

//                 <div className="col-md-6">
//                   <label className="form-label fw-bold small" style={{ color: "#0f172a" }}>💼 Total Experience Level</label>
//                   <input className="form-control border-0 py-2 bg-white" name="experience" value={profile.experience} onChange={handleChange} placeholder="e.g., 2 Years, Fresher" style={{ borderRadius: "10px" }} />
//                 </div>

//                 <div className="col-md-6">
//                   <label className="form-label fw-bold small" style={{ color: "#0f172a" }}>🎓 Highest Education Profile</label>
//                   <input className="form-control border-0 py-2 bg-white" name="education" value={profile.education} onChange={handleChange} placeholder="e.g., B.Tech CSE, MBA" style={{ borderRadius: "10px" }} />
//                 </div>

//                 <div className="col-12">
//                   <label className="form-label fw-bold small" style={{ color: "#0f172a" }}>📝 Professional Bio</label>
//                   <textarea className="form-control border-0 py-2 bg-white" rows="3" name="about" value={profile.about} onChange={handleChange} placeholder="Write a short summary about yourself..." style={{ borderRadius: "12px", resize: "none" }} />
//                 </div>
//               </div>

//               <div className="mt-4 pt-2">
//                 {!profileExists ? (
//                   <button className="btn btn-success w-100 fw-bold py-2 shadow" onClick={handleSubmit} disabled={isPicUploading || isResumeUploading} style={{ borderRadius: "12px", background: "#16a34a", border: "none" }}>
//                     {isPicUploading || isResumeUploading ? "Waiting for Files... ⏳" : "💾 Save & Initialize Profile"}
//                   </button>
//                 ) : (
//                   <button className="btn btn-primary w-100 fw-bold py-2 shadow" onClick={handleUpdate} disabled={isPicUploading || isResumeUploading} style={{ borderRadius: "12px", background: "#2563eb", border: "none" }}>
//                     {isPicUploading || isResumeUploading ? "Waiting for Files... ⏳" : "✏️ Apply Profile Updates"}
//                   </button>
//                 )}
//               </div>

//             </div>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default JobSeekerProfile;


import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Jobseekerprofile.css";
import api from "./axios";

const JobSeekerProfile = () => {
  const navigate = useNavigate();

  const [picUrl, setPicUrl] = useState("");
  const [resumeUrl, setResumeUrl] = useState("");
  const [email, setEmail] = useState("");
  const [profileExists, setProfileExists] = useState(false);
  const [isPicUploading, setIsPicUploading] = useState(false);
  const [isResumeUploading, setIsResumeUploading] = useState(false);
  const [token, setToken] = useState("");

  const [profile, setProfile] = useState({
    name: "",
    contactNo: "",
    location: "",
    skills: "",
    experience: "",
    education: "",
    about: "",
  });

  const [completion, setCompletion] = useState(0);

  // ---------------- AUTH CHECK ----------------
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user"));

    if (!storedToken || !user) {
      navigate("/login");
      return;
    }

    if (user.role !== "jobseeker") {
      alert("Access denied ❌");
      navigate("/");
      return;
    }

    setToken(storedToken);
    setEmail(user.email);

    setProfile((prev) => ({
      ...prev,
      name: user.name || "",
      contactNo: user.contactNo || "",
    }));

    api.defaults.headers.common["Authorization"] = `Bearer ${storedToken}`;
  }, [navigate]);

  // ---------------- COMPLETION CALC ----------------
  const calculateCompletion = (data) => {
    let filled = 0;
    const total = 7;

    if (data.name) filled++;
    if (data.contactNo) filled++;
    if (data.location) filled++;
    if (data.skills) filled++;
    if (data.experience) filled++;
    if (data.education) filled++;
    if (data.about) filled++;

    setCompletion(Math.round((filled / total) * 100));
  };

  // ---------------- FETCH PROFILE ----------------
  const fetchProfile = useCallback(async () => {
    try {
      const res = await api.get("/getprofile");

      if (res.data.profile) {
        const data = res.data.profile;
        setProfileExists(true);

        const formatted = {
          ...data,
          name: data.name || profile.name,
          contactNo: data.contactNo || profile.contactNo,
        };
        setProfile(formatted);
        setPicUrl(data.pic || "");
        setResumeUrl(data.resume || "");
        calculateCompletion(formatted);
      } else {
        setProfileExists(false);
      }
    } catch (err) {
      console.log("No profile found");
      setProfileExists(false);
    }
  }, [profile.name, profile.contactNo]);

  // ---------------- LOAD PROFILE ----------------
  useEffect(() => {
    if (email) {
      fetchProfile();
    }
  }, [email, fetchProfile]);

  // ---------------- HANDLE INPUT ----------------
  const handleChange = (e) => {
    const updated = { ...profile, [e.target.name]: e.target.value };
    setProfile(updated);
    calculateCompletion(updated);
  };

  // ---------------- DIRECT CLOUDINARY UPLOAD PIC ----------------
  const handlePicChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      setIsPicUploading(true);
      const data = new FormData();
      data.append("file", file);
      data.append("upload_preset", "smarthire");

      const res = await fetch(
        "https://api.cloudinary.com/v1_1/dfaqnneo0/image/upload",
        { method: "POST", body: data }
      );

      const result = await res.json();
      if (result.secure_url) {
        setPicUrl(result.secure_url);
        alert("Profile Picture Uploaded Successfully! 📸");
      } else {
        alert("Upload preset error or Cloudinary configuration missing!");
      }
    } catch (err) {
      console.error("Picture upload failed", err);
      alert("Image uploading failed. Please check internet connection.");
    } finally {
      setIsPicUploading(false);
    }
  };

  // ---------------- DIRECT CLOUDINARY UPLOAD RESUME ----------------
  const handleResumeChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      setIsResumeUploading(true);
      const data = new FormData();
      data.append("file", file);
      data.append("upload_preset", "smarthire");

      const res = await fetch(
        "https://api.cloudinary.com/v1_1/dfaqnneo0/auto/upload",
        { method: "POST", body: data }
      );

      const result = await res.json();
      if (result.secure_url) {
        setResumeUrl(result.secure_url);
        alert("Resume Uploaded Successfully! 📄");
      } else {
        alert("Upload preset 'smarthire' rejected the payload.");
      }
    } catch (err) {
      console.error("Resume upload failed", err);
      alert("Resume uploading failed. Please try again.");
    } finally {
      setIsResumeUploading(false);
    }
  };

  // ---------------- CREATE PROFILE ----------------
  const handleSubmit = async () => {
    if (!profile.name) return alert("Name required");
    if (!picUrl || !resumeUrl) return alert("Please wait for Pic and Resume to upload completely ⏳");

    try {
      const res = await api.post("/createprofile", {
        ...profile,
        email,
        pic: picUrl,
        resume: resumeUrl,
      }, {
        headers: { Authorization: `Bearer ${token || localStorage.getItem("token")}` }
      });

      alert(res.data.message);
      navigate("/my-profile"); // Is route ko apne actual 'View Profile' ke passpath se badlein
    } catch (err) {
      alert(err.response?.data?.message || "Error creating profile");
    }
  };

  // ---------------- UPDATE PROFILE ----------------
  const handleUpdate = async () => {
    if (!profile.name) return alert("Name required");

    try {
      const res = await api.put("/updateprofile", {
        ...profile,
        pic: picUrl,
        resume: resumeUrl,
      }, {
        headers: { Authorization: `Bearer ${token || localStorage.getItem("token")}` }
      });

      alert(res.data.message);
      navigate("/my-profile"); // Dashboard view node sync path redirect link
    } catch (err) {
      alert(err.response?.data?.message || "Update failed");
    }
  };

  return (
    <div 
      style={{ 
        minHeight: "100vh", 
        background: "linear-gradient(135deg, #4f7cc3 0%, #3b5274 35%, #583d5c 65%, #c084fc 85%, #f472b6 100%)",
        padding: "40px 0"
      }}
    >
      <div className="container py-4">
        <div className="row g-4 align-items-stretch">
          
          {/* LEFT PANEL: PROFILE SCORE & AVATAR */}
          <div className="col-lg-4">
            <div 
              className="card border-0 shadow-lg p-4 text-center h-100"
              style={{ 
                borderRadius: "24px", 
                background: "rgba(255, 255, 255, 0.25)", 
                border: "1px solid rgba(255, 255, 255, 0.3)",
                backdropFilter: "blur(20px)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between"
              }}
            >
              <div>
                <h4 className="fw-bold text-black mb-3">Identity Overview</h4>
                
                <div className="position-relative my-4 d-inline-block">
                  <img
                    src={picUrl || "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"}
                    alt="profile avatar"
                    className="rounded-circle img-thumbnail shadow-sm"
                    style={{ width: "130px", height: "130px", objectFit: "cover", borderColor: "rgba(255,255,255,0.6)" }}
                  />
                  {isPicUploading && (
                    <div className="position-absolute top-50 start-50 translate-middle badge bg-dark opacity-75 p-2">
                      Uploading...
                    </div>
                  )}
                </div>

                <h3 className="fw-bold mb-1" style={{ color: "#0f172a" }}>{profile.name || "Candidate Name"}</h3>
                <p className="badge bg-dark px-3 py-2 rounded-pill" style={{ fontSize: "12px" }}>{email}</p>
                <p className="fw-semibold text-black mt-1">📞 {profile.contactNo || "No Phone Connected"}</p>
              </div>

              <div className="mt-4 pt-3 border-top border-white-50">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="fw-bold text-black" style={{ fontSize: "14px" }}>Profile Score</span>
                  <span className="fw-extrabold text-black" style={{ fontSize: "16px" }}>{completion}%</span>
                </div>
                <div className="progress shadow-inner" style={{ height: "12px", borderRadius: "10px", background: "rgba(15,23,42,0.15)" }}>
                  <div
                    className="progress-bar progress-bar-striped progress-bar-animated bg-success"
                    role="progressbar"
                    style={{ width: `${completion}%`, borderRadius: "10px" }}
                  />
                </div>
                <p className="text-black small mt-2 mb-0">Fill all inputs to secure corporate visibility</p>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL: CORE FORM DATA */}
          <div className="col-lg-8">
            <div 
              className="card border-0 shadow-lg p-4 h-100"
              style={{ 
                borderRadius: "24px", 
                background: "rgba(255, 255, 255, 0.22)", 
                border: "1px solid rgba(255, 255, 255, 0.28)",
                backdropFilter: "blur(18px)"
              }}
            >
              <h3 className="fw-bold text-black mb-1">Professional Portfolio</h3>
              <p className="text-black mb-4" style={{ fontSize: "14px" }}>Update parameters to sync with server channels.</p>
              
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label fw-bold small" style={{ color: "#0f172a" }}>Full Name</label>
                  <input className="form-control border-0 py-2 bg-white-50 text-muted" name="name" value={profile.name} readOnly style={{ borderRadius: "10px" }} />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-bold small" style={{ color: "#0f172a" }}>Contact No</label>
                  <input className="form-control border-0 py-2 bg-white-50 text-muted" name="contactNo" value={profile.contactNo} readOnly style={{ borderRadius: "10px" }} />
                </div>

                {/* PIC UPLOAD */}
                <div className="col-md-6">
                  <label className="form-label fw-bold small" style={{ color: "#0f172a" }}>
                    📸 {isPicUploading ? "Uploading Avatar... ⏳" : "Change Profile Picture"}
                  </label>
                  <input type="file" accept="image/*" className="form-control border-0 bg-white" onChange={handlePicChange} disabled={isPicUploading} style={{ borderRadius: "10px" }} />
                  {picUrl && <div className="text-dark fw-bold small mt-1">✓ Avatar Cloud Link Ready</div>}
                </div>

                {/* RESUME UPLOAD */}
                <div className="col-md-6">
                  <label className="form-label fw-bold small" style={{ color: "#0f172a" }}>
                    📄 {isResumeUploading ? "Uploading Resume... ⏳" : "Sync Resume (PDF/Docs)"}
                  </label>
                  <input type="file" accept=".pdf,.doc,.docx" className="form-control border-0 bg-white" onChange={handleResumeChange} disabled={isResumeUploading} style={{ borderRadius: "10px" }} />
                  {resumeUrl && <div className="text-success fw-bold small mt-1">✓ Resume Synced on Cloud Server ✅</div>}
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-bold small" style={{ color: "#0f172a" }}>📍 Target Location</label>
                  <input className="form-control border-0 py-2 bg-white" name="location" value={profile.location} onChange={handleChange} placeholder="e.g., Mumbai, Remote" style={{ borderRadius: "10px" }} />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-bold small" style={{ color: "#0f172a" }}>🚀 Technical Skillsets</label>
                  <input className="form-control border-0 py-2 bg-white" name="skills" value={profile.skills} onChange={handleChange} placeholder="e.g., React, Node, SQL" style={{ borderRadius: "10px" }} />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-bold small" style={{ color: "#0f172a" }}>💼 Total Experience Level</label>
                  <input className="form-control border-0 py-2 bg-white" name="experience" value={profile.experience} onChange={handleChange} placeholder="e.g., 2 Years, Fresher" style={{ borderRadius: "10px" }} />
                </div>

                <div className="col-md-6">
                  <label className="form-label fw-bold small" style={{ color: "#0f172a" }}>🎓 Highest Education Profile</label>
                  <input className="form-control border-0 py-2 bg-white" name="education" value={profile.education} onChange={handleChange} placeholder="e.g., B.Tech CSE, MBA" style={{ borderRadius: "10px" }} />
                </div>

                <div className="col-12">
                  <label className="form-label fw-bold small" style={{ color: "#0f172a" }}>📝 Professional Bio</label>
                  <textarea className="form-control border-0 py-2 bg-white" rows="3" name="about" value={profile.about} onChange={handleChange} placeholder="Write a short summary about yourself..." style={{ borderRadius: "12px", resize: "none" }} />
                </div>
              </div>

              <div className="mt-4 pt-2">
                {!profileExists ? (
                  <button className="btn btn-success w-100 fw-bold py-2 shadow" onClick={handleSubmit} disabled={isPicUploading || isResumeUploading} style={{ borderRadius: "12px", background: "#16a34a", border: "none" }}>
                    {isPicUploading || isResumeUploading ? "Waiting for Files... ⏳" : "💾 Save & Initialize Profile"}
                  </button>
                ) : (
                  <button className="btn btn-primary w-100 fw-bold py-2 shadow" onClick={handleUpdate} disabled={isPicUploading || isResumeUploading} style={{ borderRadius: "12px", background: "#2563eb", border: "none" }}>
                    {isPicUploading || isResumeUploading ? "Waiting for Files... ⏳" : "✏️ Apply Profile Updates"}
                  </button>
                )}
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default JobSeekerProfile;