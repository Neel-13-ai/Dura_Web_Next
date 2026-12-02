"use client";

const highlightItems = [
  "Speed Learning Institute",
  "Advanced Driving Techniques",
  "Excellent Drivers Academy",
  "Beyond 5 Star Driving School",
  "One Stop Driving School",
];

export default function HomeHighlightsTicker() {
  // Duplicate array for seamless infinite marquee loop
  const tickerItems = [...highlightItems, ...highlightItems, ...highlightItems];

  return (
    <section className="highlights-section" style={{ overflow: "hidden", padding: "18px 0" }}>
      <div className="outer-container" style={{ overflow: "hidden" }}>
        <div className="highlights-ticker-track">
          {tickerItems.map((item, index) => (
            <div key={index} className="single-item highlights-ticker-item">
              <h4 style={{ margin: 0, whiteSpace: "nowrap" }}>
                <i className="flaticon-right-arrow-2"></i>
                {item}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
