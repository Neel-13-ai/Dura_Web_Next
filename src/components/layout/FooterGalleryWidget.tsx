"use client";

import { useState } from "react";
import FancyboxModal from "@/components/ui/FancyboxModal";
import FallbackImage from "@/components/ui/FallbackImage";

export interface FooterGalleryImage {
  src: string;
  fallback: string;
  alt: string;
}

interface FooterGalleryWidgetProps {
  images: FooterGalleryImage[];
}

export default function FooterGalleryWidget({ images }: FooterGalleryWidgetProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const lightboxImages = images.map((img) => img.src);

  return (
    <>
      <FancyboxModal
        isOpen={modalOpen}
        initialIndex={selectedIndex}
        images={lightboxImages}
        onClose={() => setModalOpen(false)}
        onIndexChange={(newIdx) => setSelectedIndex(newIdx)}
      />

      <ul className="image-list clearfix">
        {images.map((img, idx) => (
          <li key={idx}>
            <figure className="image">
              <FallbackImage
                src={img.src}
                fallbackSrc={img.fallback}
                alt={img.alt}
                width={80}
                height={80}
                style={{ width: "80px", height: "80px", objectFit: "cover" }}
              />
              <a
                href={img.src}
                className="view-btn lightbox-image"
                aria-label={`View ${img.alt}`}
                onClick={(e) => {
                  e.preventDefault();
                  setSelectedIndex(idx);
                  setModalOpen(true);
                }}
              >
                <i className="flaticon-magnifier"></i>
              </a>
            </figure>
          </li>
        ))}
      </ul>
    </>
  );
}
