import Image from "next/image";
import Link from "next/link";
import HeroBanner from "@/components/home/HeroBanner";
import ElfsightReviews from "@/components/common/ElfsightReviews";
import HomeQuickCallback from "@/components/home/HomeQuickCallback";
import HomeGalleryPreview from "@/components/home/HomeGalleryPreview";
import HomeServicesCarousel from "@/components/home/HomeServicesCarousel";
import HomeHighlightsTicker from "@/components/home/HomeHighlightsTicker";
import FactCounter from "@/components/common/FactCounter";
import HomeProcessVideo from "@/components/home/HomeProcessVideo";
import { fetchGallery, fetchPricing, getSiteStats } from "@/lib/uva-api";

export default async function HomePage() {
  const [galleryItems, pricingList] = await Promise.all([fetchGallery(), fetchPricing()]);
  const primaryPricing = pricingList[0] ?? null;
  const stats = getSiteStats(pricingList);
  const formattedPrice = primaryPricing
    ? `${primaryPricing.currencySymbol}${
        Number.isInteger(primaryPricing.pricePerHour)
          ? primaryPricing.pricePerHour
          : primaryPricing.pricePerHour.toFixed(2)
      }/hr`
    : "£35/hr";
  return (
    <>
      {/* 1. Hero Banner Carousel */}
      <HeroBanner />

      {/* 2. Elfsight Google Reviews Embed */}
      <ElfsightReviews />

      {/* 3. Funfact Section */}
      <section className="funfact-section centred">
        <div className="auto-container">
          <div className="title-box">
            <span className="big-text">{stats.happyCustomers}+</span>
            <h4>Happy Customers</h4>
          </div>
          <div className="funfact-inner">
            <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-36.png)" }}></div>
            <div className="row clearfix">
              <div className="col-lg-4 col-md-6 col-sm-12 funfact-block">
                <div className="funfact-block-one">
                  <div className="inner-box">
                    <div className="icon-box">
                      <Image src="/assets/images/icons/icon-14.png" alt="Experience" width={32} height={32} />
                    </div>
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
                    <div className="icon-box">
                      <Image src="/assets/images/icons/icon-14.png" alt="Pass rate" width={32} height={32} />
                    </div>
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
                    <div className="icon-box">
                      <Image src="/assets/images/icons/icon-14.png" alt="Training hours" width={32} height={32} />
                    </div>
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
        </div>
      </section>

      {/* 4. Pricing / Exam Routes Section */}
      <section className="pricing-section" id="pricing">
        <div className="auto-container">
          <div className="sec-title centred">
            <h2>MORDEN (LONDON) DRIVING TEST CENTRE EXAM ROUTES</h2>
          </div>
          <div className="row clearfix" style={{ justifyContent: "center" }}>
            {pricingList.length > 0 ? (
              pricingList.map((plan, idx) => {
                const [wholePart, decimalPart] = plan.pricePerHour.toFixed(2).split(".");
                return (
                  <div key={plan.pricingId} className="col-lg-4 col-md-6 col-sm-12 pricing-block">
                    <div className={`pricing-block-one ${idx === 0 ? "active-block" : ""}`}>
                      <div className="pricing-table">
                        <div className="table-header">
                          {idx === 0 && <span className="popular">popular</span>}
                          <h2>
                            <span className="symble">{plan.currencySymbol}</span>
                            {wholePart}
                            <span className="text">.{decimalPart}</span>
                            <span className="course">per Hour</span>
                          </h2>
                        </div>
                        <div className="package-box">
                          <p>{plan.courseName}</p>
                        </div>
                        <div className="table-content">
                          <ul className="feature-list clearfix">
                            <li>
                              Practical<span>24 Lessons</span>
                            </li>
                            <li>
                              Validity<span>1 Year</span>
                            </li>
                            <li>
                              Car Driving<span></span>
                            </li>
                          </ul>
                          <div className="btn-box">
                            <a
                              href="https://online.uvadrivingcourse.com"
                              target="_blank"
                              rel="noreferrer"
                              className="theme-btn btn-two"
                            >
                              Enroll Now
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="col-lg-4 col-md-6 col-sm-12 pricing-block">
                <div className="pricing-block-one active-block">
                  <div className="pricing-table">
                    <div className="table-header">
                      <span className="popular">popular</span>
                      <h2>
                        <span className="symble">$</span>48<span className="text">.39</span>
                        <span className="course">per Course</span>
                      </h2>
                    </div>
                    <div className="package-box">
                      <p>Online Course</p>
                    </div>
                    <div className="table-content">
                      <ul className="feature-list clearfix">
                        <li>
                          Practical<span>24 Lessons</span>
                        </li>
                        <li>
                          Validity<span>1 Year</span>
                        </li>
                        <li>
                          Car Driving<span></span>
                        </li>
                      </ul>
                      <div className="btn-box">
                        <a
                          href="https://online.uvadrivingcourse.com"
                          target="_blank"
                          rel="noreferrer"
                          className="theme-btn btn-two"
                        >
                          Enroll Now
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. About Section */}
      <section className="about-section">
        <div className="auto-container">
          <div className="row clearfix">
            <div className="col-lg-8 col-md-12 col-sm-12 big-column">
              <div className="inner-box">
                <div className="title-text">
                  <h2>A perfect driving school with latest vehicles</h2>
                </div>
                <div className="row clearfix">
                  <div className="col-lg-6 col-md-6 col-sm-12 image-column">
                    <div className="image-box">
                      <figure className="image">
                        <Image
                          src="/assets/images/resource/about1.jpg"
                          alt="About Uva Driving School"
                          width={370}
                          height={450}
                          style={{ width: "100%", height: "auto" }}
                        />
                      </figure>
                    </div>
                  </div>
                  <div className="col-lg-6 col-md-6 col-sm-12 content-column">
                    <div className="content-box">
                      <h6></h6>
                      <h2>5+ Years</h2>
                      <div className="text">
                        <p>
                          At Uva Driving Course, we take pride in a rich history of shaping safe and responsible drivers
                          for more than 5 years. Over the years, we have grown to become a trusted name in London, and
                          our commitment to excellence has remained unwavering.
                        </p>
                        <p>
                          Founded Uva Driving Course with a vision to create a driving school that not only imparts
                          essential driving skills but also instills a deep sense of responsibility and safety in every
                          student. From our humble beginnings, we have steadily expanded our reach and impact on the
                          community.
                        </p>
                        <p>
                          Areas we cover: Morden, Wimbledon, Tooting, Wandsworth, Epsom, Sutton, Banstead, Streatham,
                          Norbury, Thornton Heath, Croydon, Purley, Wallington
                        </p>
                      </div>
                      <div className="btn-box">
                        <Link href="/about" className="theme-btn btn-two">
                          Read More
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-12 col-sm-12 small-column">
              <div className="image-box">
                <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-11.png)" }}></div>
                <figure className="image">
                  <Image
                    src="/assets/images/resource/about3.jpg"
                    alt="Instructor"
                    width={370}
                    height={480}
                    style={{ width: "100%", height: "auto" }}
                  />
                </figure>
                <div className="social-links">
                  <h6>Follow Me On</h6>
                  <ul className="social-list clearfix">
                    <li>
                      <a
                        href="https://www.facebook.com/people/Uva-Driving-Course/61566396158147"
                        target="_blank"
                        rel="noreferrer"
                      >
                        <i className="fab fa-facebook-f"></i>
                      </a>
                    </li>
                    <li>
                      <a href="https://www.instagram.com/uvadriving/" target="_blank" rel="noreferrer">
                        <i className="fab fa-instagram"></i>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Course Section */}
      <section className="course-style-two">
        <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-38.png)" }}></div>
        <div className="tabs-box">
          <div className="auto-container">
            <div className="sec-title">
              <h2>Course to drive with confidence</h2>
            </div>
            <div className="tabs-content">
              <div className="tab active-tab" id="tab-1">
                <div className="row clearfix">
                  <div className="col-lg-4 col-md-12 col-sm-12 image-column">
                    <div className="image-box">
                      <figure className="image">
                        <Image
                          src="/assets/images/resource/course1.jpg"
                          alt="Standard Driving Course"
                          width={370}
                          height={300}
                          style={{ width: "100%", height: "auto" }}
                        />
                      </figure>
                    </div>
                  </div>
                  <div className="col-lg-8 col-md-12 col-sm-12 content-column">
                    <div className="content-box">
                      <div className="title-box clearfix">
                        <div className="inner pull-left">
                          <h6>Learner</h6>
                          <h3>{primaryPricing?.courseName || "Standard Driving Course"}</h3>
                        </div>
                        <div className="price pull-right">
                          <h2>
                            <span className="text">From</span>
                            {formattedPrice}
                            <span className="symble"></span>
                          </h2>
                        </div>
                      </div>
                      <div className="text-inner">
                        <div className="text">
                          <p>
                            Your gateway to essential driving skills. Join us for a comprehensive program ensuring
                            safety, confidence, and proficiency on the road. Enroll today!
                          </p>
                        </div>
                        <div className="single-item">
                          <div className="icon-box">
                            <i className="flaticon-exam"></i>
                          </div>
                          <h6>Theory Session</h6>
                          <p>04 Hours</p>
                        </div>
                        <div className="single-item">
                          <div className="icon-box">
                            <i className="flaticon-steering-wheel"></i>
                          </div>
                          <h6>Practical Session</h6>
                          <p>12 Hours</p>
                        </div>
                      </div>
                      <div className="lower-box">
                        <h5>
                          <i className="flaticon-information-button"></i>Change of driving route will be charged
                          separately.
                        </h5>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Service Section (3-Item Carousel with 01/02 Dots & Nav) */}
      <HomeServicesCarousel />

      {/* 8. Highlights Section Ticker (Infinite Scrolling Marquee) */}
      <HomeHighlightsTicker />

      {/* 9. Find Section (96% Pass Rate CTA with Quick Callback Form) */}
      <section className="find-section">
        <div className="bg-layer" style={{ backgroundImage: "url(/assets/images/background/findbg2.jpg)" }}></div>
        <div className="upper-box">
          <div className="bg-color"></div>
          <div className="shape">
            <div className="shape-1" style={{ backgroundImage: "url(/assets/images/shape/shape-16.png)" }}></div>
            <div className="shape-2" style={{ backgroundImage: "url(/assets/images/shape/shape-39.png)" }}></div>
            <div className="shape-3" style={{ backgroundImage: "url(/assets/images/shape/shape-40.png)" }}></div>
          </div>
          <div className="auto-container">
            <div className="row clearfix">
              <div className="col-lg-6 col-md-12 col-sm-12 content-column">
                <HomeQuickCallback passingRate={stats.passingRate} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Process Section */}
      <section className="process-section">
        <div className="auto-container">
          <div className="row clearfix">
            <div className="col-lg-6 col-md-12 col-sm-12 left-column">
              <div className="inner-box">
                <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-19.png)" }}></div>
                <div className="sec-title">
                  <h2>Start the process</h2>
                  <p>
                    Certainly! To start the process of enrolling in our driving courses and embarking on your journey
                    towards confident and safe driving,
                  </p>
                </div>
                <HomeProcessVideo />
                <div className="single-item">
                  <div className="icon">
                    <i className="flaticon-online-education"></i>
                  </div>
                  <h3>
                    Get Your First <br />
                    Free Online Lesson Today…
                  </h3>
                  <p>
                    Schedule your class as your convenient.
                    <Link href="/contact">
                      <i className="flaticon-right-arrow-1"></i>Schedule Now
                    </Link>
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-6 col-md-12 col-sm-12 right-column">
              <div className="inner-box">
                <div className="single-item">
                  <div
                    className="arrow-shape"
                    style={{ backgroundImage: "url(/assets/images/shape/shape-20.png)" }}
                  ></div>
                  <span className="count-text">01</span>
                  <div className="icon">
                    <i className="flaticon-happy"></i>
                  </div>
                  <h4>
                    <Link href="/contact">Consultation</Link>
                  </h4>
                  <p>
                    Begin your driving journey with a personalized consultation. Our expert instructors will guide you
                    through our tailored courses, ensuring a roadmap to confident and safe driving.
                  </p>
                </div>
                <div className="single-item">
                  <div
                    className="arrow-shape-2"
                    style={{ backgroundImage: "url(/assets/images/shape/shape-21.png)" }}
                  ></div>
                  <span className="count-text">02</span>
                  <div className="icon">
                    <i className="flaticon-shopping-cart"></i>
                  </div>
                  <h4>
                    <a href="https://online.uvadrivingcourse.com" target="_blank" rel="noreferrer">
                      Buy Your Course
                    </a>
                  </h4>
                  <p>
                    Unlock the driver in you! Our comprehensive driving courses offer expert instruction, empowering you
                    with the skills for a safe and confident journey. Enroll now!
                  </p>
                </div>
                <div className="single-item">
                  <div
                    className="arrow-shape"
                    style={{ backgroundImage: "url(/assets/images/shape/shape-20.png)" }}
                  ></div>
                  <span className="count-text">03</span>
                  <div className="icon">
                    <i className="flaticon-slippery-road"></i>
                  </div>
                  <h4>
                    <Link href="/services">Start Your Training</Link>
                  </h4>
                  <p>
                    Start your training journey with our expert driving courses. From beginners to advanced, we guide you
                    towards safe, confident driving. Enroll now and hit the road with assurance!
                  </p>
                </div>
                <div className="btn-box">
                  <Link href="/contact" className="theme-btn btn-two">
                    Send Request
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Highlights Style Two */}
      <section className="highlights-style-two">
        <div
          className="bg-layer"
          style={{
            backgroundImage: "url(/assets/images/background/highlightbg.jpg)",
            backgroundPosition: "right center",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
          }}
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

      {/* 12. Advanced Section */}
      <section className="advanced-section">
        <div className="auto-container">
          <div className="row clearfix">
            <div className="col-lg-4 col-md-6 col-sm-12 title-column">
              <div className="title-inner">
                <div className="sec-title">
                  <h2>
                    The advanced level course <br />
                    is designed for our learners
                  </h2>
                </div>
                <div className="download-box">
                  <div className="icon">
                    <i className="flaticon-download"></i>
                  </div>
                  <h4>
                    <Link href="/services">Download Course Content</Link>
                  </h4>
                  <h5>pdf.4mb</h5>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12 image-column">
              <div className="image-box">
                <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-43.png)" }}></div>
                <figure className="image">
                  <Image
                    src="/assets/images/resource/car1.png"
                    alt="Advanced Car"
                    width={238}
                    height={438}
                    style={{
                      display: "inline-block",
                      width: "auto",
                      height: "438px",
                      maxWidth: "100%",
                      objectFit: "contain",
                      margin: "0 auto",
                    }}
                  />
                </figure>
              </div>
            </div>
            <div className="col-lg-4 col-md-12 col-sm-12 text-column">
              <div className="text-inner">
                <ul className="list-style-one clearfix">
                  <li>Responsibilities as a Driver</li>
                  <li>Vehicle Controls</li>
                  <li>Traffic Signs &amp; Control Devices</li>
                  <li>Rules of the Road</li>
                  <li>Encountering other Road Users</li>
                  <li>Driving in Dangerous Condition</li>
                  <li>In case of Accident</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13. Gallery Section (Passing Stars Preview) */}
      <HomeGalleryPreview items={galleryItems} />

      {/* 14. Newsletter Section */}
      <section className="newsletter-section">
        <div className="shape">
          <div className="shape-1" style={{ backgroundImage: "url(/assets/images/shape/shape-24.png)" }}></div>
          <div className="shape-2" style={{ backgroundImage: "url(/assets/images/shape/shape-44.png)" }}></div>
          <div className="shape-3" style={{ backgroundImage: "url(/assets/images/shape/shape-45.png)" }}></div>
          <div className="shape-4" style={{ backgroundImage: "url(/assets/images/shape/shape-46.png)" }}></div>
          <div className="shape-5" style={{ backgroundImage: "url(/assets/images/shape/shape-47.png)" }}></div>
          <div className="shape-6" style={{ backgroundImage: "url(/assets/images/shape/shape-28.png)" }}></div>
          <div className="shape-7" style={{ backgroundImage: "url(/assets/images/shape/shape-48.png)" }}></div>
          <div className="shape-8"></div>
          <div className="shape-9" style={{ backgroundImage: "url(/assets/images/shape/shape-49.png)" }}></div>
        </div>
        <div className="auto-container">
          <span className="big-text">uvadriving</span>
          <div className="row clearfix">
            <div className="col-lg-6 col-md-12 col-sm-12 single-column">
              <div className="single-item">
                <figure className="image">
                  <Image
                    src="/assets/images/resource/newslater1.jpg"
                    alt="Learn Traffic Signs"
                    width={200}
                    height={200}
                    style={{ width: "auto", height: "auto" }}
                  />
                </figure>
                <div className="content-box">
                  <div className="icon-box">
                    <i className="flaticon-traffic-lights"></i>
                  </div>
                  <h2>
                    Learn <br />
                    Traffic Signs
                  </h2>
                  <p>Follow the rules while you drive.</p>
                  <div className="download-box">
                    <h6>
                      Download.pdf{" "}
                      <button type="button" aria-label="Download guide">
                        <i className="flaticon-download"></i>
                      </button>
                    </h6>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-md-12 col-sm-12 single-column">
              <div className="single-item">
                <figure className="image">
                  <Image
                    src="/assets/images/resource/newsletter2.jpg"
                    alt="Newsletter"
                    width={200}
                    height={200}
                    style={{ width: "auto", height: "auto" }}
                  />
                </figure>
                <div className="content-box">
                  <div className="icon-box">
                    <i className="flaticon-email"></i>
                  </div>
                  <h2>
                    Don&apos;t <br />
                    Miss Anything
                  </h2>
                  <p>Subscribe to get offers &amp; updates.</p>
                  <div className="subscribe-form">
                    <form action="/contact" method="get">
                      <div className="form-group">
                        <input type="email" name="email" placeholder="Email Address" required />
                        <button type="submit" aria-label="Subscribe">
                          <i className="flaticon-send"></i>
                        </button>
                      </div>
                    </form>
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
