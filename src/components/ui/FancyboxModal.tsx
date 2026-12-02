"use client";

import { useEffect, useCallback } from "react";
import FallbackImage from "@/components/ui/FallbackImage";

export interface FancyboxModalProps {
  isOpen: boolean;
  initialIndex: number;
  images: string[];
  onClose: () => void;
  onIndexChange?: (newIndex: number) => void;
}

export default function FancyboxModal({
  isOpen,
  initialIndex,
  images,
  onClose,
  onIndexChange,
}: FancyboxModalProps) {
  const currentIndex = initialIndex;

  const handleNext = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      const nextIdx = (currentIndex + 1) % images.length;
      onIndexChange?.(nextIdx);
    },
    [currentIndex, images.length, onIndexChange]
  );

  const handlePrev = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      const prevIdx = (currentIndex - 1 + images.length) % images.length;
      onIndexChange?.(prevIdx);
    },
    [currentIndex, images.length, onIndexChange]
  );

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, handleNext, handlePrev]);

  if (!isOpen || images.length === 0) return null;

  return (
    <div
      className="fancybox-is-open fancybox-can-zoomIn"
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
      {/* Top Toolbar */}
      <div
        style={{
          position: "absolute",
          top: "20px",
          right: "25px",
          display: "flex",
          gap: "15px",
          zIndex: 100000,
        }}
      >
        <span style={{ color: "#ffffff", fontSize: "16px", alignSelf: "center" }}>
          {currentIndex + 1} / {images.length}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          style={{
            background: "transparent",
            border: "none",
            color: "#ffffff",
            fontSize: "28px",
            cursor: "pointer",
            lineHeight: 1,
          }}
        >
          &times;
        </button>
      </div>

      {/* Prev Button */}
      {images.length > 1 && (
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous image"
          style={{
            position: "absolute",
            left: "25px",
            top: "50%",
            transform: "translateY(-50%)",
            background: "rgba(255, 255, 255, 0.15)",
            border: "none",
            color: "#ffffff",
            fontSize: "26px",
            width: "50px",
            height: "50px",
            borderRadius: "50%",
            cursor: "pointer",
            zIndex: 100000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          &#10094;
        </button>
      )}

      {/* Image Container */}
      <div
        style={{
          maxWidth: "90%",
          maxHeight: "85%",
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <FallbackImage
          src={images[currentIndex]}
          alt={`Certificate preview ${currentIndex + 1}`}
          width={1000}
          height={750}
          style={{
            maxWidth: "90vw",
            maxHeight: "85vh",
            objectFit: "contain",
            borderRadius: "4px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
          }}
        />
      </div>

      {/* Next Button */}
      {images.length > 1 && (
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next image"
          style={{
            position: "absolute",
            right: "25px",
            top: "50%",
            transform: "translateY(-50%)",
            background: "rgba(255, 255, 255, 0.15)",
            border: "none",
            color: "#ffffff",
            fontSize: "26px",
            width: "50px",
            height: "50px",
            borderRadius: "50%",
            cursor: "pointer",
            zIndex: 100000,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          &#10095;
        </button>
      )}
    </div>
  );
}
