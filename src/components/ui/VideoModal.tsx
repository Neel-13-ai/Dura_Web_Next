"use client";

import { useEffect } from "react";

interface VideoModalProps {
  isOpen: boolean;
  videoUrl: string;
  onClose: () => void;
}

export default function VideoModal({ isOpen, videoUrl, onClose }: VideoModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  let embedUrl = videoUrl;
  if (videoUrl.includes("youtu.be/")) {
    const id = videoUrl.split("youtu.be/")[1]?.split("?")[0];
    embedUrl = `https://www.youtube.com/embed/${id}?autoplay=1`;
  } else if (videoUrl.includes("watch?v=")) {
    const id = videoUrl.split("watch?v=")[1]?.split("&")[0];
    embedUrl = `https://www.youtube.com/embed/${id}?autoplay=1`;
  }

  return (
    <div
      className="fancybox-is-open"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: 99999,
        backgroundColor: "rgba(18, 17, 19, 0.94)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close modal"
        style={{
          position: "absolute",
          top: "20px",
          right: "25px",
          background: "transparent",
          border: "none",
          color: "#ffffff",
          fontSize: "36px",
          cursor: "pointer",
          lineHeight: 1,
          zIndex: 100000,
        }}
      >
        &times;
      </button>

      <div
        style={{
          position: "relative",
          width: "90%",
          maxWidth: "840px",
          aspectRatio: "16 / 9",
          boxShadow: "0 10px 40px rgba(0,0,0,0.7)",
          borderRadius: "6px",
          overflow: "hidden",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <iframe
          src={embedUrl}
          title="Video Player"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}
