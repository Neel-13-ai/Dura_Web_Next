import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Comprehensive driving courses in London. Driving lessons, license preparation, vehicle insurance guidance, road safety education, and instructor training.",
};

export default function ServicesPage() {
  const services = [
    {
      id: "driving-course",
      title: "Driving Course",
      description:
        "Comprehensive driving courses tailored for all skill levels. Learn safe driving techniques with experienced instructors, ensuring confidence and proficiency on the road. Enroll today!",
      iconClass: "flaticon-slippery-road",
      image: "/assets/images/service/service5.jpg",
      href: "/contact",
    },
    {
      id: "driving-license",
      title: "Driving License",
      description:
        "Unlock freedom, gain independence, and navigate life's roads confidently. Obtain your driving license, opening doors to new adventures and empowering your journey.",
      iconClass: "flaticon-driver-license",
      image: "/assets/images/service/service2.jpg",
      href: "/contact",
    },
    {
      id: "vehicle-insurance",
      title: "Vehicle Insurance",
      description:
        "Protect your vehicle and yourself with comprehensive insurance coverage. Drive worry-free, knowing you have the right protection for life's unexpected twists and turns.",
      iconClass: "flaticon-protection",
      image: "/assets/images/service/service1.jpg",
      href: "/contact",
    },
    {
      id: "road-safety-guide",
      title: "Road Safety Guide",
      description:
        "Comprehensive driving courses tailored for all skill levels. Learn safe driving techniques with experienced instructors, ensuring confidence and proficiency on the road. Enroll today!",
      iconClass: "flaticon-slippery-road",
      image: "/assets/images/service/service4.jpg",
      href: "/services/road-safety-guide",
    },
    {
      id: "student-course",
      title: "Student Course",
      description:
        "Unlock freedom, gain independence, and navigate life's roads confidently. Obtain your driving license, opening doors to new adventures and empowering your journey.",
      iconClass: "flaticon-driver-license",
      image: "/assets/images/service/service3.jpg",
      href: "/contact",
    },
    {
      id: "instructor-training",
      title: "Instructor Training",
      description:
        "Protect your vehicle and yourself with comprehensive insurance coverage. Drive worry-free, knowing you have the right protection for life's unexpected twists and turns.",
      iconClass: "flaticon-protection",
      image: "/assets/images/service/service5.jpg",
      href: "/contact",
    },
  ];

  return (
    <>
      {/* 1. Page Title */}
      <section className="page-title">
        <div
          className="bg-layer"
          style={{ backgroundImage: "url(/assets/images/background/servicebg.jpg)" }}
        ></div>
        <div className="auto-container">
          <div className="content-box">
            <h1>Services</h1>
            <ul className="bread-crumb clearfix">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>Services</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 2. About Service */}
      <section className="about-service">
        <div className="auto-container">
          <div className="row clearfix">
            <div className="col-lg-6 col-md-12 col-sm-12 title-column">
              <div className="sec-title">
                <h2>We can provide all necessary services for becoming a safe skilled driver. </h2>
              </div>
            </div>
            <div className="col-lg-6 col-md-12 col-sm-12 text-column">
              <div className="text">
                <p>
                  Welcome to Uva Driving Course, where safe and skilled driving begins. Our comprehensive range of
                  services includes expert driving lessons, defensive driving courses, and personalized instruction
                  tailored to each student&apos;s needs. With certified instructors and a commitment to excellence, we equip
                  learners with the knowledge and confidence to navigate the roads responsibly. Join us to embark on a
                  journey towards becoming a confident and responsible driver.
                </p>
                <div className="btn-box">
                  <Link href="/about" className="theme-btn btn-five">
                    Why Choose
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Service Section Grid */}
      <section className="service-section service-page">
        <span className="big-text">services</span>
        <div className="shape">
          <div className="shape-3" style={{ backgroundImage: "url(/assets/images/shape/shape-94.png)" }}></div>
          <div
            className="shape-4 float-bob-x"
            style={{ backgroundImage: "url(/assets/images/shape/shape-5.png)" }}
          ></div>
          <div className="shape-5" style={{ backgroundImage: "url(/assets/images/shape/shape-26.png)" }}></div>
          <div className="shape-6" style={{ backgroundImage: "url(/assets/images/shape/shape-95.png)" }}></div>
          <div
            className="shape-7 float-bob-x"
            style={{ backgroundImage: "url(/assets/images/shape/shape-6.png)" }}
          ></div>
          <div className="shape-8" style={{ backgroundImage: "url(/assets/images/shape/shape-29.png)" }}></div>
          <div
            className="shape-9 float-bob-x"
            style={{ backgroundImage: "url(/assets/images/shape/shape-30.png)" }}
          ></div>
        </div>
        <div className="auto-container">
          <div className="row clearfix">
            {services.map((item, idx) => (
              <div key={idx} id={item.id} className="col-lg-4 col-md-6 col-sm-12 service-block">
                <div className="service-block-one">
                  <div className="inner-box">
                    <div className="image-box">
                      <div className="icon-box">
                        <i className={item.iconClass}></i>
                      </div>
                      <figure className="image">
                        <Image
                          src={item.image}
                          alt={item.title}
                          width={370}
                          height={240}
                          style={{ width: "100%", height: "auto" }}
                        />
                      </figure>
                    </div>
                    <div className="lower-content">
                      <div className="text">
                        <h4>
                          <Link href={item.href}>{item.title}</Link>
                        </h4>
                        <p>{item.description}</p>
                      </div>
                      <div className="lower-box">
                        <ul className="arrow-icon clearfix">
                          <li><i className="flaticon-right-arrow-1"></i></li>
                          <li><i className="flaticon-right-arrow-1"></i></li>
                          <li><i className="flaticon-right-arrow-1"></i></li>
                          <li><i className="flaticon-right-arrow-1"></i></li>
                          <li><i className="flaticon-right-arrow-1"></i></li>
                        </ul>
                        <div className="link">
                          <Link href={item.href}>
                            <i className="flaticon-right-arrow-1"></i>Read More
                          </Link>
                        </div>
                      </div>
                    </div>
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
