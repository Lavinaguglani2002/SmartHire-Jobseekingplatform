// import React, { useState, useEffect } from "react";
// import api from "../axios";

// const ApplyButton = ({ jobId, onApplied }) => {
//   const [showForm, setShowForm] = useState(false);

//   const user = JSON.parse(localStorage.getItem("user")) || {};

//   const [formData, setFormData] = useState({
//     name: user?.name || "",
//     email: user?.email || "",
//   });

//   const [resumeFile, setResumeFile] = useState(null);
//   const [resumeUrl, setResumeUrl] = useState("");

//   const token = localStorage.getItem("token");

//   // ---------------- HANDLE INPUT ----------------
//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   // ---------------- UPLOAD RESUME ----------------

// const uploadResume = async (file) => {
//   const formData = new FormData();
//   formData.append("file", file);

//   const token = localStorage.getItem("token");

//   try {
//     const res = await api.post("/upload", formData, {
//       headers: {
//         Authorization: `Bearer ${token}`,
//         "Content-Type": "multipart/form-data",
//       },
//     });

//     console.log("UPLOAD:", res.data);

//     if (res.data.url) {
//       setResumeUrl(res.data.url);
//     } else {
//       alert("Upload failed ❌");
//     }
//   } catch (err) {
//     console.log(err);
//     alert(err.response?.data?.message || "Upload error ❌");
//   }
// };

//   useEffect(() => {
//     if (resumeFile) uploadResume(resumeFile);
//   }, [resumeFile]);

//   // ---------------- SUBMIT ----------------
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!resumeUrl) return alert("Upload resume first");

//     try {
//       await api.post(
//         `/applyjob/${jobId}`,
//         {
//           ...formData,
//           resume: resumeUrl,
//         },
//         {
//           headers: { Authorization: `Bearer ${token}` },
//         }
//       );

//       alert("Application submitted ✅");
//       setShowForm(false);
//       if (onApplied) onApplied();
//     } catch (err) {
//       alert(err.response?.data?.message || "Failed ❌");
//     }
//   };

//   // ---------------- PREVENT SCROLL ----------------
//   useEffect(() => {
//     document.body.style.overflow = showForm ? "hidden" : "auto";
//   }, [showForm]);

//   return (
//     <>
//       {/* APPLY BUTTON */}
//       {!showForm && (
//         <button
//           className="btn w-100"
//           style={{
//             background: "linear-gradient(135deg, #28a745, #20c997)",
//             border: "none",
//             color: "#fff",
//             fontWeight: "600",
//             borderRadius: "8px",
//             padding: "8px",
//           }}
//           onClick={() => setShowForm(true)}
//         >
//           🚀 Apply Now
//         </button>
//       )}

//       {/* MODAL */}
//       {showForm && (
// <div
//   style={{
//     position: "fixed",
//     inset: 0,
//     backgroundColor: "rgba(0,0,0,0.6)",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "flex-start",
//     zIndex: 999999,
//     padding: "20px 10px",
//     overflowY: "auto",
//   }}
// >
// <div
//   className="card shadow-lg"
//   style={{
//     width: "100%",
//     maxWidth: "340px",   // 🔥 fix width
//     borderRadius: "15px",
//     padding: "20px 15px", // 🔥 controlled padding
//     boxSizing: "border-box", // 🔥 IMPORTANT
//   }}
// >
//             <h4
//               className="text-center fw-bold text-primary mb-3"
//               style={{ fontSize: "18px" }}
//             >
//               Apply for Job 🚀
//             </h4>

//             <form onSubmit={handleSubmit}>
//               <div className="mb-3">
//                 <label className="form-label">Full Name</label>
//                 <input
//                   type="text"
//                   className="form-control"
//                   value={formData.name}
//                   readOnly
//                   style={{ borderRadius: "8px" ,    fontSize: "14px",
//     padding: "8px",
//     width: "100%",
//     boxSizing: "border-box", // 🔥 ADD THIS
// }}
//                 />
//               </div>

//               <div className="mb-3">
//                 <label className="form-label">Email</label>
//                 <input
//                   type="email"
//                   className="form-control"
//                   value={formData.email}
//                   readOnly
//                   style={{ borderRadius: "8px" }}
//                 />
//               </div>

//               <div className="mb-3">
//                 <label className="form-label">Upload Resume (PDF)</label>
//                 <input
//                   type="file"
//                   className="form-control"
//                   accept="application/pdf"
//                   onChange={(e) => setResumeFile(e.target.files[0])}
//                   style={{ borderRadius: "8px",    fontSize: "13px",
//     padding: "6px",
//     width: "100%",
//  }}
//                   required
//                 />
// {resumeUrl && (
//   <>
//     <p className="text-success small mt-1">
//       Resume uploaded ✅
//     </p>

//     {/* 🔥 PREVIEW FIX */}
//     <div className="mt-3">
//       <p className="fw-bold" style={{ fontSize: "14px" }}>
//         Resume Preview 👇
//       </p>

//       {(() => {
//         // Agar URL me .pdf end me nahi hai, toh dynamic append lagao bypass karne ke liye
//         const cleanedUrl = resumeUrl.endsWith(".pdf") ? resumeUrl : `${resumeUrl}.pdf`;
//         const googleDocsViewerUrl = `https://docs.google.com/gview?url=${encodeURIComponent(cleanedUrl)}&embedded=true`;
        
//         return (
//           <iframe
//             src={googleDocsViewerUrl}
//             width="100%"
//             height="250px"
//             title="Resume Preview"
//             style={{ borderRadius: "8px", border: "1px solid #ddd" }}
//           ></iframe>
//         );
//       })()}

//       <a
//         href={resumeUrl}
//         target="_blank"
//         rel="noreferrer"
//         className="d-block mt-2 text-primary"
//         style={{ fontSize: "13px" }}
//       >
//         Open Full Resume
//       </a>
//     </div>
//   </>
// )}
//               </div>

//               <div className="d-grid gap-2 mt-3">
//                 <button
//                   type="submit"
//                   className="btn"
//                   style={{
//                     background:
//                       "linear-gradient(135deg, #007bff, #6610f2)",
//                     color: "#fff",
//                     borderRadius: "8px",
//                   }}
//                 >
//                   Submit
//                 </button>

//                 <button
//                   type="button"
//                   className="btn btn-light"
//                   onClick={() => setShowForm(false)}
//                   style={{ borderRadius: "8px" }}
//                 >
//                   Cancel
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default ApplyButton;


import React, { useState, useEffect } from "react";
import api from "../axios";

const ApplyButton = ({ jobId, onApplied }) => {
  const [showForm, setShowForm] = useState(false);
  const [isUploading, setIsUploading] = useState(false); // 🔥 Upload loading state

  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
  });

  const [resumeFile, setResumeFile] = useState(null);
  const [resumeUrl, setResumeUrl] = useState("");

  const token = localStorage.getItem("token");

  // ---------------- UPLOAD RESUME ----------------
  const uploadResume = async (file) => {
    setIsUploading(true); // Loader chalu
    const data = new FormData();
    data.append("file", file);

    try {
      const res = await api.post("/upload", data, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      console.log("UPLOAD:", res.data);

      if (res.data.url) {
        setResumeUrl(res.data.url);
      } else {
        alert("Upload failed ❌");
      }
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Upload error ❌");
    } finally {
      setIsUploading(false); // Loader band
    }
  };

  useEffect(() => {
    if (resumeFile) uploadResume(resumeFile);
  }, [resumeFile]);

  // ---------------- SUBMIT ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!resumeUrl) return alert("Upload resume first");

    try {
      await api.post(
        `/applyjob/${jobId}`,
        {
          ...formData,
          resume: resumeUrl,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert("Application submitted ✅");
      setShowForm(false);
      setResumeFile(null);
      setResumeUrl(""); // Reset form state after success
      if (onApplied) onApplied();
    } catch (err) {
      alert(err.response?.data?.message || "Failed ❌");
    }
  };

  // ---------------- PREVENT SCROLL ----------------
  useEffect(() => {
    document.body.style.overflow = showForm ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto"; // Cleanup function
    };
  }, [showForm]);

  return (
    <>
      {/* APPLY BUTTON */}
      {!showForm && (
        <button
          className="btn w-100"
          style={{
            background: "linear-gradient(135deg, #28a745, #20c997)",
            border: "none",
            color: "#fff",
            fontWeight: "600",
            borderRadius: "8px",
            padding: "8px",
          }}
          onClick={() => setShowForm(true)}
        >
          🚀 Apply Now
        </button>
      )}

      {/* MODAL */}
      {showForm && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0,0,0,0.6)",
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-start",
            zIndex: 999999,
            padding: "20px 10px",
            overflowY: "auto",
          }}
        >
          <div
            className="card shadow-lg"
            style={{
              width: "100%",
              maxWidth: "340px",
              borderRadius: "15px",
              padding: "20px 15px",
              boxSizing: "border-box",
            }}
          >
            <h4
              className="text-center fw-bold text-primary mb-3"
              style={{ fontSize: "18px" }}
            >
              Apply for Job 🚀
            </h4>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label small fw-semibold">Full Name</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.name}
                  readOnly
                  style={{
                    borderRadius: "8px",
                    fontSize: "14px",
                    padding: "8px",
                    width: "100%",
                    boxSizing: "border-box",
                    background: "#e9ecef"
                  }}
                />
              </div>

              <div className="mb-3">
                <label className="form-label small fw-semibold">Email</label>
                <input
                  type="email"
                  className="form-control"
                  value={formData.email}
                  readOnly
                  style={{
                    borderRadius: "8px",
                    fontSize: "14px",
                    padding: "8px",
                    width: "100%",
                    boxSizing: "border-box",
                    background: "#e9ecef"
                  }}
                />
              </div>

              <div className="mb-3">
                <label className="form-label small fw-semibold">Upload Resume (PDF)</label>
                <input
                  type="file"
                  className="form-control"
                  accept="application/pdf"
                  onChange={(e) => setResumeFile(e.target.files[0])}
                  style={{
                    borderRadius: "8px",
                    fontSize: "13px",
                    padding: "6px",
                    width: "100%",
                    boxSizing: "border-box"
                  }}
                  required={!resumeUrl}
                />

                {/* Loading Status Indicator */}
                {isUploading && (
                  <div className="text-primary small mt-2 d-flex align-items-center gap-2">
                    <span className="spinner-border spinner-border-sm" role="status"></span>
                    Uploading engine processing PDF...
                  </div>
                )}

                {resumeUrl && !isUploading && (
                  <>
                    <p className="text-success small mt-1 fw-bold">
                      Resume uploaded successfully ✅
                    </p>

                    {/* PREVIEW CONTAINER */}
                    <div className="mt-3">
                      <p className="fw-bold mb-1" style={{ fontSize: "13px" }}>
                        Live Sandbox Preview 👇
                      </p>

                      {(() => {
                        const cleanedUrl = resumeUrl.endsWith(".pdf") ? resumeUrl : `${resumeUrl}.pdf`;
                        const googleDocsViewerUrl = `https://docs.google.com/gview?url=${encodeURIComponent(cleanedUrl)}&embedded=true`;

                        return (
                          <iframe
                            src={googleDocsViewerUrl}
                            width="100%"
                            height="220px"
                            title="Resume Preview Container"
                            style={{ borderRadius: "8px", border: "1px solid #ced4da", background: "#f8f9fa" }}
                          ></iframe>
                        );
                      })()}

                      <a
                        href={resumeUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="d-inline-block mt-2 text-decoration-none fw-bold small text-primary"
                      >
                        🌐 Open Original Cloud Link
                      </a>
                    </div>
                  </>
                )}
              </div>

              <div className="d-grid gap-2 mt-4">
                <button
                  type="submit"
                  className="btn"
                  disabled={isUploading || !resumeUrl}
                  style={{
                    background: "linear-gradient(135deg, #007bff, #6610f2)",
                    color: "#fff",
                    borderRadius: "8px",
                    fontWeight: "600"
                  }}
                >
                  Submit Application
                </button>

                <button
                  type="button"
                  className="btn btn-light"
                  onClick={() => setShowForm(false)}
                  style={{ borderRadius: "8px", border: "1px solid #dee2e6" }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default ApplyButton;