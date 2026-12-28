import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import FactCounter from "@/components/common/FactCounter";
import AboutHistorySlider from "@/components/about/AboutHistorySlider";
import { fetchPricing, getSiteStats } from "@/lib/uva-api";

export const metadata: Metadata = {
  title: "About Our Driving School",
  description:
    "Learn about Uva Driving Course in London. Trusted name in Carshalton, Morden, Wimbledon and Tooting with over 5 years of experience shaping safe and responsible drivers.",
};

export default async function AboutPage() {
  const pricingList = await fetchPricing();
  const stats = getSiteStats(pricingList);

  return (
    <>
      {/* 1. Page Title Banner */}
      <section className="page-title">
        <div
          className="bg-layer"
          style={{ backgroundImage: "url(/assets/images/background/pagetitle.jpg)" }}
        ></div>
        <div className="auto-container">
          <div className="content-box">
            <h1>
              About <br />
              Our Driving School
            </h1>
            <ul className="bread-crumb clearfix">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>About</li>
              <li>About Us</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 2. About Style Three */}
      <section className="about-style-three">
        <div className="auto-container">
          <div className="row clearfix">
            <div className="col-lg-6 col-md-12 col-sm-12">
              <div className="image-box">
                <figure className="image">
                  <Image
                    src="/assets/images/resource/about3.jpg"
                    alt="About Uva Driving School"
                    width={570}
                    height={550}
                    style={{ width: "100%", height: "auto" }}
                  />
                </figure>
                <div className="text">
                  <div className="icon-box">
                    <Image
                      src="/assets/images/icons/icon-34.png"
                      alt="Hours icon"
                      width={48}
                      height={48}
                    />
                  </div>
                  <div className="count-outer count-box">
                    <FactCounter end={stats.totalTrainingHours} />
                    <span>k</span>
                  </div>
                  <h4>Total Training Hours</h4>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-12 col-sm-12 content-column">
              <div className="content-box">
                <div className="sec-title">
                  <h2>Uvadriving School has been a pioneer in the field of driving training!..</h2>
                </div>
                <div className="inner-box">
                  <div className="icon-box"></div>
                  <div className="count-outer count-box">
                    {stats.yearsOfExperience < 10 && <span>0</span>}
                    <FactCounter end={stats.yearsOfExperience} />
                    <span>+</span>
                  </div>
                  <h4>Years of Experience</h4>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12 funfact-block">
              <div className="funfact-block-one">
                <div className="inner-box">
                  <div className="icon-box"></div>
                  <div className="count-outer count-box">
                    <FactCounter end={stats.passingRate} />
                    <span>%</span>
                  </div>
                  <h4>1st Time Pass Rate</h4>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12 funfact-block">
              <div className="funfact-block-one">
                <div className="inner-box">
                  <div className="icon-box"></div>
                  <div className="count-outer count-box">
                    <FactCounter end={stats.totalTrainingHours} />
                    <span>k</span>
                  </div>
                  <h4>Total Training Hours</h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. History / Mission Section */}
      <section className="history-section">
        <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-75.png)" }}></div>
        <div className="auto-container">
          <div className="row clearfix">
            <div className="col-lg-6 col-md-12 col-sm-12 content-column">
              <div className="content-box">
                <AboutHistorySlider />
                <div className="btn-box">
                  <Link href="/about" className="theme-btn btn-five">
                    Our Generation
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-12 col-sm-12 image-column">
              <div className="image-inner">
                <figure className="image">
                  <Image
                    src="/assets/images/resource/history3.jpg"
                    alt="History"
                    width={570}
                    height={480}
                    style={{ width: "100%", height: "auto" }}
                  />
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Highlights Section */}
      <section className="highlights-style-two">
        <div
          className="bg-layer"
          style={{ backgroundImage: "url(/assets/images/background/highlightbg.jpg)" }}
        ></div>
        <div className="shape">
          <div className="shape-1" style={{ backgroundImage: "url(/assets/images/shape/shape-41.png)" }}></div>
          <div
            className="shape-2 float-bob-x"
            style={{ backgroundImage: "url(/assets/images/shape/shape-42.png)" }}
          ></div>
        </div>
        <div className="auto-container">
          <div className="sec-title light">
            <h2>Here to help you become a great driver</h2>
            <p>
              Join us for expert training, personalized lessons, and a journey toward safe and confident driving. Let&apos;s
              hit the road together!
            </p>
          </div>
          <div className="row clearfix">
            <div className="col-lg-6 col-md-6 col-sm-12 single-column">
              <div className="single-item">
                <div className="inner">
                  <ul className="icon-list">
                    <li><i className="flaticon-right-arrow-1"></i></li>
                    <li><i className="flaticon-right-arrow-2"></i></li>
                    <li><i className="flaticon-right-arrow-1"></i></li>
                  </ul>
                  <h4>
                    <Link href="/about">Approved Institute</Link>
                  </h4>
                  <p>
                    Your journey to skilled and responsible driving begins with us – your approved institute. Trust in our
                    expertise for a roadworthy education and a confident driving future.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 col-sm-12 single-column">
              <div className="single-item">
                <div className="inner">
                  <ul className="icon-list">
                    <li><i className="flaticon-right-arrow-1"></i></li>
                    <li><i className="flaticon-right-arrow-2"></i></li>
                    <li><i className="flaticon-right-arrow-1"></i></li>
                  </ul>
                  <h4>
                    <Link href="/about">Experienced &amp; Trusted</Link>
                  </h4>
                  <p>
                    Your go-to choice for comprehensive driving education. Learn with confidence from our seasoned
                    instructors. Your journey to safe driving starts here.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 col-sm-12 single-column">
              <div className="single-item">
                <div className="inner">
                  <ul className="icon-list">
                    <li><i className="flaticon-right-arrow-1"></i></li>
                    <li><i className="flaticon-right-arrow-2"></i></li>
                    <li><i className="flaticon-right-arrow-1"></i></li>
                  </ul>
                  <h4>
                    <Link href="/about">Modern Techniques</Link>
                  </h4>
                  <p>
                    Modern Techniques, Timeless Skills. Embrace the future of driving education with our innovative
                    approach. Elevate your driving experience and skills with us.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-6 col-sm-12 single-column">
              <div className="single-item">
                <div className="inner">
                  <ul className="icon-list">
                    <li><i className="flaticon-right-arrow-1"></i></li>
                    <li><i className="flaticon-right-arrow-2"></i></li>
                    <li><i className="flaticon-right-arrow-1"></i></li>
                  </ul>
                  <h4>
                    <Link href="/about">Trained Instructors</Link>
                  </h4>
                  <p>
                    Trained Instructors, Tailored Guidance. Learn from the best for a confident driving experience. Elevate
                    your skills with our expert instructors by your side.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Dedicated Section */}
      <section className="dedicated-section">
        <div className="pattern-layer">
          <div
            className="pattern-1 float-bob-x"
            style={{ backgroundImage: "url(/assets/images/shape/shape-30.png)" }}
          ></div>
          <div
            className="pattern-2 float-bob-x"
            style={{ backgroundImage: "url(/assets/images/shape/shape-30.png)" }}
          ></div>
        </div>
        <div className="auto-container">
          <div className="sec-title centred">
            <h2>
              {" "}
              We have dedicated ourselves to <br />
              the driving world
            </h2>
          </div>
          <div className="inner-content">
            <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-77.png)" }}></div>
            <div className="row clearfix">
              <div className="col-lg-6 col-md-12 col-sm-12 single-column">
                <div className="single-item">
                  <div className="inner-box">
                    <figure className="image-box">
                      <Image
                        src="/assets/images/resource/dedicated1.jpg"
                        alt="Focus On Complete Training"
                        width={570}
                        height={340}
                        style={{ width: "100%", height: "auto" }}
                      />
                    </figure>
                    <div className="content-box">
                      <div className="upper-box">
                        <div className="icon-box">
                          <Image
                            src="/assets/images/icons/icon-36.png"
                            alt="Complete Training Icon"
                            width={48}
                            height={48}
                          />
                        </div>
                        <h4>Focus On Complete Training</h4>
                      </div>
                      <div className="text">
                        <p>
                          Elevate your driving skills with our comprehensive program. From basics to advanced techniques,
                          we guide you towards safe and confident driving
                        </p>
                        <Link href="/services">
                          <i className="flaticon-right-arrow-1"></i>Read More
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6 col-md-12 col-sm-12 single-column">
                <div className="single-item">
                  <div className="inner-box">
                    <figure className="image-box">
                      <Image
                        src="/assets/images/resource/dedicated2.jpg"
                        alt="Network of Institution"
                        width={570}
                        height={340}
                        style={{ width: "100%", height: "auto" }}
                      />
                    </figure>
                    <div className="content-box">
                      <div className="upper-box">
                        <div className="icon-box">
                          <Image
                            src="/assets/images/icons/icon-37.png"
                            alt="Network Icon"
                            width={48}
                            height={48}
                          />
                        </div>
                        <h4>
                          Network of <br /> Institution
                        </h4>
                      </div>
                      <div className="text">
                        <p>
                          Join our network of institutions for a comprehensive driving education. Trust in our expertise
                          to guide you towards confident and responsible driving.
                        </p>
                        <Link href="/services">
                          <i className="flaticon-right-arrow-1"></i>Read More
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
