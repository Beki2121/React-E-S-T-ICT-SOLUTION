import React, { useEffect } from "react"; // useEffect imported
import { Link } from "react-router-dom";
import backgroundImage1 from "../../../assets/images/slider-main/data-center-1234.jpeg";
import backgroundImage2 from "../../../assets/images/slider-main/Data-center-planing.jpeg";
import backgroundImage3 from "../../../assets/images/slider-main/E-N-S.jpeg";
function Banner() {
  useEffect(() => {
    // Slick initialization logic
    const slickOptions = {
      slidesToShow: 1,
      slidesToScroll: 1,
      autoplay: true,
      dots: true,
      speed: 600,
      arrows: true,
      prevArrow:
        '<button type="button" class="carousel-control left" aria-label="carousel-control"><i class="fas fa-chevron-left"></i></button>',
      nextArrow:
        '<button type="button" class="carousel-control right" aria-label="carousel-control"><i class="fas fa-chevron-right"></i></button>',
    };

    const carouselElement = $(".banner-carousel.banner-carousel-1");

    if (carouselElement.length && typeof carouselElement.slick === "function") {
      carouselElement.slick(slickOptions);
      if (typeof carouselElement.slickAnimation === "function") {
        carouselElement.slickAnimation();
      } else {
        console.warn(
          "SlickAnimation is not available on the carousel element."
        );
      }
    } else {
      console.warn(
        "Slick carousel element not found or slick is not a function."
      );
    }

    // Cleanup function
    return () => {
      if (
        carouselElement.length &&
        typeof carouselElement.slick === "function" &&
        carouselElement.hasClass("slick-initialized")
      ) {
        carouselElement.slick("unslick");
      }
    };
  }, []); // Empty dependency array

  return (
    <>
      <div
        className="banner-carousel banner-carousel-1 mb-0"
        data-aos="fade-up"
      >
        <div
          className="banner-carousel-item"
          style={{
            backgroundImage: `url(${backgroundImage2})`,
          }}
        >
          <div className="slider-content">
            <div className="container h-100">
              <div className="row align-items-center h-100">
                <div className="col-md-12 text-center">
                  <h2 className="slide-title" data-animation-in="slideInLeft">
                    Your trusted partner in
                  </h2>
                  <h3
                    className="slide-sub-title"
                    data-animation-in="slideInRight"
                  >
                    ICT Solution
                  </h3>
                  <p data-animation-in="slideInLeft" data-duration-in="1.2">
                    <Link
                      style={{ borderRadius: "10px" }}
                      to="/services/enterprise-network"
                      className="slider btn btn-primary zoom"
                    >
                      Our Services
                    </Link>
                    <Link
                      style={{ borderRadius: "10px" }}
                      to="/contact"
                      className="slider btn btn-primary border zoom"
                    >
                      Contact Now
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="banner-carousel-item"
          style={{
            backgroundImage: `url(${backgroundImage3})`,
          }}
        >
          <div className="slider-content text-left">
            <div className="container h-100">
              <div className="row align-items-center h-100">
                <div className="col-md-12">
                  <h2
                    style={{ borderRadius: "10px" }}
                    className="slide-title-box"
                    data-animation-in="slideInDown"
                  >
                    World Class Service
                  </h2>
                  <h3 className="slide-title" data-animation-in="fadeIn">
                    When Service Matters
                  </h3>
                  <h3
                    className="slide-sub-title"
                    data-animation-in="slideInLeft"
                  >
                    Your Choice is Simple
                  </h3>
                  <p data-animation-in="slideInRight">
                    <Link
                      style={{ borderRadius: "10px" }}
                      to="/services/enterprise-network"
                      className="slider btn btn-primary border zoom"
                    >
                      Our Services
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          data-aos="fade-up"
          className="banner-carousel-item"
          style={{
            backgroundImage: `url(${backgroundImage1})`,
          }}
        >
          <div className="slider-content text-right">
            <div className="container h-100">
              <div className="row align-items-center h-100">
                <div className="col-md-12">
                  <h3 className="slide-sub-title" data-animation-in="fadeIn">
                    We believe sustainability
                  </h3>
                  <p
                    className="slider-description lead fw-bold"
                    data-animation-in="slideInRight"
                  >
                    Empowering businesses through innovative ICT solutions
                  </p>
                  <div data-animation-in="slideInLeft">
                    <Link
                      style={{ borderRadius: "10px" }}
                      to="/services/enterprise-network"
                      className="slider btn btn-primary zoom"
                      aria-label="contact-with-us"
                    >
                      Check Our Service
                    </Link>
                    <Link
                      style={{ borderRadius: "10px" }}
                      to="/contact"
                      className="slider btn btn-primary border zoom"
                      aria-label="learn-more-about-us"
                    >
                      Contact Now
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <section className="call-to-action-box no-padding">
        <div className="container">
          <div className="action-style-box">
            <div className="row align-items-center">
              <div className="col-md-10 text-center text-md-left">
                <div className="call-to-action-text">
                  <h3 className="action-title text-center zoom">
                    "Transforming the digital landscape with cutting-edge
                    technology"
                  </h3>
                </div>
              </div>
              {/* col end */}
            </div>
            {/* row end */}
          </div>
          {/* Action style box */}
        </div>
        {/* Container end */}
      </section>
      {/* Action end */}
      <section id="company-overview" className="py-5" data-aos="fade-up">
        <div className="container">
          {/* Company Overview Section */}
          <div className="ts-intro mb-5">
            <h3 className="into-sub-title text-center zoom">
              Company Overview
            </h3>
            <p>
              Founded by <strong>Mr. Eyuel Tirsite</strong> with the mission to
              transform the ICT landscape in Ethiopia,
              <strong>E S T ICT SOLUTION PLC</strong> is a trusted partner for
              businesses seeking high-performance and scalable network
              solutions. We specialize in enterprise-level networking, data
              center infrastructure, and managed ICT services. Our goal is to
              deliver customized solutions that improve operational efficiency,
              reduce downtime, and enhance security. With a dedicated team of
              certified professionals and strategic partnerships with global
              technology leaders, we consistently deliver state-of-the-the-art
              services to meet the growing demands of today's digital world.
              <br />
              <br />
              Our expertise extends from small and medium enterprises to
              large-scale corporate environments, ensuring that our clients have
              reliable and cutting-edge infrastructure to support their business
              operations. At <strong>E S T ICT SOLUTION PLC</strong>, we blend
              innovation with practical technology solutions to help businesses
              stay ahead of the competition.
            </p>
          </div>

          {/* Features Section */}
          <div className="row text-center " data-aos="fade-up">
            <div className="col-md-6 mb-4">
              <div className="ts-service-box p-4 zoom">
                <span className="ts-service-icon">
                  <i className="fas fa-trophy"></i>
                </span>
                <h3 className="service-box-title mt-3">
                  We've Reputation for Excellence
                </h3>
              </div>
            </div>
            <div className="col-md-6 mb-4 zoom">
              <div className="ts-service-box p-4">
                <span className="ts-service-icon">
                  <i className="fas fa-sliders-h"></i>
                </span>
                <h3 className="service-box-title mt-3">
                  We Build Partnerships
                </h3>
              </div>
            </div>
            <div className="col-md-6 mb-4 zoom">
              <div className="ts-service-box p-4">
                <span className="ts-service-icon">
                  <i className="fas fa-thumbs-up"></i>
                </span>
                <h3 className="service-box-title mt-3">Guided by Commitment</h3>
              </div>
            </div>
            <div className="col-md-6 mb-4 zoom">
              <div className="ts-service-box p-4">
                <span className="ts-service-icon">
                  <i className="fas fa-users"></i>
                </span>
                <h3 className="service-box-title mt-3">
                  A Team of Professionals
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Banner;
