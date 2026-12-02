"use client";

import { useEffect, useState } from "react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);
  const [percentage, setPercentage] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight || document.body.scrollHeight;
      const winHeight = window.innerHeight;
      const totalScrollable = docHeight - winHeight;

      if (totalScrollable > 0) {
        const scrolled = (scrollY + winHeight);
        let pct = (scrolled / docHeight) * 100;
        if (pct > 100) pct = 100;
        setPercentage(pct);
      }

      if (scrollY > 200) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="scroll-to-top">
      <div>
        <div
          className={`scroll-top-inner ${visible ? "visible" : ""}`}
          onClick={scrollToTop}
          style={{ cursor: "pointer" }}
        >
          <div className="scroll-bar">
            <div className="bar-inner" style={{ width: `${percentage}%` }}></div>
          </div>
          <div className="scroll-bar-text">Go To Top</div>
        </div>
      </div>
    </div>
  );
}
