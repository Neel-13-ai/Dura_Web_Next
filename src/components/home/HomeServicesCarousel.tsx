"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useCallback } from "react";

interface ServiceItem {
  title: string;
  href: string;
  iconClass: string;
  image: string;
  description: string;
}

const serviceItems: ServiceItem[] = [
  {
    title: "Driving Course",
    href: "/services",
    iconClass: "flaticon-slippery-road",
    image: "/assets/images/service/service5.jpg",
    description:
      "Comprehensive driving courses tailored for all skill levels. Learn safe driving techniques with experienced instructors, ensuring confidence and proficiency on the road. Enroll today!",
  },
  {
    title: "Driving License",
    href: "/services",
    iconClass: "flaticon-driver-license",
    image: "/assets/images/service/service2.jpg",
    description:
      "Unlock freedom, gain independence, and navigate life's roads confidently. Obtain your driving license, opening doors to new adventures and empowering your journey.",
  },
  {
    title: "Vehicle Insurance",
    href: "/services",
    iconClass: "flaticon-protection",
    image: "/assets/images/service/service1.jpg",
    description:
      "Protect your vehicle and yourself with comprehensive insurance coverage. Drive worry-free, knowing you have the right protection for life's unexpected twists and turns.",
  },
  {
    title: "Road Safety Guide",
    href: "/services/road-safety-guide",
    iconClass: "flaticon-slippery-road",
    image: "/assets/images/service/service4.jpg",
    description:
      "Comprehensive driving courses tailored for all skill levels. Learn safe driving techniques with experienced instructors, ensuring confidence and proficiency on the road. Enroll today!",
  },
  {
    title: "Student Course",
    href: "/services",
    iconClass: "flaticon-driver-license",
    image: "/assets/images/service/service3.jpg",
    description:
      "Unlock freedom, gain independence, and navigate life's roads confidently. Obtain your driving license, opening doors to new adventures and empowering your journey.",
  },
  {
    title: "Instructor Training",
    href: "/services",
    iconClass: "flaticon-protection",
    image: "/assets/images/service/service5.jpg",
    description:
      "Protect your vehicle and yourself with comprehensive insurance coverage. Drive worry-free, knowing you have the right protection for life's unexpected twists and turns.",
  },
];

export default function HomeServicesCarousel() {
  const [currentPage, setCurrentPage] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const totalPages = 2; // 2 slides of 3 items each

  const nextPage = useCallback(() => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  }, [totalPages]);

  const prevPage = useCallback(() => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  }, [totalPages]);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      nextPage();
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, nextPage]);

  const slide1 = serviceItems.slice(0, 3);
  const slide2 = serviceItems.slice(3, 6);
  const slides = [slide1, slide2];

  return (
    <section
      className="service-section"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="auto-container">
        <div className="sec-title centred">
          <h2>Services customized for you</h2>
        </div>

        <div className="three-item-carousel owl-carousel owl-theme owl-loaded">
          {/* Smooth Sliding Carousel Track */}
          <div style={{ overflow: "hidden", width: "100%" }}>
            <div
              style={{
                display: "flex",
                transition: "transform 0.6s cubic-bezier(0.25, 1, 0.5, 1)",
                transform: `translateX(-${currentPage * 100}%)`,
                width: "100%",
              }}
            >
              {slides.map((slide, slideIdx) => (
                <div
                  key={slideIdx}
                  style={{
                    minWidth: "100%",
                    width: "100%",
                    flexShrink: 0,
                  }}
                >
                  <div className="row clearfix">
                    {slide.map((item, idx) => (
                      <div
                        key={idx}
                        className="col-lg-4 col-md-6 col-sm-12 service-block"
                      >
                        <div className="service-block-one">
                          <div className="inner-box">
                            <div className="image-box">
                              <div className="icon-box">
                                <i className={item.iconClass}></i>
                              </div>
                              <figure className="image">
                                <Image
                                  src={item.image}
                                  alt={item.title}
                                  width={370}
                                  height={240}
                                  style={{ width: "100%", height: "auto" }}
                                />
                              </figure>
                            </div>
                            <div className="lower-content">
                              <div className="text">
                                <h4>
                                  <Link href={item.href}>{item.title}</Link>
                                </h4>
                                <p>{item.description}</p>
                              </div>
                              <div className="lower-box">
                                <ul className="arrow-icon clearfix">
                                  <li><i className="flaticon-right-arrow-1"></i></li>
                                  <li><i className="flaticon-right-arrow-1"></i></li>
                                  <li><i className="flaticon-right-arrow-1"></i></li>
                                  <li><i className="flaticon-right-arrow-1"></i></li>
                                  <li><i className="flaticon-right-arrow-1"></i></li>
                                </ul>
                                <div className="link">
                                  <Link href={item.href}>
                                    <i className="flaticon-right-arrow-1"></i>Read More
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Legacy Owl Carousel Pagination Dots (01 / 02) */}
          <div className="owl-dots">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <div
                key={idx}
                className={`owl-dot ${idx === currentPage ? "active" : ""}`}
                onClick={() => setCurrentPage(idx)}
                style={{ cursor: "pointer", display: "inline-block" }}
              >
                <span></span>
              </div>
            ))}
          </div>

          {/* Legacy Owl Carousel Prev / Next Nav Buttons */}
          <div className="owl-nav">
            <button
              type="button"
              className="owl-prev"
              onClick={prevPage}
              aria-label="Previous Slide"
              style={{ background: "none", border: "none", cursor: "pointer", outline: "none" }}
            >
              <span></span>
            </button>
            <button
              type="button"
              className="owl-next"
              onClick={nextPage}
              aria-label="Next Slide"
              style={{ background: "none", border: "none", cursor: "pointer", outline: "none" }}
            >
              <span></span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
