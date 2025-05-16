import React from "react";
import logo from "../../assets/Images/logo.png";

function Footer() {
  return (
    <>
      <footer id="footer" className="footer bg-overlay" data-aos="fade-up">
        <div className="footer-main">
          <div className="container">
            <div className="row justify-content-between">
              <div className="col-lg-3 col-md-6 footer-widget footer-about">
                <h3 className="widget-title zoom">About Us</h3>
                <img
                  loading="lazy"
                  className="footer-logo zoom"
                  src={logo}
                  alt="Constra"
                />
                <p className="zoom">
                  We specialize in enterprise-level networking, data center
                  infrastructure, and managed ICT services. Our goal is to
                  deliver customized solutions that improve operational
                  efficiency, reduce downtime, and enhance security.
                </p>
               
                {/* Footer social end */}
              </div>
              {/* Col end */}
              <div className="col-lg-3 col-md-6 mt-5 mt-lg-0 footer-widget">
                <h3 className="widget-title zoom">Quick Link</h3>
                <ul className="list-arrow">
                  <li className="zoom">
                    <a href="index.html  ">Home</a>
                  </li>
                  <li className="zoom">
                    <a href="about.html">About Us</a>
                  </li>
                  <li className="zoom">
                    <a href="service-one.html">Services</a>
                  </li>
                  <li className="zoom">
                    <a href="contact.html">Contact</a>
                  </li>
                </ul>
              </div>

              <div className="col-lg-3 col-md-6 footer-widget mt-5 mt-md-0">
                <h3 className="widget-title zoom">Working Hours</h3>
                <div className="working-hours zoom">
                  We work 7 days a week, every day excluding major holidays.
                  Contact us if you have an emergency, with our Hotline and
                  Contact form.
                  <br />
                  <br />
                  Monday - Friday:
                  <span className="text-right">08:00 - 17:00 </span> <br />
                  Saturday:
                  <span className="text-right">08:00 - 13:00</span>
                  <br />
                  Sunday and holidays:
                  <span className="text-right">Closed</span>
                </div>
              </div>
              {/* Col end */}

              <div className="col-lg-3 col-md-6 mt-5 mt-lg-0 footer-widget">
                <h3 className="widget-title zoom">Services</h3>
                <ul className="list-arrow">
                  <li className="zoom">
                    <a href="service-one.html">Enterprise Network Solutions</a>
                  </li>
                  <li className="zoom">
                    <a href="service-two.html">ICT Consultancy Services</a>
                  </li>
                  <li className="zoom">
                    <a href="service-three.html">Managed ICT Services</a>
                  </li>
                  <li className="zoom">
                    <a href="service-four.html">
                      Data Center Facility Solutions
                    </a>
                  </li>
                  <li className="zoom">
                    <a href="service-five.html">
                      Training and Capacity Building
                    </a>
                  </li>
                </ul>
              </div>
              {/* Col end */}
            </div>
            {/* Row end */}
          </div>
          {/* Container end */}
        </div>
        {/* Footer main end */}

        <div className="copyright">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-md-12">
                <div className="copyright-info text-center">
                  <span>
                    Copyright &copy;
                    <script>document.write(new Date().getFullYear());</script>E
                    S T ICT SOLUTION PLC
                  </span>
                </div>
              </div>
            </div>
            {/* Row end */}

            <div
              id="back-to-top"
              data-spy="affix"
              data-offset-top="10"
              className="back-to-top position-fixed"
            >
              {/* <button className="btn btn-primary" title="Back to Top">
                <FontAwesomeIcon icon={faAngleDoubleUp} />
              </button> */}
            </div>
          </div>
          {/* Container end */}
        </div>
      </footer>
    </>
  );
}

export default Footer;
