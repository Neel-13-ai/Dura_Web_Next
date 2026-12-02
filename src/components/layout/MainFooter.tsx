import Link from "next/link";
import Image from "next/image";
import FooterGalleryWidget, { type FooterGalleryImage } from "@/components/layout/FooterGalleryWidget";
import { buildImageUrl, fetchGallery } from "@/lib/uva-api";

const staticGalleryFallbacks = [
  "/assets/images/resource/gallery1.jpg",
  "/assets/images/resource/gallery2.jpg",
  "/assets/images/resource/gallery3.jpg",
  "/assets/images/resource/gallery4.jpg",
  "/assets/images/resource/gallery5.jpg",
  "/assets/images/resource/gallery6.jpg",
  "/assets/images/resource/gallery7.jpg",
  "/assets/images/resource/gallery8.jpg",
  "/assets/images/resource/gallery9.jpg",
];

export default async function MainFooter() {
  const apiGallery = await fetchGallery();
  const galleryImages: FooterGalleryImage[] =
    apiGallery.length > 0
      ? apiGallery.slice(0, 9).map((item, idx) => ({
          src: buildImageUrl(item.imageUrl),
          fallback: staticGalleryFallbacks[idx % staticGalleryFallbacks.length],
          alt: item.title || `Gallery image ${idx + 1}`,
        }))
      : staticGalleryFallbacks.map((src, idx) => ({
          src,
          fallback: src,
          alt: `Gallery image ${idx + 1}`,
        }));

  return (
    <footer className="main-footer">
      <div className="footer-top">
        <div className="auto-container">
          <div className="row clearfix">
            <div className="col-lg-3 col-md-6 col-sm-12 footer-column">
              <div className="footer-widget logo-widget">
                <figure className="footer-logo">
                  <Link href="/">
                    <Image
                      src="/assets/images/UVA DRIVING.png"
                      alt="Uva Driving Course"
                      width={171}
                      height={51}
                      style={{ width: "auto", height: "auto" }}
                    />
                  </Link>
                </figure>
                <h4>Practice make you perfect</h4>
                <h4>Teach driving with proper rules &amp; regulations.</h4>
                <ul className="list clearfix">
                  <li>
                    <Link href="/">Branches</Link>
                  </li>
                  <li>
                    <Link href="/happy-clients">Certifications</Link>
                  </li>
                </ul>
                <div className="copyright">
                  <p>
                    Copyrights <span>&copy; 2024 <Link href="/">Uva Driving Course</Link>.</span> All <br />
                    Rights Reserved.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-12 footer-column">
              <div className="footer-widget links-widget ml_40">
                <div className="widget-title">
                  <h4>Our Company</h4>
                </div>
                <div className="widget-content">
                  <ul className="links-list clearfix">
                    <li>
                      <Link href="/about">About Us</Link>
                    </li>
                    <li>
                      <a href="https://online.uvadrivingcourse.com" target="_blank" rel="noreferrer">
                        Courses
                      </a>
                    </li>
                    <li>
                      <Link href="/services">Services</Link>
                    </li>
                    <li>
                      <Link href="/about">Why Choose Us</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-12 footer-column">
              <div className="footer-widget links-widget">
                <div className="widget-title">
                  <h4>Essential Links</h4>
                </div>
                <div className="widget-content">
                  <ul className="links-list clearfix">
                    <li>
                      <Link href="/#inquiryForm">Book Now</Link>
                    </li>
                    <li>
                      <Link href="/happy-clients">Testimonials</Link>
                    </li>
                    <li>
                      <Link href="/#pricing">Pricing Plan</Link>
                    </li>
                    <li>
                      <Link href="/contact">Get In Touch</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-12 footer-column">
              <div className="footer-widget gallery-widget">
                <div className="widget-title">
                  <h4>Gallery Images</h4>
                </div>
                <div className="widget-content">
                  <FooterGalleryWidget images={galleryImages} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="auto-container"></div>
      </div>
    </footer>
  );
}
