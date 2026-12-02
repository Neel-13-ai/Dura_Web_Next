"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import SearchPopup from "./SearchPopup";

export default function MainHeader() {
  const pathname = usePathname();
  const [isSticky, setIsSticky] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 110) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.classList.add("mobile-menu-visible");
    } else {
      document.body.classList.remove("mobile-menu-visible");
    }
  }, [isMobileMenuOpen]);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Happy Clients", href: "/happy-clients" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  const isCurrent = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Search Popup */}
      <SearchPopup isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* Info Sidebar Widget */}
      <div className={`xs-sidebar-group info-group info-sidebar ${isSidebarOpen ? "isActive" : ""}`}>
        <div className="xs-overlay xs-bg-black" onClick={() => setIsSidebarOpen(false)}></div>
        <div className="xs-overlay xs-overlay-2 xs-bg-black"></div>
        <div className="xs-overlay xs-overlay-3 xs-bg-black"></div>
        <div className="xs-overlay xs-overlay-4 xs-bg-black"></div>
        <div className="xs-overlay xs-overlay-5 xs-bg-black"></div>
        <div className="xs-sidebar-widget">
          <div className="sidebar-widget-container">
            <div className="widget-heading">
              <button
                type="button"
                className="close-side-widget"
                onClick={() => setIsSidebarOpen(false)}
                aria-label="Close sidebar"
                style={{ background: "none", cursor: "pointer" }}
              >
                <i className="fa fa-times"></i>
              </button>
            </div>
            <div className="sidebar-textwidget">
              <div className="sidebar-info-contents">
                <div className="content-inner">
                  <div className="logo">
                    <Link href="/">
                      <Image
                        src="/assets/images/uvadrivinglogo.png"
                        alt="Uva Driving Course"
                        width={171}
                        height={51}
                        style={{ width: "auto", height: "auto" }}
                      />
                    </Link>
                  </div>
                  <div className="content-box">
                    <h4>About Us</h4>
                    <p>
                      At Uva Driving Course, we take pride in a rich history of shaping safe and responsible drivers for
                      more than 5 years. Over the years, we have grown to become a trusted name in London, and our
                      commitment to excellence has remained unwavering.
                    </p>
                    <Link href="/about" className="theme-btn btn-three" onClick={() => setIsSidebarOpen(false)}>
                      About Us
                    </Link>
                  </div>
                  <div className="contact-info">
                    <h4>Contact Info</h4>
                    <ul>
                      <li>36, Stoneleigh Road, SM51JZ, London</li>
                      <li>
                        <a href="tel:+447944221018">+44 7944 221018</a>
                      </li>
                      <li>
                        <a href="mailto:info@uvadrivingcourse.com">info@uvadrivingcourse.com</a>
                      </li>
                    </ul>
                  </div>
                  <ul className="social-box">
                    <li className="facebook">
                      <a
                        href="https://www.facebook.com/people/Uva-Driving-Course/61566396158147"
                        target="_blank"
                        rel="noreferrer"
                        className="fab fa-facebook-f"
                      ></a>
                    </li>
                    <li className="instagram">
                      <a
                        href="https://www.instagram.com/uvadriving/"
                        target="_blank"
                        rel="noreferrer"
                        className="fab fa-instagram"
                      ></a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={`main-header ${isSticky ? "fixed-header" : ""}`}>
        {/* header-top */}
        <div className="header-top">
          <div className="top-inner">
            <div className="single-item">
              <div className="icon">
                <i className="flaticon-alarm"></i>
              </div>
              <h6>
                Training Time:
                <span>
                  Mor Class 6AM to 8PM<i className="flaticon-right-arrow"></i>
                </span>
              </h6>
            </div>
            <div className="single-item">
              <div className="icon">
                <i className="flaticon-location"></i>
              </div>
              <h6>
                We have come closer to you:
                <span>
                  Morden, Wimbledon, Tooting<i className="flaticon-right-arrow"></i>
                </span>
              </h6>
            </div>
            <ul className="share-box clearfix">
              <li>
                <h6>
                  <i className="flaticon-share"></i>Social media:
                </h6>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/people/Uva-Driving-Course/61566396158147"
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

        {/* header-lower */}
        <div className="header-lower">
          <div className="outer-box clearfix">
            <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-1.png)" }}></div>
            <div className="logo-box">
              <figure className="logo">
                <Link href="/">
                  <Image
                    src="/assets/images/uvadrivinglogo.png"
                    alt="Uva Driving Course"
                    width={171}
                    height={51}
                    priority
                    style={{ width: "auto", height: "auto" }}
                  />
                </Link>
              </figure>
            </div>
            <div className="menu-area">
              {/* Mobile Navigation Toggler */}
              <div className="mobile-nav-toggler" onClick={() => setIsMobileMenuOpen(true)}>
                <i className="icon-bar"></i>
                <i className="icon-bar"></i>
                <i className="icon-bar"></i>
              </div>
              <nav className="main-menu navbar-expand-md navbar-light">
                <div className="collapse navbar-collapse show clearfix" id="navbarSupportedContent">
                  <ul className="navigation clearfix">
                    {navLinks.map((item) => (
                      <li key={item.href} className={isCurrent(item.href) ? "current dropdown" : "dropdown"}>
                        <Link href={item.href}>{item.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </nav>
              <div className="menu-right">
                <div
                  className="search-box-outer search-toggler"
                  onClick={() => setIsSearchOpen(true)}
                  style={{ cursor: "pointer" }}
                >
                  <i className="flaticon-search"></i>
                </div>
                <div
                  className="nav-btn nav-toggler navSidebar-button clearfix"
                  onClick={() => setIsSidebarOpen(true)}
                  style={{ cursor: "pointer" }}
                >
                  <div className="bar-box">
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                  </div>
                </div>
                <div className="btn-box">
                  <a
                    href="https://online.uvadrivingcourse.com"
                    target="_blank"
                    rel="noreferrer"
                    className="theme-btn btn-three"
                  >
                    Online Course
                  </a>
                </div>
              </div>
              <div className="support-box">
                <div className="icon">
                  <Image
                    src="/assets/images/icons/icon-12.png"
                    alt="Phone"
                    width={35}
                    height={35}
                    style={{ width: "auto", height: "auto" }}
                  />
                </div>
                <h6>Dial to Drive</h6>
                <h4>
                  <a href="tel:+447944221018">+44 7944 221018</a>
                </h4>
              </div>
            </div>
          </div>
        </div>

        {/* sticky Header */}
        <div className="sticky-header">
          <div className="outer-box">
            <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-1.png)" }}></div>
            <div className="logo-box">
              <figure className="logo">
                <Link href="/">
                  <Image
                    src="/assets/images/uvadrivinglogo.png"
                    alt="Uva Driving Course"
                    width={171}
                    height={51}
                    style={{ width: "auto", height: "auto" }}
                  />
                </Link>
              </figure>
            </div>
            <div className="menu-area clearfix">
              <nav className="main-menu clearfix">
                <ul className="navigation clearfix">
                  {navLinks.map((item) => (
                    <li key={`sticky-${item.href}`} className={isCurrent(item.href) ? "current dropdown" : "dropdown"}>
                      <Link href={item.href}>{item.label}</Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="menu-right">
                <div
                  className="search-box-outer search-toggler"
                  onClick={() => setIsSearchOpen(true)}
                  style={{ cursor: "pointer" }}
                >
                  <i className="flaticon-search"></i>
                </div>
                <div
                  className="nav-btn nav-toggler navSidebar-button clearfix"
                  onClick={() => setIsSidebarOpen(true)}
                  style={{ cursor: "pointer" }}
                >
                  <div className="bar-box">
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                  </div>
                </div>
                <div className="btn-box">
                  <a
                    href="https://online.uvadrivingcourse.com"
                    target="_blank"
                    rel="noreferrer"
                    className="theme-btn btn-three"
                  >
                    Online Course
                  </a>
                </div>
              </div>
              <div className="support-box">
                <div className="icon">
                  <Image
                    src="/assets/images/icons/icon-12.png"
                    alt="Phone"
                    width={35}
                    height={35}
                    style={{ width: "auto", height: "auto" }}
                  />
                </div>
                <h6>Dial to Drive</h6>
                <h4>
                  <a href="tel:+447944221018">+44 7944 221018</a>
                </h4>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className="mobile-menu">
        <div className="menu-backdrop" onClick={closeMobileMenu}></div>
        <div className="close-btn" onClick={closeMobileMenu} style={{ cursor: "pointer" }}>
          <i className="fas fa-times"></i>
        </div>

        <nav className="menu-box">
          <div className="nav-logo">
            <Link href="/" onClick={closeMobileMenu}>
              <Image
                src="/assets/images/uvadrivinglogo.png"
                alt="Uva Driving Course"
                width={171}
                height={51}
                style={{ width: "auto", height: "auto" }}
              />
            </Link>
          </div>
          <div className="menu-outer">
            <ul className="navigation clearfix">
              {navLinks.map((item) => (
                <li key={`mobile-${item.href}`} className={isCurrent(item.href) ? "current dropdown" : "dropdown"}>
                  <Link href={item.href} onClick={closeMobileMenu}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="contact-info">
            <h4>Contact Info</h4>
            <ul>
              <li>36 Stoneleigh Rd, Carshalton SM5 1JZ, UK</li>
              <li>
                <a href="tel:+447944221018">+44 7944 221018</a>
              </li>
              <li>
                <a href="mailto:info@uvadrivingcourse.com">info@uvadrivingcourse.com</a>
              </li>
            </ul>
          </div>
          <div className="social-links">
            <ul className="clearfix">
              <li>
                <a
                  href="https://www.facebook.com/people/Uva-Driving-Course/61566396158147"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="fab fa-facebook-square"></span>
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/uvadriving/" target="_blank" rel="noreferrer">
                  <span className="fab fa-instagram"></span>
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </>
  );
}
