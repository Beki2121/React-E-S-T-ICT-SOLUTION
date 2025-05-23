import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
// TODO: import logoImage from 'path/to/images/logo.png';
// TODO: import footerLogoImage from 'path/to/images/logo.png'; // Assuming same logo, adjust if different
import projectBannerImage from "../../assets/Images/banner/projects.jpeg"; // Renamed for clarity
// Imports for project items
import ostaImg from "../../assets/Images/Projects/OSTA.jpg";
import bhuImg from "../../assets/Images/Projects/BHU.jpg";
import mauImg from "../../assets/Images/Projects/MAU-1.jpg";
import insaImg from "../../assets/Images/Projects/INSA.jpg";
import gondarImg from "../../assets/Images/Projects/Gondar.jpg";
import tfgImg from "../../assets/Images/Projects/TFG.jpg";
import cbeImg from "../../assets/Images/Projects/CBE.jpg";
import dkuImg from "../../assets/Images/Projects/DKU.jpg";
// TODO: import abmchImg from "../../assets/Images/Projects/ABMCH.jpg"; // Add this import when image is available

// Notes on external libraries (AOS, Colorbox, jQuery):
// These libraries are expected to be loaded globally, e.g., via <script> tags in public/index.html
// or through a global import mechanism if using a module bundler for them.
//
// AOS (Animate On Scroll):
// JS: <script src="https://cdn.jsdelivr.net/npm/aos@2.3.4/dist/aos.js"></script>
// CSS: <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/aos@2.3.4/dist/aos.css" />
//
// jQuery (required by Colorbox):
// JS: <script src="path/to/jquery.min.js"></script>
//
// Colorbox (jQuery plugin):
// JS: <script src="path/to/jquery.colorbox-min.js"></script>
// CSS: <link rel="stylesheet" href="path/to/colorbox.css" />

const projectsData = [
  {
    id: "osta-project",
    title: "Tier III Modular Data Center for OSTA, Addis Ababa",
    category: "Supply, Design, Installation, Commissioning",
    descriptionJSX: (
      <div className="project-description">
        Deployed a Tier III Modular Data Center (ETB 125M+) for Oromia Science
        and Technology Authority, featuring:
        <ul>
          <li>FM2000 Modular Datacenter</li>
          <li>In-row Cooling (Huawei)</li>
          <li>Central UPS (Huawei UPS5000)</li>
          <li>Backup Generator (Huawei-certified)</li>
          <li>Environmental Monitoring (Huawei NetEco)</li>
          <li>Fire-rated infrastructure</li>
          <li>Physical Security (CCTV, Biometric Access)</li>
          <li>Network Operation Center (Huawei iMaster NCE)</li>
        </ul>
      </div>
    ),
    imageSrc: ostaImg,
    galleryHref: ostaImg,
    groups: ["osta"],
  },
  {
    id: "bhu-project",
    title: "Data Center & LAN for Bule Hora University",
    category: "Supply, Installation, Commissioning",
    descriptionJSX: (
      <div className="project-description">
        Deployed a Data Center (ETB 249M+) for Bule Hora University, featuring:
        <ul>
          <li>FM2000 Modular DC (Huawei Servers, Storage, Virtualization)</li>
          <li>In-row Cooling (Huawei)</li>
          <li>Central UPS (Huawei UPS5000)</li>
          <li>Backup Generator (Huawei-certified)</li>
          <li>Environmental Monitoring (Huawei NetEco)</li>
          <li>Fire-rated infrastructure</li>
          <li>
            Physical Security (Huawei CCTV w/ AI, Cloud, Biometric Access)
          </li>
          <li>NOC (Huawei iMaster NCE)</li>
        </ul>
      </div>
    ),
    imageSrc: bhuImg,
    galleryHref: bhuImg,
    groups: ["bhu"],
  },
  {
    id: "mau-project",
    title: "Smart Data Center & LAN for Mekdela Amba University",
    category: "Design, Supply, Implementation (Ongoing)",
    descriptionJSX: (
      <div className="project-description">
        Ongoing project for Design and Implementation of a Smart Data Center and
        Local Area Network (LAN), including:
        <ul>
          <li>Smart Modular Data Center (Huawei)</li>
          <li>Campus Network Infrastructure</li>
          <li>Wireless LAN Solution</li>
          <li>Network Security Suite</li>
        </ul>
      </div>
    ),
    imageSrc: mauImg,
    galleryHref: mauImg,
    groups: ["mau"],
  },
  {
    id: "insa-project",
    title: "Data Centers & Network for INSA New Building",
    category: "Installation, Configuration, Partnership",
    descriptionJSX: (
      <div className="project-description">
        Completed two data centers (Smart Data Center and PKI) with technology
        partners. Installed network ports (Nodes) for a new building office,
        ensuring robust connectivity and security.
        <ul>
          <li>Smart Modular Data Center</li>
          <li>Public Key Infrastructure (PKI) Data Center</li>
          <li>Structured Cabling & Network Port Installation</li>
        </ul>
      </div>
    ),
    imageSrc: insaImg,
    galleryHref: insaImg,
    groups: ["insa"],
  },
  {
    id: "gondar-project",
    title: "ICT Consulting for University of Gondar",
    category: "Consulting (Ongoing)",
    descriptionJSX: (
      <div className="project-description">
        Ongoing project providing ICT consulting services to the University of
        Gondar, focusing on:
        <ul>
          <li>Strategic ICT planning and roadmapping.</li>
          <li>Infrastructure assessment and optimization.</li>
          <li>Guidance on technology adoption and integration.</li>
        </ul>
      </div>
    ),
    imageSrc: gondarImg,
    galleryHref: gondarImg,
    groups: ["gondar"],
  },
  {
    id: "tfg-project",
    title: "Power System for TFG General Trading PLC",
    category: "Supply, Installation",
    descriptionJSX: (
      <div className="project-description">
        Deployed Diesel Generator (DG) for the new building of TFG General
        Trading PLC, including:
        <ul>
          <li>Supply of high-capacity Diesel Generator.</li>
          <li>Complete power system connection and integration.</li>
          <li>Testing and commissioning for reliable backup power.</li>
        </ul>
      </div>
    ),
    imageSrc: tfgImg,
    galleryHref: tfgImg,
    groups: ["tfg"],
  },
  {
    id: "cbe-project",
    title: "Security Camera Installation for CBE Branches",
    category: "Supply, Installation (Ongoing)",
    descriptionJSX: (
      <div className="project-description">
        Ongoing project for security camera installation across more than 25
        branches of the Commercial Bank of Ethiopia (CBE), enhancing physical
        security and surveillance capabilities.
        <ul>
          <li>Site assessment and system design.</li>
          <li>Supply of IP and analog camera systems.</li>
          <li>Installation and configuration of NVR/DVR systems.</li>
          <li>Integration with existing security infrastructure.</li>
        </ul>
      </div>
    ),
    imageSrc: cbeImg,
    galleryHref: cbeImg,
    groups: ["cbe"],
  },
  {
    id: "dku-project", // Corresponds to Debark University
    title: "Comprehensive ICT Infrastructure for Debark University",
    category: "Design, Supply, Implementation (Ongoing)",
    descriptionJSX: (
      <div className="project-description">
        Ongoing projects for Debark University, involving the Design and
        Implementation of:
        <ul>
          <li>
            <b>Mini Data Center:</b> Compact and efficient data center solution.
          </li>
          <li>
            <b>Local Area Network (LAN):</b> Campus-wide network infrastructure.
          </li>
          <li>
            <b>Wireless Local Area Network (WLAN):</b> Secure and reliable Wi-Fi
            coverage.
          </li>
        </ul>
      </div>
    ),
    imageSrc: dkuImg,
    galleryHref: dkuImg,
    groups: ["dku"],
  },
  {
    id: "abmch-project",
    title: "Data Center & LAN for Amanuel Mental Specialized Hospital",
    category: "Supply, Installation, Commissioning (Ongoing)",
    descriptionJSX: (
      <div className="project-description">
        Ongoing project for the supply, installation, and commissioning of a
        Data Center and Local Area Network (LAN) at Amanuel Mental Specialized
        Hospital, focusing on:
        <ul>
          <li>Robust server and storage infrastructure.</li>
          <li>Reliable network connectivity for hospital operations.</li>
          <li>Enhanced data management and security.</li>
        </ul>
      </div>
    ),
    imageSrc: null, // TODO: Replace with abmchImg when available
    galleryHref: null, // TODO: Replace with abmchImg when available
    groups: ["abmch"],
  },
];

function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [showBackToTop, setShowBackToTop] = useState(false);

  const handleFilterChange = (event) => {
    setActiveFilter(event.target.value);
  };

  // AOS Initialization
  useEffect(() => {
    if (typeof window.AOS !== "undefined") {
      window.AOS.init();
    } else {
      console.warn(
        "AOS is not defined. Make sure the AOS library is loaded globally."
      );
    }
  }, []);

  // Colorbox Initialization
  useEffect(() => {
    if (
      typeof window.$ !== "undefined" &&
      typeof window.$.fn.colorbox !== "undefined"
    ) {
      const colorboxElements = window.$(".gallery-popup");
      if (colorboxElements.length > 0) {
        colorboxElements.colorbox({
          rel: "gallery-popup",
          transition: "elastic",
          speed: 350,
          width: "80%",
          height: "80%",
          slideshow: false,
        });
      }
    } else {
      console.warn(
        "jQuery or jQuery Colorbox is not defined. Make sure these libraries are loaded globally."
      );
    }

    return () => {
      if (
        typeof window.$ !== "undefined" &&
        typeof window.$.colorbox !== "undefined"
      ) {
        window.$.colorbox.remove();
      }
    };
  }, [activeFilter, projectsData]);

  // Back-to-Top Scroll Handler & Effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.pageYOffset > 300) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Helmet>
        <meta charSet="utf-8" />
        <title>Projects | E S T ICT SOLUTION PLC</title>
        <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
        <meta
          name="description"
          content="Explore the successful projects delivered by E S T ICT SOLUTION PLC, showcasing our expertise in ICT solutions and services."
        />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0, maximum-scale=5.0"
        />
        <meta
          name="keywords"
          content="E S T ICT SOLUTION PLC projects, ICT projects Ethiopia, technology solutions Ethiopia, successful ICT implementations"
        />
        <meta
          property="og:title"
          content="Our Projects | E S T ICT SOLUTION PLC"
        />
        <meta
          property="og:description"
          content="Discover our completed and ongoing projects that demonstrate our expertise in ICT solutions."
        />
        <meta
          property="og:image"
          content="https://www.estictsolutionplc.com/images/projects.jpg"
        />
        <meta
          property="og:url"
          content="https://www.estictsolutionplc.com/projects.html"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Our Projects | E S T ICT SOLUTION PLC"
        />
        <meta
          name="twitter:description"
          content="Explore our portfolio of successful ICT projects in Ethiopia."
        />
        <meta
          name="twitter:image"
          content="https://www.estictsolution.com/images/projects.jpg"
        />
        <link rel="icon" href="/images/favicon_io/favicon.ico" />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/images/favicon_io/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/images/favicon_io/favicon-16x16.png"
        />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/images/favicon_io/apple-touch-icon.png"
        />
        <link rel="manifest" href="/images/favicon_io/site.webmanifest" />
        <link
          rel="canonical"
          href="https://www.estictsolutionplc.com/projects"
        />
      </Helmet>

      {/* Header JSX Start */}
      <header id="header" className="header-one">
        <div className="bg-white">
          <div className="container">
            <div className="logo-area">
              <div className="row align-items-center">
                <div className="logo col-lg-3 text-center text-lg-left mb-3 mb-md-5 mb-lg-0">
                  <a className="d-block" href="index.html">
                    {/* TODO: Replace with actual imported logoImage */}
                    <img
                      loading="lazy"
                      src={"images/logo.png"}
                      alt="Constra"
                      style={{ height: "55px" }}
                    />
                  </a>
                </div>
                <div className="col-lg-9 header-right">
                  <ul className="top-info-box">
                    <li>
                      <div className="info-box">
                        <div className="info-box-content">
                          <p className="info-box-title">Call Us</p>
                          <p className="info-box-subtitle">
                            <a href="tel:+251911407740">(+251) 911-407740</a>
                          </p>
                        </div>
                      </div>
                    </li>
                    <li>
                      <div className="info-box">
                        <div className="info-box-content">
                          <p className="info-box-title">Email Us</p>
                          <p className="info-box-subtitle">
                            <a href="mailto:info@estictsolutionplc.com">
                              info@estictsolutionplc.com
                            </a>
                          </p>
                        </div>
                      </div>
                    </li>
                    <li className="last">
                      <div className="info-box last">
                        <div className="info-box-content">
                          <p className="info-box-title">Our Location</p>
                          <p className="info-box-subtitle">
                            Addis Ababa, Ethiopia
                          </p>
                        </div>
                      </div>
                    </li>
                    <li className="header-get-a-quote">
                      <a className="btn btn-primary" href="contact.html">
                        Get A Quote
                      </a>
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
                      <li className="nav-item dropdown">
                        <a
                          href="index.html"
                          className="nav-link dropdown-toggle"
                        >
                          Home
                        </a>
                      </li>
                      <li className="nav-item dropdown">
                        <a
                          href="about.html"
                          className="nav-link dropdown-toggle"
                        >
                          About Us
                        </a>
                      </li>
                      <li className="nav-item dropdown">
                        <a
                          href="#"
                          className="nav-link dropdown-toggle"
                          data-toggle="dropdown"
                        >
                          Services <i className="fa fa-angle-down"></i>
                        </a>
                        <ul className="dropdown-menu" role="menu">
                          <li>
                            <a href="service-enterprise-network.html">
                              Enterprise Network Solutions
                            </a>
                          </li>
                          <li>
                            <a href="service-data-center.html">
                              Data Center & Power Solutions
                            </a>
                          </li>
                          <li>
                            <a href="service-cyber-security.html">
                              Cyber Security Solutions
                            </a>
                          </li>
                          <li>
                            <a href="service-software-dev.html">
                              Software Dev. & System Integrations
                            </a>
                          </li>
                          <li>
                            <a href="service-ICT-consulting.html">
                              ICT Consulting & Training
                            </a>
                          </li>
                          <li>
                            <a href="service-manage-ict.html">
                              Managed ICT Services
                            </a>
                          </li>
                        </ul>
                      </li>
                      <li className="nav-item dropdown active">
                        <a
                          href="projects.html"
                          className="nav-link dropdown-toggle"
                        >
                          Projects
                        </a>
                      </li>
                      <li className="nav-item dropdown">
                        <a
                          href="partners.html"
                          className="nav-link dropdown-toggle"
                        >
                          Partners
                        </a>
                      </li>
                      <li className="nav-item">
                        <a className="nav-link" href="contact.html">
                          Contact
                        </a>
                      </li>
                    </ul>
                  </div>
                </nav>
              </div>
            </div>
          </div>
        </div>
      </header>
      {/* Header JSX End */}

      <div
        data-aos="fade-up"
        className="banner-area"
        style={{
          backgroundImage: `url(${projectBannerImage})`,
        }}
      >
        <div className="banner-text">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="banner-heading" data-aos="fade-up">
                  <h1 className="banner-title">Projects</h1>
                  <nav aria-label="breadcrumb">
                    <ol className="breadcrumb justify-content-center">
                      <li className="breadcrumb-item">
                        <Link to="/">Home</Link>
                      </li>
                      <li className="breadcrumb-item">
                        <Link to="/projects">Projects</Link>
                      </li>
                    </ol>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Project Listing Section Start */}
      <section
        id="main-container"
        className="main-container"
        data-aos="fade-up"
      >
        <div className="container" data-aos="fade-up">
          <div className="row">
            <div className="col-12">
              <div className="shuffle-btn-group text-center mb-4">
                <label
                  className={activeFilter === "all" ? "active" : ""}
                  htmlFor="all"
                >
                  <input
                    type="radio"
                    name="shuffle-filter"
                    id="all"
                    value="all"
                    checked={activeFilter === "all"}
                    onChange={handleFilterChange}
                  />
                  Show All
                </label>
                <label
                  className={activeFilter === "osta" ? "active" : ""}
                  htmlFor="osta"
                >
                  <input
                    type="radio"
                    name="shuffle-filter"
                    id="osta"
                    value="osta"
                    checked={activeFilter === "osta"}
                    onChange={handleFilterChange}
                  />
                  OSTA
                </label>
                <label
                  className={activeFilter === "bhu" ? "active" : ""}
                  htmlFor="bhu"
                >
                  <input
                    type="radio"
                    name="shuffle-filter"
                    id="bhu"
                    value="bhu"
                    checked={activeFilter === "bhu"}
                    onChange={handleFilterChange}
                  />
                  BHU
                </label>
                <label
                  className={activeFilter === "mau" ? "active" : ""}
                  htmlFor="mau"
                >
                  <input
                    type="radio"
                    name="shuffle-filter"
                    id="mau"
                    value="mau"
                    checked={activeFilter === "mau"}
                    onChange={handleFilterChange}
                  />
                  MAU
                </label>
                <label
                  className={activeFilter === "insa" ? "active" : ""}
                  htmlFor="insa"
                >
                  <input
                    type="radio"
                    name="shuffle-filter"
                    id="insa"
                    value="insa"
                    checked={activeFilter === "insa"}
                    onChange={handleFilterChange}
                  />
                  INSA
                </label>
                <label
                  className={activeFilter === "gondar" ? "active" : ""}
                  htmlFor="gondar"
                >
                  <input
                    type="radio"
                    name="shuffle-filter"
                    id="gondar"
                    value="gondar"
                    checked={activeFilter === "gondar"}
                    onChange={handleFilterChange}
                  />
                  GONDAR
                </label>
                <label
                  className={activeFilter === "tfg" ? "active" : ""}
                  htmlFor="tfg"
                >
                  <input
                    type="radio"
                    name="shuffle-filter"
                    id="tfg"
                    value="tfg"
                    checked={activeFilter === "tfg"}
                    onChange={handleFilterChange}
                  />
                  TFG
                </label>
                <label
                  className={activeFilter === "cbe" ? "active" : ""}
                  htmlFor="cbe"
                >
                  <input
                    type="radio"
                    name="shuffle-filter"
                    id="cbe"
                    value="cbe"
                    checked={activeFilter === "cbe"}
                    onChange={handleFilterChange}
                  />
                  CBE
                </label>
                <label
                  className={activeFilter === "dku" ? "active" : ""}
                  htmlFor="dku"
                >
                  <input
                    type="radio"
                    name="shuffle-filter"
                    id="dku"
                    value="dku"
                    checked={activeFilter === "dku"}
                    onChange={handleFilterChange}
                  />
                  DKU
                </label>
                <label
                  className={activeFilter === "abmch" ? "active" : ""}
                  htmlFor="abmch"
                >
                  <input
                    type="radio"
                    name="shuffle-filter"
                    id="abmch"
                    value="abmch"
                    checked={activeFilter === "abmch"}
                    onChange={handleFilterChange}
                  />
                  ABMCH
                </label>
              </div>
              {/* project filter end */}

              <div className="row shuffle-wrapper" data-aos="fade-up">
                {projectsData
                  .filter((project) => {
                    if (activeFilter === "all") return true;
                    return project.groups.includes(activeFilter);
                  })
                  .map((project) => (
                    <div
                      key={project.id}
                      className="shuffle-item"
                      data-groups={JSON.stringify(project.groups)}
                      data-aos="fade-up"
                    >
                      <div className="row align-items-center mb-5">
                        {" "}
                        {/* project-item-wrapper equivalent */}
                        <div className="col-md-6">
                          <div className="project-img-container shadow-lg rounded">
                            <a
                              className="gallery-popup"
                              href={
                                project.galleryHref ||
                                project.imageSrc ||
                                "images/projects/default-project.jpg"
                              }
                              aria-label="project-img"
                            >
                              {" "}
                              {/* Added general fallback for galleryHref */}
                              <img
                                className="img-fluid rounded"
                                src={
                                  project.imageSrc ||
                                  "images/projects/default-project.jpg"
                                }
                                alt={project.title}
                              />{" "}
                              {/* Added general fallback for imageSrc */}
                              <span className="gallery-icon">
                                <i className="fa fa-plus"></i>
                              </span>
                            </a>
                          </div>
                        </div>
                        <div className="col-md-6 project-content">
                          <h4 className="project-item-title">
                            {project.title}
                          </h4>
                          <p className="project-cat">{project.category}</p>
                          {project.descriptionJSX}{" "}
                          {/* Directly render the JSX from data */}
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
              {/* shuffle end */}
            </div>
          </div>
          {/* Content row end */}
        </div>
        {/* Conatiner end */}
      </section>
      {/* Main Project Listing Section End */}

      {/* Footer JSX Start */}
      <footer id="footer" className="footer bg-overlay">
        <div className="footer-main">
          <div className="container">
            <div className="row justify-content-between">
              <div className="col-lg-4 col-md-6 footer-widget footer-about">
                <h3 className="widget-title">About Us</h3>
                {/* TODO: Replace with actual imported footerLogoImage */}
                <img
                  loading="lazy"
                  className="footer-logo"
                  src={"images/logo.png"}
                  alt="Constra"
                  style={{ height: "45px" }}
                />
                <p>
                  E S T ICT Solution PLC is a dynamic and innovative technology
                  company specializing in providing comprehensive ICT solutions.
                </p>
                <div className="footer-social">
                  <ul>
                    <li>
                      <a
                        href="https://facebook.com/themefisher"
                        aria-label="Facebook"
                      >
                        <i className="fab fa-facebook-f"></i>
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://twitter.com/themefisher"
                        aria-label="Twitter"
                      >
                        <i className="fab fa-twitter"></i>
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://instagram.com/themefisher"
                        aria-label="Instagram"
                      >
                        <i className="fab fa-instagram"></i>
                      </a>
                    </li>
                    <li>
                      <a
                        href="https://github.com/themefisher"
                        aria-label="Github"
                      >
                        <i className="fab fa-github"></i>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-4 col-md-6 footer-widget mt-5 mt-md-0">
                <h3 className="widget-title">Contact Us</h3>
                <div className="working-hours">
                  We are available 24/7 by fax, e-mail or by phone. You can also
                  use our quick contact form to ask a question about our
                  services.
                  <br />
                  <br /> Monday - Friday:{" "}
                  <span className="text-right">08:00 - 17:00 </span>
                  <br /> Saturday - Sunday:{" "}
                  <span className="text-right">Close</span>
                  <br />
                  <br />{" "}
                  <span className="text-right">
                    {" "}
                    <i className="fas fa-map-marker-alt"></i> Addis Ababa,
                    Ethiopia
                  </span>
                  <br />
                  <br />{" "}
                  <span className="text-right">
                    <i className="fas fa-phone"></i> +251911407740
                  </span>
                  <br />
                  <br />{" "}
                  <span className="text-right">
                    <i className="fas fa-envelope"></i>{" "}
                    info@estictsolutionplc.com
                  </span>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 mt-5 mt-lg-0 footer-widget">
                <h3 className="widget-title">Services</h3>
                <ul className="list-arrow">
                  <li>
                    <a href="service-enterprise-network.html">
                      Enterprise Network Solutions
                    </a>
                  </li>
                  <li>
                    <a href="service-data-center.html">
                      Data Center & Power Solutions
                    </a>
                  </li>
                  <li>
                    <a href="service-cyber-security.html">
                      Cyber Security Solutions
                    </a>
                  </li>
                  <li>
                    <a href="service-software-dev.html">
                      Software Dev. & System Integrations
                    </a>
                  </li>
                  <li>
                    <a href="service-ICT-consulting.html">
                      ICT Consulting & Training
                    </a>
                  </li>
                  <li>
                    <a href="service-manage-ict.html">Managed ICT Services</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="copyright">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-md-6">
                <div className="copyright-info">
                  <span>
                    Copyright &copy; {new Date().getFullYear()}, Designed &amp;
                    Developed by{" "}
                    <a href="https://themefisher.com">Themefisher</a> & E S T
                    ICT Solution PLC
                  </span>
                </div>
              </div>
              <div className="col-md-6">
                <div className="footer-menu text-center text-md-right">
                  <ul className="list-unstyled">
                    <li>
                      <a href="about.html">About</a>
                    </li>
                    <li>
                      <a href="project.html">Our projects</a>
                    </li>
                    <li>
                      <a href="contact.html">Contact</a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            {showBackToTop && (
              <div id="back-to-top" className="back-to-top position-fixed">
                <button
                  className="btn btn-primary"
                  title="Back to Top"
                  onClick={scrollToTop}
                >
                  <i className="fa fa-angle-double-up"></i>
                </button>
              </div>
            )}
          </div>
        </div>
      </footer>
      {/* Footer JSX End */}
    </>
  );
}

export default Projects;
