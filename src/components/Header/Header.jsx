import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaGithub,
} from "react-icons/fa";
import logo from "../../assets/Images/logo.png";

function Header() {
  return (
    <>
      <div id="top-bar" className="top-bar">
        <div className="container">
          <div className="row">
            <div className="col-lg-8 col-md-8 zoom">
              <ul className="top-info text-center text-md-left">
                <li>
                  <FaMapMarkerAlt className="fas fa-map-marker-alt" />
                  <p className="info-text">
                    <a
                      href="https://www.google.com/maps/@8.9898751,38.7945503,125m/data=!3m1!1e3?entry=ttu&g_ep=EgoyMDI1MDQyMC4wIKXMDSoJLDEwMjExNDU1SAFQAw%3D%3D"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      ADDIS ABABA, ETHIOPIA
                    </a>
                  </p>
                </li>
              </ul>
            </div>
            {/* Top info end */}

            <div className="col-lg-4 col-md-4 top-social text-center text-md-right">
              <ul className="list-unstyled">
                <li>
                  <a title="Facebook" href="#">
                    <span className="social-icon">
                      <FaFacebook />
                    </span>
                  </a>
                  <a title="Twitter" href="#">
                    <span className="social-icon">
                      <FaTwitter />
                    </span>
                  </a>
                  <a title="Instagram" href="#">
                    <span className="social-icon">
                      <FaInstagram />
                    </span>
                  </a>
                  <a title="Github" href="#">
                    <span className="social-icon">
                      <FaGithub />
                    </span>
                  </a>
                </li>
              </ul>
            </div>
            {/* Top social end */}
          </div>
          {/* Content row end */}
        </div>
        {/* Container end */}
      </div>
      <header id="header" className="header-one">
        <div className="bg-white">
          <div className="container">
            <div className="logo-area">
              <div className="row align-items-center">
                <div className="logo col-lg-3 text-center text-lg-left mb-3 mb-md-5 mb-lg-0">
                  <NavLink className="d-block zoom" to="/">
                    <img
                      loading="lazy"
                      src={logo}
                      style={{ width: "300px", height: "75px" }}
                      alt="E S T"
                    />
                  </NavLink>
                </div>

                <div className="col-lg-9 header-right">
                  <ul className="top-info-box">
                    <li>
                      <div className="info-box">
                        <div className="info-box-content">
                          <p className="info-box-title">Call Us</p>
                          <p className="info-box-subtitle zoom">
                            <a href="tel:+251-913820682 ">+251-913820682</a>
                          </p>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="info-box">
                        <div className="info-box-content">
                          <p className="info-box-title">Email Us</p>
                          <p className="info-box-subtitle zoom">
                            <a href="mailto:info@estictsolution.et">
                              info@estictsolution.et
                            </a>
                          </p>
                        </div>
                      </div>
                    </li>
                    <li className="last">
                      <div className="info-box last">
                        <div className="info-box-content">
                          <p className="info-box-title ">Addis Ababa</p>
                          <p className="info-box-subtitle zoom">
                            <a
                              href="https://www.google.com/maps/@9.1215414,35.1942854,1411228m/data=!3m1!1e3?entry=ttu&g_ep=EgoyMDI1MDQyMC4wIKXMDSoJLDEwMjExNDU1SAFQAw%3D%3D"
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              Ethiopia
                            </a>
                          </p>
                        </div>
                      </div>
                    </li>
                    <li className="header-get-a-quote zoom">
                      <NavLink className="btn btn-primary" to="/about">
                        Visit us
                      </NavLink>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="site-navigation">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <nav className="navbar navbar-expand-lg navbar-dark p-0">
                  <button
                    className="navbar-toggler"
                    type="button"
                    data-toggle="collapse"
                    data-target=".navbar-collapse"
                    aria-controls="navbar-collapse"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                  >
                    <span className="navbar-toggler-icon"></span>
                  </button>

                  <div
                    id="navbar-collapse"
                    className="collapse navbar-collapse"
                  >
                    <ul className="nav navbar-nav mr-auto">
                      <li className="nav-item">
                        <NavLink
                          to="/"
                          end
                          className={({ isActive }) =>
                            isActive ? "nav-link zoom active" : "nav-link zoom"
                          }
                        >
                          Home
                        </NavLink>
                      </li>
                      <li className="nav-item">
                        <NavLink
                          to="/about"
                          className={({ isActive }) =>
                            isActive ? "nav-link zoom active" : "nav-link zoom"
                          }
                        >
                          About Us
                        </NavLink>
                      </li>
                      <li className="nav-item dropdown">
                        <a
                          href="#"
                          className="nav-link dropdown-toggle"
                          data-toggle="dropdown"
                        >
                          Services
                        </a>
                        <ul className="dropdown-menu" role="menu">
                          <li>
                            <NavLink
                              to="/services/enterprise-network"
                              className={({ isActive }) =>
                                isActive ? "zoom active" : "zoom"
                              }
                            >
                              Enterprise Network Solutions
                            </NavLink>
                          </li>
                          <li>
                            <NavLink
                              to="/services/ict-consultancy"
                              className={({ isActive }) =>
                                isActive ? "zoom active" : "zoom"
                              }
                            >
                              ICT Consultancy Services
                            </NavLink>
                          </li>
                          <li>
                            <NavLink
                              to="/services/managed-ict"
                              className={({ isActive }) =>
                                isActive ? "zoom active" : "zoom"
                              }
                            >
                              Managed ICT Services
                            </NavLink>
                          </li>
                          <li>
                            <NavLink
                              to="/services/data-center"
                              className={({ isActive }) =>
                                isActive ? "zoom active" : "zoom"
                              }
                            >
                              Data Center Facility Solutions
                            </NavLink>
                          </li>
                          <li>
                            <NavLink
                              to="/services/training"
                              className={({ isActive }) =>
                                isActive ? "zoom active" : "zoom"
                              }
                            >
                              Training and Capacity Building
                            </NavLink>
                          </li>
                        </ul>
                      </li>
                      <li className="nav-item">
                        <NavLink
                          to="/projects"
                          className={({ isActive }) =>
                            isActive ? "nav-link zoom active" : "nav-link zoom"
                          }
                        >
                          Projects
                        </NavLink>
                      </li>
                      <li className="nav-item">
                        <NavLink
                          to="/contact"
                          className={({ isActive }) =>
                            isActive ? "nav-link zoom active" : "nav-link zoom"
                          }
                        >
                          Contact
                        </NavLink>
                      </li>
                    </ul>
                  </div>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
