"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState, useCallback } from "react";

interface SlideData {
  title: React.ReactNode;
  subtitle: string;
  btnText: string;
  btnHref: string;
  imgSrc: string;
  imgClass?: string;
}

const slides: SlideData[] = [
  {
    title: (
      <>
        Fast Track <br />
        Driving Lessons
      </>
    ),
    subtitle: "Accelerate Your Skills, Fast-Track Your Confidence on the Road!",
    btnText: "Read More",
    btnHref: "/services",
    imgSrc: "/assets/images/banner/homebanner1.jpg",
    imgClass: "overlay-layer",
  },
  {
    title: (
      <>
        Need Car <br />
        For Driving Test?
      </>
    ),
    subtitle: "Your Test, Our Wheels – Drive Your Success with Confidence!",
    btnText: "Test Vehicle",
    btnHref: "/services",
    imgSrc: "/assets/images/banner/homebanner2.jpg",
    imgClass: "overlay-laye-2",
  },
  {
    title: (
      <>
        Steering in <br />
        Right Direction
      </>
    ),
    subtitle: "Steering in the Right Direction: Where Skills and Confidence Meet the Open Road!",
    btnText: "Read More",
    btnHref: "/services",
    imgSrc: "/assets/images/banner/homebanner3.jpg",
  },
];

export default function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  return (
    <section className="banner-section">
      <div className="banner-carousel owl-theme owl-carousel owl-nav-none" style={{ position: "relative" }}>
        {slides.map((slide, index) => {
          const isActive = index === currentSlide;
          return (
            <div
              key={index}
              className={`slide-item ${isActive ? "active active-slide" : ""}`}
              style={{
                display: isActive ? "block" : "none",
                opacity: isActive ? 1 : 0,
                transition: "opacity 0.6s ease-in-out",
              }}
            >
              <div className="shape">
                <div
                  className="shape-1"
                  style={{ backgroundImage: "url(/assets/images/shape/shape-31.png)" }}
                ></div>
                <div
                  className="shape-2"
                  style={{ backgroundImage: "url(/assets/images/shape/shape-3.png)" }}
                ></div>
                <div
                  className="shape-3"
                  style={{ backgroundImage: "url(/assets/images/shape/shape-32.png)" }}
                ></div>
                <div
                  className="shape-5"
                  style={{ backgroundImage: "url(/assets/images/shape/shape-33.png)" }}
                ></div>
                <div
                  className="shape-6"
                  style={{ backgroundImage: "url(/assets/images/shape/shape-7.png)" }}
                ></div>
                <div
                  className="shape-7"
                  style={{ backgroundImage: "url(/assets/images/shape/shape-34.png)" }}
                ></div>
                <div
                  className="shape-8"
                  style={{ backgroundImage: "url(/assets/images/shape/shape-35.png)" }}
                ></div>
              </div>

              <div className="curve-text" style={{ position: "relative" }}>
                <div className="icon-box">
                  <Image
                    src="/assets/images/icons/icon-13.png"
                    alt="Icon"
                    width={48}
                    height={48}
                    style={{ width: "auto", height: "auto" }}
                  />
                </div>
                <svg
                  viewBox="0 0 250 250"
                  className="curved-circle-svg"
                  width="226"
                  height="226"
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    pointerEvents: "none",
                  }}
                >
                  <path
                    id={`curvePath-${index}`}
                    d="M 125, 125 m -100, 0 a 100,100 0 1,1 200,0 a 100,100 0 1,1 -200,0"
                    fill="transparent"
                  />
                  <text
                    style={{
                      fontSize: "10.5px",
                      textTransform: "uppercase",
                      letterSpacing: "1.8px",
                      fill: "#121113",
                      fontWeight: 700,
                    }}
                  >
                    <textPath href={`#curvePath-${index}`} startOffset="0%">
                      udrive 24/7 Driving School – because everyone needs it .
                    </textPath>
                  </text>
                </svg>
                <h6>
                  <Link href="/#inquiryForm">Book Now</Link>
                </h6>
              </div>

              <div className="outer-container clearfix">
                <div className="content-inner pull-left">
                  <div className="content-box">
                    <h2>{slide.title}</h2>
                    <p>{slide.subtitle}</p>
                    <div className="btn-box">
                      <Link href={slide.btnHref} className="theme-btn btn-two">
                        {slide.btnText}
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="image-box pull-right">
                  <figure className={`image ${slide.imgClass || ""}`}>
                    <Image
                      src={slide.imgSrc}
                      alt="Hero banner slide"
                      width={860}
                      height={600}
                      priority={index === 0}
                      style={{ width: "auto", height: "auto" }}
                    />
                  </figure>
                </div>
              </div>
            </div>
          );
        })}

        {/* Navigation Arrows */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          style={{
            position: "absolute",
            top: "50%",
            left: "20px",
            transform: "translateY(-50%)",
            zIndex: 11,
            backgroundColor: "rgba(0, 0, 0, 0.4)",
            color: "#fff",
            border: "none",
            borderRadius: "50%",
            width: "44px",
            height: "44px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "18px",
            transition: "background-color 0.3s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(0, 0, 0, 0.7)")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "rgba(0, 0, 0, 0.4)")}
        >
          &#10094;
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          style={{
            position: "absolute",
            top: "50%",
            right: "20px",
            transform: "translateY(-50%)",
            zIndex: 11,
            backgroundColor: "rgba(0, 0, 0, 0.4)",
            color: "#fff",
            border: "none",
            borderRadius: "50%",
            width: "44px",
            height: "44px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "18px",
            transition: "background-color 0.3s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(0, 0, 0, 0.7)")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "rgba(0, 0, 0, 0.4)")}
        >
          &#10095;
        </button>

        {/* Carousel Slide Indicators / Dots */}
        <div
          style={{
            position: "absolute",
            bottom: "25px",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            gap: "10px",
            zIndex: 10,
          }}
        >
          {slides.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              style={{
                width: idx === currentSlide ? "28px" : "12px",
                height: "12px",
                borderRadius: "6px",
                border: "none",
                backgroundColor: idx === currentSlide ? "#fee100" : "#ffffff",
                boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                cursor: "pointer",
                transition: "all 0.3s ease",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
