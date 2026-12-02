"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface SearchPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchPopup({ isOpen, onClose }: SearchPopupProps) {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchTerm.trim().toLowerCase();
    if (!query) return;

    if (query.includes("price") || query.includes("cost") || query.includes("route") || query.includes("morden")) {
      router.push("/#pricing");
    } else if (query.includes("about") || query.includes("instructor") || query.includes("mission") || query.includes("experience")) {
      router.push("/about");
    } else if (query.includes("client") || query.includes("pass") || query.includes("review") || query.includes("certificate") || query.includes("star")) {
      router.push("/happy-clients");
    } else if (query.includes("contact") || query.includes("book") || query.includes("enquir") || query.includes("call") || query.includes("phone")) {
      router.push("/contact");
    } else if (query.includes("guide") || query.includes("road") || query.includes("safety") || query.includes("rule")) {
      router.push("/services/road-safety-guide");
    } else {
      router.push("/services");
    }
    setSearchTerm("");
    onClose();
  };

  return (
    <div id="search-popup" className={`search-popup ${isOpen ? "popup-visible" : ""}`}>
      <div className="popup-inner">
        <div className="upper-box clearfix">
          <figure className="logo-box pull-left">
            <Link href="/" onClick={onClose}>
              <Image
                src="/assets/images/uvadrivinglogo.png"
                alt="Uva Driving Course"
                width={171}
                height={51}
                style={{ width: "auto", height: "auto" }}
              />
            </Link>
          </figure>
          <div className="close-search pull-right" onClick={onClose} style={{ cursor: "pointer" }}>
            <span className="far fa-times"></span>
          </div>
        </div>
        <div className="overlay-layer" onClick={onClose}></div>
        <div className="auto-container">
          <div className="search-form">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <fieldset>
                  <input
                    type="search"
                    className="form-control"
                    name="search-input"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Type your keyword and hit"
                    required
                  />
                  <button type="submit">
                    <i className="far fa-search"></i>
                  </button>
                </fieldset>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
