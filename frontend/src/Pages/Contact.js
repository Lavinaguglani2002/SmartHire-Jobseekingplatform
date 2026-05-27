import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useNavigate } from "react-router-dom";

const ContactUs = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #d8b4fe, #a5b4fc, #fbcfe8)",
        minHeight: "100vh",
        color: "#1f2937",
        padding: "40px 0",
      }}
    >
      <div className="container">

        {/* BACK BUTTON */}
        
        {/* HEADER */}
        <div className="text-center mb-4">
          <h2 className="fw-bold text-dark">Contact Us</h2>
          <p style={{ color: "#4b5563" }}>
            We are here to help you. Let’s connect 🚀
          </p>
        </div>

        <div className="row g-3">

          {/* FORM */}
          <div className="col-md-6">
            <div
              style={{
                background: "#f3f4f6",
                padding: "25px",
                borderRadius: "20px",
                boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
              }}
            >
              <h4 className="text-primary mb-3">📩 Get in Touch</h4>

              <form action="https://formspree.io/f/mgvarzkg" method="POST">

                <div className="mb-2">
                  <label className="form-label">Name</label>
                  <input
                    name="name"
                    type="text"
                    className="form-control"
                    placeholder="Enter your name"
                    style={{
                      background: "#e5e7eb",
                      borderRadius: "12px",
                    }}
                    required
                  />
                </div>

                <div className="mb-2">
                  <label className="form-label">Email</label>
                  <input
                    name="email"
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                    style={{
                      background: "#e5e7eb",
                      borderRadius: "12px",
                    }}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Message</label>
                  <textarea
                    name="message"
                    rows="3"
                    className="form-control"
                    placeholder="Type your message..."
                    style={{
                      background: "#e5e7eb",
                      borderRadius: "12px",
                    }}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="btn w-100 fw-bold"
                  style={{
                    borderRadius: "15px",
                    background: "linear-gradient(135deg, #6366f1, #f9a8d4)",
                    border: "none",
                    color: "#fff",
                    padding: "12px",
                  }}
                >
                  🚀 Send Message
                </button>
              </form>
            </div>
          </div>

          {/* INFO + MAP */}
          <div className="col-md-6">

            {/* INFO */}
            <div
              style={{
                background: "#f3f4f6",
                padding: "25px",
                borderRadius: "20px",
                boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
                marginBottom: "20px",
              }}
            >
              <h4 className="text-success">📍 Contact Info</h4>
              <p>Smart Hire</p>
              <p>📧 support@amdox.in</p>
              <p>📞 +91 98765 43210</p>
            </div>

            {/* MAP */}
            <div
              style={{
                borderRadius: "20px",
                overflow: "hidden",
                boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
              }}
            >
              <iframe
  title="Google Map"
  className="w-100"
  height="400"
  style={{ border: 0 }}
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.916477092294!2d77.67157777387136!3d12.84867098745548!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xab4fd0c8225b3a3d%3A0x609760cef15c7dc0!2sAmdox%20Technologies!5e0!3m2!1sen!2sin!4v1779887569215!5m2!1sen!2sin"
  loading="lazy"
  allowFullScreen
  referrerPolicy="no-referrer-when-downgrade"
></iframe>

            </div>

          </div>
        </div>
      </div>

    </div>
  );
};

export default ContactUs;