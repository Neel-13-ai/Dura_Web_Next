import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Road Safety Guide",
  description:
    "Essential road safety rules, speed limits, legal requirements, and documents needed for driving in the UK with Uva Driving Course.",
};

export default function RoadSafetyGuidePage() {
  return (
    <>
      {/* 1. Page Title */}
      <section className="page-title">
        <div
          className="bg-layer"
          style={{ backgroundImage: "url(/assets/images/background/page-title.jpg)" }}
        ></div>
        <div className="auto-container">
          <div className="content-box">
            <h1>Road Safety Guide</h1>
            <ul className="bread-crumb clearfix">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/services">Services</Link>
              </li>
              <li>Road Safety Guide</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 2. Service Details */}
      <section className="service-details">
        <div className="auto-container">
          <div className="row clearfix">
            <div className="col-lg-9 col-md-12 col-sm-12 content-side">
              <div className="service-details-content">
                <div className="content-one">
                  <h4>1. Understanding Traffic Rules</h4>
                  <div className="upper-text" style={{ marginTop: "20px" }}>
                    <p>
                      <b>Speed Limits: </b>Always adhere to the speed limits displayed on road signs. These limits are
                      in place for your safety and the safety of others.
                    </p>
                    <p>
                      <b>Right of Way: </b>Know the rules for giving right of way, particularly at intersections,
                      roundabouts, and pedestrian crossings. Always yield to emergency vehicles.
                    </p>
                    <p>
                      <b>Traffic Signs and Signals: </b>Be aware of all road signs, signals, and markings. Obey traffic
                      lights and be cautious of warning signs that indicate potential hazards ahead.
                    </p>
                  </div>
                  <div className="two-column">
                    <div className="row clearfix">
                      <div className="col-lg-5 col-md-12 col-sm-12 text-column">
                        <div className="text">
                          <h2>To Drive Legally on the Roads,</h2>
                          <p>
                            you must have a valid driver&apos;s license appropriate for the type of vehicle you are operating.
                            Ensure your vehicle is registered, insured, and in roadworthy condition. Always follow
                            traffic laws, including obeying speed limits, traffic signs, and signals. You must not drive
                            under the influence of alcohol, drugs, or any substances that impair your abilities. Lastly,
                            wearing seat belts and ensuring passengers are safely restrained is mandatory for all
                            journeys.
                          </p>
                        </div>
                      </div>
                      <div className="col-lg-7 col-md-12 col-sm-12 inner-column">
                        <div className="inner-box">
                          <div className="single-item">
                            <div className="icon-box">
                              <i className="flaticon-right-arrow-1"></i>
                            </div>
                            <h4>Learning License</h4>
                            <p>
                              A Learning License allows you to legally practice driving under supervision before
                              obtaining a full driver&apos;s license.
                            </p>
                          </div>
                          <div className="single-item">
                            <div className="icon-box">
                              <i className="flaticon-right-arrow-1"></i>
                            </div>
                            <h4>Permanent License</h4>
                            <p>
                              A Permanent License legally authorizes you to drive independently on public roads after
                              passing the driving test.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="content-two">
                  <div className="text">
                    <h2>Documents Required</h2>
                    <p>
                      Documents required for a license typically include proof of identity, age, residence, and a
                      completed application form.
                    </p>
                  </div>
                  <div className="row clearfix">
                    <div className="col-lg-4 col-md-6 col-sm-12 single-column">
                      <div className="single-item">
                        <div className="icon-box">
                          <i className="flaticon-checkbox-mark"></i>
                        </div>
                        <h5>Application form</h5>
                        <p>Duly filled in and signed.</p>
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 single-column">
                      <div className="single-item">
                        <div className="icon-box">
                          <i className="flaticon-checkbox-mark"></i>
                        </div>
                        <h5>Proof of Address</h5>
                        <p>Click to view documents</p>
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 single-column">
                      <div className="single-item">
                        <div className="icon-box">
                          <i className="flaticon-checkbox-mark"></i>
                        </div>
                        <h5>Proof of Age</h5>
                        <p>Click to view documents</p>
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 single-column">
                      <div className="single-item">
                        <div className="icon-box">
                          <i className="flaticon-checkbox-mark"></i>
                        </div>
                        <h5>Learner&apos;s Licence</h5>
                        <p>For permanent license</p>
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-6 col-sm-12 single-column">
                      <div className="single-item">
                        <div className="icon-box">
                          <i className="flaticon-checkbox-mark"></i>
                        </div>
                        <h5>Passport Sized Photo</h5>
                        <p>Must be a clear image</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="col-lg-3 col-md-12 col-sm-12 sidebar-side">
              <div className="service-sidebar">
                <div className="service-category">
                  <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-96.png)" }}></div>
                  <h4>Our Services</h4>
                  <ul className="category-list clearfix">
                    <li>
                      <Link href="/services#driving-course">Driving Course</Link>
                    </li>
                    <li>
                      <Link href="/services#driving-license">Driving License</Link>
                    </li>
                    <li>
                      <Link href="/services#vehicle-insurance">Vehicle Insurance</Link>
                    </li>
                    <li>
                      <Link href="/services/road-safety-guide" className="current">
                        Road Safety Guide
                      </Link>
                    </li>
                    <li>
                      <Link href="/services#student-course">Student Course</Link>
                    </li>
                    <li>
                      <Link href="/services#instructor-training">Instructor Training</Link>
                    </li>
                  </ul>
                </div>
                <div className="contact-widget">
                  <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-97.png)" }}></div>
                  <h4>Ready for Safe and Fun Driving Experience?.</h4>
                  <p>Teaching to take control.</p>
                  <div className="btn-box">
                    <Link href="/contact" className="theme-btn">
                      Contact Us
                    </Link>
                  </div>
                  <figure className="image-box">
                    <Image
                      src="/assets/images/service/sidebar-1.jpg"
                      alt="Safe driving"
                      width={270}
                      height={200}
                      style={{ width: "100%", height: "auto" }}
                    />
                  </figure>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
