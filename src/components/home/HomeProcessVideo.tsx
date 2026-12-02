"use client";

import Image from "next/image";
import { useState } from "react";
import VideoModal from "@/components/ui/VideoModal";

export default function HomeProcessVideo() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <>
      <div className="image-box">
        <figure className="image">
          <Image
            src="/assets/images/resource/video1.jpg"
            alt="Driving Process"
            width={570}
            height={340}
            style={{ width: "100%", height: "auto" }}
          />
        </figure>
        <div className="video-btn">
          <button
            type="button"
            onClick={() => setIsVideoOpen(true)}
            aria-label="Play video"
            className="lightbox-image"
            style={{
              background: "none",
              border: "none",
              padding: 0,
              cursor: "pointer",
              display: "inline-block",
            }}
          >
            <i className="flaticon-play-button"></i>
          </button>
        </div>
      </div>

      <VideoModal
        isOpen={isVideoOpen}
        videoUrl="https://youtu.be/UVJzAKovnw0"
        onClose={() => setIsVideoOpen(false)}
      />
    </>
  );
}
