"use client";

import { useEffect, useState } from "react";

export default function Preloader() {
  const [isVisible, setIsVisible] = useState(true);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsFading(true);
      const removeTimer = setTimeout(() => {
        setIsVisible(false);
      }, 500);
      return () => clearTimeout(removeTimer);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className="loader-wrap"
      style={{
        transition: "opacity 0.5s ease-out",
        opacity: isFading ? 0 : 1,
        pointerEvents: isFading ? "none" : "auto",
      }}
    >
      <div className="preloader">
        <div
          className="preloader-close"
          onClick={() => {
            setIsFading(true);
            setTimeout(() => setIsVisible(false), 300);
          }}
        >
          x
        </div>
        <div id="handle-preloader" className="handle-preloader">
          <div className="animation-preloader">
            <div className="spinner"></div>
            <div className="txt-loading">
              <span data-text-preloader="u" className="letters-loading">
                u
              </span>
              <span data-text-preloader="v" className="letters-loading">
                v
              </span>
              <span data-text-preloader="a" className="letters-loading">
                a
              </span>
              <span data-text-preloader="d" className="letters-loading">
                d
              </span>
              <span data-text-preloader="r" className="letters-loading">
                r
              </span>
              <span data-text-preloader="i" className="letters-loading">
                i
              </span>
              <span data-text-preloader="v" className="letters-loading">
                v
              </span>
              <span data-text-preloader="i" className="letters-loading">
                i
              </span>
              <span data-text-preloader="n" className="letters-loading">
                n
              </span>
              <span data-text-preloader="g" className="letters-loading">
                g
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
