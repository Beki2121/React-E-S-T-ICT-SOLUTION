import React from "react";
import { Helmet } from "react-helmet";
import project from "../../assets/Images/banner/projects.jpeg";
import osta from "../../assets/Images/Projects/OSTA.jpg";
import bhu from "../../assets/Images/Projects/BHU.jpg";
import mau from "../../assets/Images/Projects/MAU-1.jpg";
import insa from "../../assets/Images/Projects/INSA.jpg";
import gondar from "../../assets/Images/Projects/Gondar.jpg";
import tfg from "../../assets/Images/Projects/TFG.jpg";
import cbe from "../../assets/Images/Projects/CBE.jpg";
import dku from "../../assets/Images/Projects/DKU.jpg";

function Projects() {
  return (
    <>
      <Helmet>
        <title>Our Projects - E S T ICT SOLUTION PLC</title>
        <meta
          name="description"
          content="Explore our successful ICT projects and solutions delivered across Ethiopia."
        />
        <meta
          property="og:title"
          content="Our Projects - E S T ICT SOLUTION PLC"
        />
        <meta
          property="og:description"
          content="Explore our successful ICT projects and solutions delivered across Ethiopia."
        />
        <meta
          property="og:image"
          content="https://www.estictsolution.com/images/projects.jpg"
        />
        <meta
          property="og:url"
          content="https://www.estictsolution.com/projects"
        />
        <link rel="canonical" href="https://www.estictsolution.com/projects" />
      </Helmet>
      <div
        data-aos="fade-up"
        className="banner-area"
        style={{
          backgroundImage: `url(${project})`,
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
                        <a href="./index.html">Home</a>
                      </li>
                      <li className="breadcrumb-item">
                        <a href="./projects.html">Projects</a>
                      </li>
                    </ol>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section
        id="main-container"
        className="main-container"
        data-aos="fade-up"
      >
        <div className="container" data-aos="fade-up">
          <div className="row">
            <div className="col-12">
              <div className="shuffle-btn-group text-center mb-4">
                <label className="active" htmlFor="all">
                  <input
                    type="radio"
                    name="shuffle-filter"
                    id="all"
                    value="all"
                    defaultChecked={true}
                  />
                  Show All
                </label>
                <label htmlFor="osta">
                  <input
                    type="radio"
                    name="shuffle-filter"
                    id="osta"
                    value="osta"
                  />
                  OSTA
                </label>
                <label htmlFor="bhu">
                  <input
                    type="radio"
                    name="shuffle-filter"
                    id="bhu"
                    value="bhu"
                  />
                  BHU
                </label>
                <label htmlFor="mau">
                  <input
                    type="radio"
                    name="shuffle-filter"
                    id="mau"
                    value="mau"
                  />
                  MAU
                </label>
                <label htmlFor="insa">
                  <input
                    type="radio"
                    name="shuffle-filter"
                    id="insa"
                    value="insa"
                  />
                  INSA
                </label>
                <label htmlFor="gondar">
                  <input
                    type="radio"
                    name="shuffle-filter"
                    id="gondar"
                    value="gondar"
                  />
                  GONDAR
                </label>
                <label htmlFor="tfg">
                  <input
                    type="radio"
                    name="shuffle-filter"
                    id="tfg"
                    value="tfg"
                  />
                  TFG
                </label>
                <label htmlFor="cbe">
                  <input
                    type="radio"
                    name="shuffle-filter"
                    id="cbe"
                    value="cbe"
                  />
                  CBE
                </label>
                <label htmlFor="dku">
                  <input
                    type="radio"
                    name="shuffle-filter"
                    id="dku"
                    value="dku"
                  />
                  DKU
                </label>
              </div>

              <div className="row shuffle-wrapper" data-aos="fade-up">
                <div className="col-12 shuffle-sizer" data-aos="fade-up"></div>

                {/* OSTA Project */}
                <div
                  className="col-lg-6 col-md-12 shuffle-item"
                  data-groups='["osta"]'
                >
                  <div className="row align-items-center mb-5">
                    <div className="col-md-6">
                      <div className="project-img-container shadow-lg rounded">
                        <a className="gallery-popup" href={osta}>
                          <img
                            className="img-fluid rounded"
                            src={osta}
                            alt="OSTA Headquarters"
                          />
                          <span className="gallery-icon">
                            <i className="fa fa-plus"></i>
                          </span>
                        </a>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <h4 className="project-item-title">
                        For OSTA Headquarter
                      </h4>
                      <p className="project-cat">OSTA</p>
                      <p>
                        Completed Smart Data Center for Oromia Science and
                        Technology Authority Head Office.
                      </p>
                    </div>
                  </div>
                </div>

                {/* BHU Project */}
                <div
                  className="col-lg-6 col-md-12 shuffle-item"
                  data-groups='["bhu"]'
                >
                  <div className="row align-items-center mb-5">
                    <div className="col-md-6">
                      <div className="project-img-container shadow-lg rounded">
                        <a className="gallery-popup" href={bhu}>
                          <img
                            className="img-fluid rounded"
                            src={bhu}
                            alt="Bule Hora University"
                          />
                          <span className="gallery-icon">
                            <i className="fa fa-plus"></i>
                          </span>
                        </a>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <h3 className="project-item-title">
                        Bule Hora University
                      </h3>
                      <p className="project-cat">BHU</p>
                      <p>
                        Completed installation, configuration, testing, and
                        commissioning of data centers project.
                      </p>
                    </div>
                  </div>
                </div>

                {/* MAU Project */}
                <div
                  className="col-lg-6 col-md-12 shuffle-item"
                  data-groups='["mau"]'
                >
                  <div className="row align-items-center mb-5">
                    <div className="col-md-6">
                      <div className="project-img-container shadow-lg rounded">
                        <a className="gallery-popup" href={mau}>
                          <img
                            className="img-fluid rounded"
                            src={mau}
                            alt="Mekdela Amba University"
                          />
                          <span className="gallery-icon">
                            <i className="fa fa-plus"></i>
                          </span>
                        </a>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <h3 className="project-item-title">
                        Mekdela-Amba University
                      </h3>
                      <p className="project-cat">MAU</p>
                      <p>
                        Ongoing project of Design and Implementation of a Smart
                        Data Center and Local Area Network (LAN).
                      </p>
                    </div>
                  </div>
                </div>

                {/* INSA Project */}
                <div
                  className="col-lg-6 col-md-12 shuffle-item"
                  data-groups='["insa"]'
                >
                  <div className="row align-items-center mb-5">
                    <div className="col-md-6">
                      <div className="project-img-container shadow-lg rounded">
                        <a className="gallery-popup" href={insa}>
                          <img
                            className="img-fluid rounded"
                            src={insa}
                            alt="INSA Data Center"
                          />
                          <span className="gallery-icon">
                            <i className="fa fa-plus"></i>
                          </span>
                        </a>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <h3 className="project-item-title">INSA Data Center</h3>
                      <p className="project-cat">INSA</p>
                      <p>
                        We have Completed two data centers (Smart Data Center
                        and PKI) with technology partners and installed network
                        ports (Nodes) for a new building office.
                      </p>
                    </div>
                  </div>
                </div>

                {/* GONDAR Project */}
                <div
                  className="col-lg-6 col-md-12 shuffle-item"
                  data-groups='["gondar"]'
                >
                  <div className="row align-items-center mb-5">
                    <div className="col-md-6">
                      <div className="project-img-container shadow-lg rounded">
                        <a className="gallery-popup" href={gondar}>
                          <img
                            className="img-fluid rounded"
                            src={gondar}
                            alt="Gondar University"
                          />
                          <span className="gallery-icon">
                            <i className="fa fa-plus"></i>
                          </span>
                        </a>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <h3 className="project-item-title">Gondar University</h3>
                      <p className="project-cat">UoG</p>
                      <p>Ongoing project of ICT consulting.</p>
                    </div>
                  </div>
                </div>

                {/* TFG Project */}
                <div
                  className="col-lg-6 col-md-12 shuffle-item"
                  data-groups='["tfg"]'
                >
                  <div className="row align-items-center mb-5">
                    <div className="col-md-6">
                      <div className="project-img-container shadow-lg rounded">
                        <a className="gallery-popup" href={tfg}>
                          <img
                            className="img-fluid rounded"
                            src={tfg}
                            alt="TFG Headquarters"
                          />
                          <span className="gallery-icon">
                            <i className="fa fa-plus"></i>
                          </span>
                        </a>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <h3 className="project-item-title">
                        TFG General Trading
                      </h3>
                      <p className="project-cat">TFG</p>
                      <p>
                        Deployed Diesel Generator (DG) for the new building with
                        all power system connections.
                      </p>
                    </div>
                  </div>
                </div>

                {/* CBE Project */}
                <div
                  className="col-lg-6 col-md-12 shuffle-item"
                  data-groups='["cbe"]'
                >
                  <div className="row align-items-center mb-5">
                    <div className="col-md-6">
                      <div className="project-img-container shadow-lg rounded">
                        <a className="gallery-popup" href={cbe}>
                          <img
                            className="img-fluid rounded"
                            src={cbe}
                            alt="CBE Headquarters"
                          />
                          <span className="gallery-icon">
                            <i className="fa fa-plus"></i>
                          </span>
                        </a>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <h3 className="project-item-title">For CBE Branchs</h3>
                      <p className="project-cat">CBE</p>
                      <p>
                        Ongoing project of security camera installation for over
                        25 branches.
                      </p>
                    </div>
                  </div>
                </div>

                {/* DKU Project */}
                <div
                  className="col-lg-6 col-md-12 shuffle-item"
                  data-groups='["dku"]'
                >
                  <div className="row align-items-center mb-5">
                    <div className="col-md-6">
                      <div className="project-img-container shadow-lg rounded">
                        <a className="gallery-popup" href={dku}>
                          <img
                            className="img-fluid rounded"
                            src={dku}
                            alt="Debark University"
                          />
                          <span className="gallery-icon">
                            <i className="fa fa-plus"></i>
                          </span>
                        </a>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <h3 className="project-item-title">Debark University</h3>
                      <p className="project-cat">DKU</p>
                      <p>
                        Ongoing projects of Design and Implementation of Mini
                        Data Center, Local Area (LAN), and Wireless Local Area
                        Network (WLAN).
                      </p>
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

export default Projects;
