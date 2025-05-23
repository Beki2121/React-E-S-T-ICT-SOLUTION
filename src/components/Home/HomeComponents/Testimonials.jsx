import React, { useEffect } from "react"; // useEffect imported
import client1 from "../../../assets/images/HappyClients/insa.jpg";
import client2 from "../../../assets/images/HappyClients/osta.jpg";
import client3 from "../../../assets/images/HappyClients/gondar.jpg";
import client4 from "../../../assets/images/HappyClients/bhu.jpg";
import client5 from "../../../assets/images/HappyClients/mau.jpg";
import client6 from "../../../assets/images/HappyClients/tfg.jpg";

const testimonials = [
  {
    text: "Question ran over her cheek When she reached the first hills of the Italic Mountains, she had a last view back on the skyline of her hometown Bookmarksgrove.",
    author: "Bule Hora University",
    role: "ICT Director",
    image: client4,
  },
  {
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor inci done idunt ut labore et dolore magna aliqua.",
    author: "Gondar University",
    role: "ICT Director",
    image: client3,
  },
  {
    text: "Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor inci done idunt ut labore et dolore magna aliqua.",
    author: "Mekdela Amba University",
    role: "ICT Director",
    image: client5,
  },
];

const happyClients = [
  { image: client1, alt: "INSA" },
  { image: client2, alt: "OSTA" },
  { image: client3, alt: "Gondar University" },
  { image: client4, alt: "Bule Hora University" },
  { image: client5, alt: "Mekdela Amba University" },
  { image: client6, alt: "TFG" },
];

function Testimonials() {
  useEffect(() => {
    // Slick initialization logic
    const slickOptions = {
      slidesToShow: 1,
      slidesToScroll: 1,
      dots: true,
      speed: 600,
      arrows: false,
    };

    const carouselElement = $(".testimonial-slide");
    if (carouselElement.length && typeof carouselElement.slick === "function") {
      carouselElement.slick(slickOptions);
    } else {
      console.warn(
        "Slick element '.testimonial-slide' not found or slick is not a function in Testimonials.jsx"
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
      {/* Testimonials and Happy Clients Section */}
      <section className="content" data-aos="fade-up">
        <div className="container">
          <div className="row">
            {/* Testimonials Section */}
            <div className="col-lg-6" data-aos="fade-right">
              <h3 className="column-title zoom">Testimonials</h3>
              <div id="testimonial-slide" className="testimonial-slide">
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="item">
                    <div className="quote-item">
                      <span className="quote-text">"{testimonial.text}"</span>
                      <div className="quote-item-footer">
                        <img
                          loading="lazy"
                          className="testimonial-thumb"
                          src={testimonial.image}
                          alt="testimonial"
                        />
                        <div className="quote-item-info">
                          <h3 className="quote-author">{testimonial.author}</h3>
                          <span className="quote-subtext">
                            {testimonial.role}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Happy Clients Section */}
            <div className="col-lg-6 mt-5 mt-lg-0" data-aos="fade-left">
              <h3 className="column-title zoom">Happy Clients</h3>
              <div className="row all-clients">
                {happyClients.map((client, index) => (
                  <div key={index} className="col-sm-4 col-6">
                    <figure className="clients-logo">
                      <a href="#!">
                        <img
                          loading="lazy"
                          className="img-fluid"
                          src={client.image}
                          alt={client.alt}
                        />
                      </a>
                    </figure>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <div
        data-wow-delay="0.1s"
        data-aos="fade-up"
        className="container-fluid py-5"
      >
        <div className="container py-5">
          <div
            className="section-title text-center position-relative pb-3 mb-5 mx-auto"
            style={{ maxWidth: "600px" }}
          >
            <h1 className="mb-0 zoom">Why Choose Us</h1>
            <p>We Are Here to Grow Your Business Exponentially</p>
          </div>
          <div className="row g-5">
            <div className="col-lg-6 ">
              <div className="row g-5 ">
                <div
                  className="col-12 row mb-5"
                  data-wow-delay="0.2s"
                  data-aos="fade-right"
                >
                  <div
                    className="col-2  bg-warning rounded d-flex align-items-center justify-content-center mb-3"
                    style={{ width: "60px", height: "60px" }}
                  >
                    <i
                      className="fa fa-users text-white"
                      aria-hidden="true"
                    ></i>
                  </div>
                  <div className="col-10">
                    <h4 className="">Experienced Team</h4>
                    <p className="mb-0">
                      Our team of certified professionals brings years of
                      hands-on experience in network design, implementation, and
                      management.
                    </p>
                  </div>
                </div>

                <div
                  className="col-12 row wow zoomIn"
                  data-wow-delay="0.6s"
                  data-aos="fade-right"
                >
                  <div
                    className="col-2 bg-warning rounded d-flex align-items-center justify-content-center mb-3"
                    style={{ width: "60px", height: "60px" }}
                  >
                    <i
                      className="fa fa-lightbulb text-white"
                      aria-hidden="true"
                    ></i>
                  </div>
                  <div className="col-10">
                    <h4>Proven Solutions</h4>
                    <p className="mb-0">
                      We deliver solutions that have been tested and proven in
                      the most demanding environments.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div
                className="row g-5"
                data-wow-delay="0.4s"
                data-aos="fade-left"
              >
                <div className="col-12 row wow zoomIn mb-5">
                  <div
                    className="col-2 bg-warning rounded d-flex align-items-center justify-content-center mb-3"
                    style={{ width: "60px", height: "60px" }}
                  >
                    <i
                      className="fa fa-globe text-white"
                      aria-hidden="true"
                    ></i>
                  </div>
                  <div className="col-10">
                    <h4>Global Partnerships</h4>
                    <p className="mb-">
                      Our strategic alliances with leading ICT vendors enable us
                      to offer the latest in technology at competitive prices.
                    </p>
                  </div>
                </div>

                <div
                  className="col-12 row wow zoomIn"
                  data-wow-delay="0.8s"
                  data-aos="fade-left"
                >
                  <div
                    className="col-2 bg-warning rounded d-flex align-items-center justify-content-center mb-3"
                    style={{ width: "60px", height: "60px" }}
                  >
                    <i className="fa fa-user text-white" aria-hidden="true"></i>
                  </div>
                  <div className="col-10">
                    <h4>Customer-Centric Approach</h4>
                    <p className="mb-0">
                      We take the time to understand your business needs and
                      deliver solutions that are customized to your specific
                      challenges.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Testimonials;
