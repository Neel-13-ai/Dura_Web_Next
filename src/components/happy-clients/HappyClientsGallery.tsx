"use client";

import { useState } from "react";
import FancyboxModal from "@/components/ui/FancyboxModal";
import FallbackImage from "@/components/ui/FallbackImage";
import { buildImageUrl, type StudentItem } from "@/lib/uva-api";

interface HappyClientsGalleryProps {
  students: StudentItem[];
}

const fallbackStudents = [
  { id: "fb-1", name: "Passing Star 1", description: "License Achieved: Celebrating New Drivers", src: "/assets/images/gallery/st1.jpg" },
  { id: "fb-2", name: "Passing Star 2", description: "License Achieved: Celebrating New Drivers", src: "/assets/images/gallery/st2.jpg" },
  { id: "fb-3", name: "Passing Star 3", description: "License Achieved: Celebrating New Drivers", src: "/assets/images/gallery/st3.jpg" },
  { id: "fb-4", name: "Passing Star 4", description: "License Achieved: Celebrating New Drivers", src: "/assets/images/gallery/st4.jpg" },
  { id: "fb-5", name: "Passing Star 5", description: "License Achieved: Celebrating New Drivers", src: "/assets/images/gallery/st5.jpg" },
  { id: "fb-6", name: "Passing Star 6", description: "License Achieved: Celebrating New Drivers", src: "/assets/images/gallery/st6.jpg" },
];

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export default function HappyClientsGallery({ students }: HappyClientsGalleryProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  // Prioritize live API data in displayOrder; only use static fallback if API returns nothing
  const cards =
    students.length > 0
      ? students.map((student) => ({
          id: `student-${student.studentId}`,
          name: student.studentName,
          description: student.description || "License Achieved: Celebrating New Drivers",
          src: buildImageUrl(student.photoUrl),
        }))
      : fallbackStudents;

  const lightboxImages = cards.map((c) => c.src).filter((src) => Boolean(src));

  const openLightboxForSrc = (src: string) => {
    const idx = lightboxImages.indexOf(src);
    if (idx !== -1) {
      setSelectedIndex(idx);
      setModalOpen(true);
    }
  };

  const handleShare = (e: React.MouseEvent) => {
    e.preventDefault();
    if (navigator.share) {
      navigator
        .share({
          title: "Uva Driving Passing Stars",
          url: window.location.href,
        })
        .catch(() => {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      alert("Page link copied to clipboard!");
    }
  };

  return (
    <>
      <FancyboxModal
        isOpen={modalOpen}
        initialIndex={selectedIndex}
        images={lightboxImages}
        onClose={() => setModalOpen(false)}
        onIndexChange={(newIdx) => setSelectedIndex(newIdx)}
      />

      {/* Happy Clients (Students API) */}
      <section className="gallery-section">
        <div className="auto-container">
          <div className="sec-title-two centred">
            <h5>Happy Clients</h5>
            <h2>Driven to Succeed: Passing Stars of UvaDriving</h2>
          </div>

          <div className="row clearfix">
            {cards.map((card) => (
              <div key={card.id} className="col-lg-4 col-md-6 col-sm-12 gallery-block">
                <div className="gallery-block-one">
                  <div className="inner-box">
                    <figure className="image-box">
                      {card.src ? (
                        <FallbackImage
                          src={card.src}
                          fallbackSrc="/assets/images/gallery/st1.jpg"
                          alt={card.name}
                          width={370}
                          height={270}
                          style={{ width: "100%", height: "270px", objectFit: "cover" }}
                        />
                      ) : (
                        <div
                          style={{
                            width: "100%",
                            height: "270px",
                            background: "linear-gradient(135deg, #1b1a1d 0%, #2d2c31 100%)",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#ffffff",
                            padding: "20px",
                            textAlign: "center",
                          }}
                        >
                          <div
                            style={{
                              width: "68px",
                              height: "68px",
                              borderRadius: "50%",
                              background: "#fe7b26",
                              color: "#ffffff",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: "24px",
                              fontWeight: 600,
                              marginBottom: "14px",
                            }}
                          >
                            {getInitials(card.name) || <i className="far fa-user"></i>}
                          </div>
                          <h5 style={{ color: "#ffffff", fontSize: "18px", fontWeight: 600, marginBottom: "6px" }}>
                            {card.name}
                          </h5>
                          <p style={{ color: "#c3c4c8", fontSize: "14px", margin: 0 }}>{card.description}</p>
                        </div>
                      )}
                    </figure>
                    <div className="text">
                      <h4>
                        <a
                          href={card.src || "#student"}
                          onClick={(e) => {
                            e.preventDefault();
                            if (card.src) openLightboxForSrc(card.src);
                          }}
                        >
                          {card.name}
                        </a>
                      </h4>
                      {card.description && (
                        <p style={{ color: "#ffffff", fontSize: "14px", marginTop: "6px", marginBottom: 0 }}>
                          {card.description}
                        </p>
                      )}
                    </div>
                    <ul className="list clearfix">
                      {card.src && (
                        <li>
                          <a
                            href={card.src}
                            className="lightbox-image"
                            aria-label={`View ${card.name} photo in Lightbox`}
                            onClick={(e) => {
                              e.preventDefault();
                              openLightboxForSrc(card.src);
                            }}
                          >
                            <i className="flaticon-crossed-arrows"></i>
                          </a>
                        </li>
                      )}
                      <li>
                        <a href="#share" onClick={handleShare} aria-label="Share success">
                          <i className="flaticon-share-1"></i>
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
