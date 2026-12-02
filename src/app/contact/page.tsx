"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    course: "Driving Course",
    message: "",
    hp_comment: "",
  });
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatusMessage(null);

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "contact",
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          course: formData.course,
          message: formData.message,
          hp_comment: formData.hp_comment,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setStatusMessage({
          type: "success",
          text: "Your enquiry has been sent successfully! We will contact you shortly.",
        });
        setFormData({
          name: "",
          phone: "",
          email: "",
          course: "Driving Course",
          message: "",
          hp_comment: "",
        });
      } else {
        setStatusMessage({
          type: "error",
          text: data.message || "Failed to send enquiry. Please call us directly.",
        });
      }
    } catch (err) {
      console.error("Contact submission error:", err);
      setStatusMessage({
        type: "error",
        text: "Network error. Please call +44 7944 221018 directly.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* 1. Page Title */}
      <section className="page-title">
        <div
          className="bg-layer"
          style={{ backgroundImage: "url(/assets/images/background/contactus.jpg)" }}
        ></div>
        <div className="auto-container">
          <div className="content-box">
            <h1>Contact Us</h1>
            <ul className="bread-crumb clearfix">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>Contact</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 2. Contact Section */}
      <section className="contact-section">
        <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-5.png)" }}></div>
        <div className="auto-container">
          <div className="inner-container">
            <div className="row clearfix">
              {/* Left Column Info Box */}
              <div className="col-lg-5 col-md-12 col-sm-12 inner-column">
                <div className="inner-box" style={{ backgroundImage: "url(/assets/images/background/contact1.jpg)" }}>
                  <div className="inner">
                    <div className="single-item">
                      <div className="icon-box">
                        <Image
                          src="/assets/images/icons/icon-53.png"
                          alt="Address"
                          width={48}
                          height={48}
                        />
                      </div>
                      <h4>We are Here</h4>
                      <p>36 Stoneleigh Rd, Carshalton SM5 1JZ, UK</p>
                    </div>
                    <div className="single-item">
                      <div className="icon-box">
                        <Image
                          src="/assets/images/icons/icon-54.png"
                          alt="Phone"
                          width={48}
                          height={48}
                        />
                      </div>
                      <h4>Quick Contact</h4>
                      <p>
                        <a href="tel:+447944221018">+44 7944 221018</a>
                        <br />
                        <a href="mailto:info@uvadrivingcourse.com">info@uvadrivingcourse.com</a>
                      </p>
                    </div>
                    <div className="single-item">
                      <div className="icon-box">
                        <Image
                          src="/assets/images/icons/icon-55.png"
                          alt="Hours"
                          width={48}
                          height={48}
                        />
                      </div>
                      <h4>Off.Hours</h4>
                      <p>
                        Monday - Saturday: 9am to 6.30pm <br />
                        Sunday: Holiday
                      </p>
                    </div>
                  </div>
                  <ul className="social-links clearfix">
                    <li>
                      <a
                        href="https://www.facebook.com/profile.php?id=61566396158147"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <i className="fab fa-facebook-f"></i>
                      </a>
                    </li>
                    <li>
                      <a href="https://www.instagram.com/uvadriving/" target="_blank" rel="noreferrer">
                        <i className="fab fa-instagram"></i>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Right Column Form */}
              <div className="col-lg-7 col-md-12 col-sm-12 form-column">
                <div className="form-inner">
                  <div className="sec-title light">
                    <h2>Send your enquiry</h2>
                    <p>Complete the enquiry form &amp; we will be in touch as soon as possible.</p>
                  </div>
                  <form id="contactForm" onSubmit={handleSubmit}>
                    {/* Honeypot field */}
                    <input
                      type="text"
                      name="hp_comment"
                      value={formData.hp_comment}
                      onChange={handleChange}
                      style={{ display: "none" }}
                      tabIndex={-1}
                      autoComplete="off"
                    />

                    <div className="row clearfix">
                      <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                        <input
                          type="text"
                          id="from_name"
                          name="name"
                          placeholder="Name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          disabled={loading}
                        />
                      </div>
                      <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                        <input
                          type="text"
                          id="phone_number"
                          name="phone"
                          placeholder="Phone"
                          value={formData.phone}
                          onChange={handleChange}
                          required
                          disabled={loading}
                        />
                      </div>
                      <div className="col-lg-12 col-md-12 col-sm-12 form-group">
                        <input
                          type="email"
                          id="from_email"
                          name="email"
                          placeholder="Email Address"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          disabled={loading}
                        />
                      </div>
                      <div className="col-lg-12 col-md-12 col-sm-12 form-group">
                        <div className="select-box">
                          <select
                            className="wide"
                            id="driving_course"
                            name="course"
                            value={formData.course}
                            onChange={handleChange}
                            disabled={loading}
                          >
                            <option value="Driving Course">Driving Course</option>
                            <option value="Driving License">Driving License</option>
                            <option value="Insurance">Insurance</option>
                            <option value="Road Safety Guide">Road Safety Guide</option>
                          </select>
                        </div>
                      </div>
                      <div className="col-lg-12 col-md-12 col-sm-12 form-group">
                        <textarea
                          name="message"
                          id="message"
                          placeholder="Message"
                          value={formData.message}
                          onChange={handleChange}
                          disabled={loading}
                        ></textarea>
                      </div>
                      <div className="col-lg-12 col-md-12 col-sm-12 form-group message-btn">
                        <button type="submit" className="theme-btn btn-two" disabled={loading}>
                          {loading ? "Sending..." : "Send Request"}
                        </button>
                      </div>
                    </div>

                    {statusMessage && (
                      <div
                        style={{
                          marginTop: "16px",
                          padding: "10px 15px",
                          borderRadius: "4px",
                          fontSize: "15px",
                          fontWeight: 500,
                          backgroundColor: statusMessage.type === "success" ? "#d4edda" : "#f8d7da",
                          color: statusMessage.type === "success" ? "#155724" : "#721c24",
                        }}
                      >
                        {statusMessage.text}
                      </div>
                    )}
                  </form>
                </div>
              </div>
            </div>

            {/* Lower Box Map Link */}
            <div
              className="lower-box centred"
              style={{ backgroundImage: "url(/assets/images/shape/shape-100.png)" }}
            >
              <h5>
                <a href="https://maps.app.goo.gl/QGJQRvLuzHKUy5uC8" target="_blank" rel="noreferrer">
                  Click here to view us on map
                </a>
              </h5>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
