"use client";

import Script from "next/script";
import { useEffect } from "react";

declare global {
  interface Window {
    Elfsight?: {
      init?: () => void;
    };
  }
}

export default function ElfsightReviews() {
  useEffect(() => {
    if (typeof window !== "undefined" && window.Elfsight && typeof window.Elfsight.init === "function") {
      try {
        window.Elfsight.init();
      } catch (e) {
        console.warn("Elfsight init:", e);
      }
    }
  }, []);

  return (
    <>
      <Script src="https://static.elfsight.com/platform/platform.js" strategy="lazyOnload" />
      <section className="testimonial-section" style={{ padding: "40px 0" }}>
        <div
          className="bg-layer"
          style={{ backgroundImage: "url(/assets/images/background/testimonial-bg.jpg)" }}
        ></div>
        <div
          className="pattern-layer float-bob-x"
          style={{ backgroundImage: "url(/assets/images/shape/shape-5.png)" }}
        ></div>
        <div className="auto-container">
          <div className="row clearfix" style={{ display: "flex", justifyContent: "center" }}>
            <div
              className="elfsight-app-8793c7e9-8089-43e8-896e-834af0c4bc6a"
              data-elfsight-app-lazy
              suppressHydrationWarning
              style={{ width: "100%" }}
            ></div>
          </div>
        </div>
      </section>
    </>
  );
}
