"use client";

import { useState } from "react";

interface HomeQuickCallbackProps {
  passingRate?: number;
}

export default function HomeQuickCallback({ passingRate = 96 }: HomeQuickCallbackProps) {
  const [phone, setPhone] = useState("");
  const [hpComment, setHpComment] = useState("");
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatusMessage(null);

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "callback",
          phone,
          hp_comment: hpComment,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setStatusMessage({
          type: "success",
          text: "Your callback request has been sent successfully!",
        });
        setPhone("");
      } else {
        setStatusMessage({
          type: "error",
          text: data.errors?.phone || data.message || "Failed to send request. Please call us directly.",
        });
      }
    } catch (err) {
      console.error("Callback submission error:", err);
      setStatusMessage({
        type: "error",
        text: "Network error. Please call +44 7944 221018 directly.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="content-box">
      <div className="sec-title">
        <h2>
          {passingRate}% of students <br />
          pass the driving test <br />
          on first try
        </h2>
      </div>
      <p>Check out which of our courses would be most suitable for you.</p>
      <form id="inquiryForm" onSubmit={handleSubmit}>
        {/* Hidden Honeypot Input for anti-bot protection */}
        <input
          type="text"
          name="hp_comment"
          value={hpComment}
          onChange={(e) => setHpComment(e.target.value)}
          style={{ display: "none" }}
          tabIndex={-1}
          autoComplete="off"
        />

        <div className="form-group">
          <input
            type="text"
            name="phone"
            id="PhoneNumber"
            placeholder="Phone Num*"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
            disabled={loading}
          />
          <button type="submit" className="theme-btn btn-two" disabled={loading}>
            {loading ? "Sending..." : "Send Request"}
          </button>
        </div>

        {statusMessage && (
          <div
            style={{
              marginTop: "12px",
              padding: "8px 12px",
              borderRadius: "4px",
              fontSize: "14px",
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
  );
}
