import React, { useEffect } from "react"; // useEffect imported
import ciscoLogo from "../../../assets/Images/clients/Cisco.png";
import huaweiLogo from "../../../assets/images/clients/Huawei.jpeg";
import microsoftLogo from "../../../assets/images/clients/Microsoft.jpg";
import vmwarLogo from "../../../assets/images/clients/VMwar.jpeg";
import fortinetLogo from "../../../assets/images/clients/fortinet.jpg";
import dellEmcLogo from "../../../assets/images/clients/Dell-EMC.jpeg";
import hpeLogo from "../../../assets/images/clients/Hewlett_Packard_Enterprise.png";
import juniperLogo from "../../../assets/images/clients/Juniper.jpeg";
import apcLogo from "../../../assets/images/clients/APC.jpeg";
import hikvisionLogo from "../../../assets/images/clients/Hikvision.jpeg";
import dahuaLogo from "../../../assets/images/clients/dahua.jpeg";

function Partners() {
  useEffect(() => {
    // Slick initialization logic
    const slickOptions = {
      slidesToShow: 6,
      slidesToScroll: 1,
      autoplay: true,
      autoplaySpeed: 1000,
      arrows: true,
      dots: true,
      responsive: [
        { breakpoint: 992, settings: { slidesToShow: 4 } },
        { breakpoint: 768, settings: { slidesToShow: 2 } },
        { breakpoint: 576, settings: { slidesToShow: 1 } },
      ],
    };

    const carouselElement = $(".all-clients.slider");
    if (carouselElement.length && typeof carouselElement.slick === "function") {
      carouselElement.slick(slickOptions);
    } else {
      console.warn(
        "Slick element '.all-clients.slider' not found or slick is not a function in Partners.jsx"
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
      <section className="content" id="partner" data-aos="fade-up">
        <div className="container">
          <div className="mt-5 mt-lg-0">
            <h3 className="column-title text-center zoom">
              Technology Partnerships
            </h3>

            <div className="row all-clients slider">
              <div className="col-sm-4 col-lg-2">
                <figure className="clients-logo">
                  <a href="#!">
                    <img
                      loading="lazy"
                      className="img-fluid"
                      src={ciscoLogo}
                      alt="clients-logo"
                    />
                  </a>
                </figure>
              </div>
              {/* Client 1 end */}

              <div className="col-sm-4 col-lg-2">
                <figure className="clients-logo">
                  <a href="#!">
                    <img
                      loading="lazy"
                      className="img-fluid"
                      src={huaweiLogo}
                      alt="clients-logo"
                    />
                  </a>
                </figure>
              </div>
              {/* Client 2 end */}

              <div className="col-sm-4 col-lg-2">
                <figure className="clients-logo">
                  <a href="#!">
                    <img
                      loading="lazy"
                      className="img-fluid"
                      src={microsoftLogo}
                      alt="clients-logo"
                    />
                  </a>
                </figure>
              </div>
              {/* Client 3 end */}

              <div className="col-sm-4 col-lg-2">
                <figure className="clients-logo">
                  <a href="#!">
                    <img
                      loading="lazy"
                      className="img-fluid"
                      src={vmwarLogo}
                      alt="clients-logo"
                    />
                  </a>
                </figure>
              </div>
              {/* Client 4 end */}

              <div className="col-sm-4 col-lg-2">
                <figure className="clients-logo">
                  <a href="#!">
                    <img
                      loading="lazy"
                      className="img-fluid"
                      src={fortinetLogo}
                      alt="clients-logo"
                    />
                  </a>
                </figure>
              </div>
              {/* Client 5 end */}

              <div className="col-sm-4 col-lg-2">
                <figure className="clients-logo">
                  <a href="#!">
                    <img
                      loading="lazy"
                      className="img-fluid"
                      src={dellEmcLogo}
                      alt="clients-logo"
                    />
                  </a>
                </figure>
              </div>
              {/* Client 6 end */}
              <div className="col-sm-4 col-lg">
                <figure className="clients-logo">
                  <a href="#!">
                    <img
                      loading="lazy"
                      className="img-fluid"
                      src={hpeLogo}
                      alt="clients-logo"
                    />
                  </a>
                </figure>
              </div>
              {/* Client 6 end */}
              <div className="col-sm-4 col-lg">
                <figure className="clients-logo">
                  <a href="#!">
                    <img
                      loading="lazy"
                      className="img-fluid"
                      src={juniperLogo}
                      alt="clients-logo"
                    />
                  </a>
                </figure>
              </div>
              {/* Client 6 end */}
              <div className="col-sm-4 col-lg">
                <figure className="clients-logo">
                  <a href="#!">
                    <img
                      loading="lazy"
                      className="img-fluid"
                      src={apcLogo}
                      alt="clients-logo"
                    />
                  </a>
                </figure>
              </div>
              {/* Client 6 end */}
              <div className="col-sm-4 col-lg">
                <figure className="clients-logo">
                  <a href="#!">
                    <img
                      loading="lazy"
                      className="img-fluid"
                      src={hikvisionLogo}
                      alt="clients-logo"
                    />
                  </a>
                </figure>
              </div>
              {/* Client 6 end */}
              <div className="col-sm-4 col-lg">
                <figure className="clients-logo">
                  <a href="#!">
                    <img
                      loading="lazy"
                      className="img-fluid"
                      src={dahuaLogo}
                      alt="clients-logo"
                    />
                  </a>
                </figure>
              </div>
              {/* Client 6 end */}
            </div>
            {/* Clients row end */}
          </div>
          {/* Col end */}

          {/*/ Content row end */}
        </div>
        {/*/ Container end */}
      </section>
    </>
  );
}

export default Partners;
