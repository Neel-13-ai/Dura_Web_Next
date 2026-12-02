"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

const slides = [
  {
    title: "Our Mission",
    image: "/assets/images/resource/history2.jpg",
    text: "At Uva Driving, our mission is to empower individuals with the knowledge and skills needed to navigate the roads safely. We believe in instilling a strong sense of responsibility and awareness in every driver we train, contributing to a safer driving environment for all.",
  },
  {
    title: "Qualified Instructors",
    image: "/assets/images/resource/history1.jpg",
    text: "Our team of highly qualified and experienced instructors is the backbone of our driving school. Each instructor at Uva Driving Course is certified, patient, and dedicated to ensuring that every student receives personalized attention and guidance throughout their learning journey.",
  },
];

export default function AboutHistorySlider() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = (e: React.MouseEvent) => {
    e.preventDefault();
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault();
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="bx-wrapper" style={{ maxWidth: "100%", margin: "0 auto", position: "relative" }}>
      <div className="bx-viewport" style={{ width: "100%", overflow: "hidden", position: "relative" }}>
        <div className="history-slide">
          {slides.map((slide, idx) => (
            <div
              key={idx}
              className="single-item"
              style={{
                display: idx === activeSlide ? "block" : "none",
                opacity: idx === activeSlide ? 1 : 0,
                transition: "opacity 600ms ease-in-out",
              }}
            >
              <figure className="image-box">
                <Image
                  src={slide.image}
                  alt={slide.title}
                  width={270}
                  height={200}
                  style={{ width: "auto", height: "auto" }}
                />
              </figure>
              <div className="inner">
                <h4>{slide.title}</h4>
                <p>{slide.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="bx-controls bx-has-controls-direction">
        <div className="bx-controls-direction">
          <a
            href="#prev"
            className="bx-prev"
            onClick={handlePrev}
            aria-label="Previous history slide"
          ></a>
          <a
            href="#next"
            className="bx-next"
            onClick={handleNext}
            aria-label="Next history slide"
          ></a>
        </div>
      </div>
    </div>
  );
}
