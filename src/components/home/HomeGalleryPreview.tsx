"use client";

import Link from "next/link";
import { useState } from "react";
import FancyboxModal from "@/components/ui/FancyboxModal";
import FallbackImage from "@/components/ui/FallbackImage";
import { buildImageUrl, type GalleryItem } from "@/lib/uva-api";

interface HomeGalleryPreviewProps {
  items?: GalleryItem[];
}

const fallbackGalleryItems = [
  {
    id: "fallback-1",
    src: "/assets/images/gallery/st1.jpg",
    title: "License Achieved: Celebrating New Drivers",
  },
  {
    id: "fallback-2",
    src: "/assets/images/gallery/st2.jpg",
    title: "License Achieved: Celebrating New Drivers",
  },
  {
    id: "fallback-3",
    src: "/assets/images/gallery/st3.jpg",
    title: "License Achieved: Celebrating New Drivers",
  },
];

export default function HomeGalleryPreview({ items = [] }: HomeGalleryPreviewProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const displayItems =
    items.length > 0
      ? items.slice(0, 3).map((item) => ({
          id: `gallery-${item.galleryId}`,
          src: buildImageUrl(item.imageUrl),
          title: item.title || "License Achieved: Celebrating New Drivers",
        }))
      : fallbackGalleryItems;

  const lightboxImages = displayItems.map((item) => item.src);

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
    setModalOpen(true);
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

      <section className="gallery-section">
        <div className="auto-container">
          <div className="sec-title-two centred">
            <h5>Photo Gallery</h5>
            <h2>Driven to Succeed: Passing Stars of UvaDriving</h2>
          </div>
          <div className="row clearfix">
            {displayItems.map((item, idx) => (
              <div key={item.id} className="col-lg-4 col-md-6 col-sm-12 gallery-block">
                <div className="gallery-block-one">
                  <div className="inner-box">
                    <figure className="image-box">
                      <FallbackImage
                        src={item.src}
                        fallbackSrc={`/assets/images/gallery/st${(idx % 3) + 1}.jpg`}
                        alt={item.title}
                        width={370}
                        height={270}
                        style={{ width: "100%", height: "270px", objectFit: "cover" }}
                      />
                    </figure>
                    <div className="text">
                      <h4>
                        <Link href="/happy-clients">{item.title}</Link>
                      </h4>
                    </div>
                    <ul className="list clearfix">
                      <li>
                        <a
                          href={item.src}
                          className="lightbox-image"
                          aria-label={`View ${item.title} in Lightbox`}
                          onClick={(e) => {
                            e.preventDefault();
                            openLightbox(idx);
                          }}
                        >
                          <i className="flaticon-crossed-arrows"></i>
                        </a>
                      </li>
                      <li>
                        <Link href="/happy-clients" aria-label="View Happy Clients">
                          <i className="flaticon-share-1"></i>
                        </Link>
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
