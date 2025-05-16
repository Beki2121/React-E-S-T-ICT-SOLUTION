import React from 'react'
import telecomIndustry from "../../../assets/images/industries/Telecom.jpeg";
import bankingIndustry from "../../../assets/images/industries/Bank.jpeg";
import healthcareIndustry from "../../../assets/images/industries/Health.jpeg";
import governmentIndustry from "../../../assets/images/industries/Gov.jpeg";
import manufacturingIndustry from "../../../assets/images/industries/Manufacture.jpeg";
import educationIndustry from "../../../assets/images/industries/Education.jpeg";
function IndustriesWeServe() {
  return (
    <>
        <section id="Industries" className="news" data-aos="fade-up">
                      <div className="container">
                        <div className="row text-center">
                          <div className="col-12">
                            <h3 className="section-sub-title text-center zoom">
                              Industries We Serve
                            </h3>
                          </div>
                        </div>
                        {/*/ Title row end */}
              
                        <div className="row" data-aos="fade-up">
                          <div className="col-lg-4 col-md-4 mb-4">
                            <div className="latest-post">
                              <div className="latest-post-media">
                                <a href="#!" className="latest-post-img">
                                  <img
                                    loading="lazy"
                                    className="img-fluid"
                                    src={telecomIndustry}
                                    alt="img"
                                  />
                                </a>
                              </div>
                              <div className="post-body">
                                <h4 className="post-title">
                                  <a href="#!" className="d-inline-block">
                                    Telecom
                                  </a>
                                </h4>
                                <div className="latest-post-meta">
                                  <span className="post-item-date">
                                    <i className="fa fa-clock-o"></i>End-to-end networking
                                    solutions for seamless communication.
                                  </span>
                                </div>
                              </div>
                            </div>
                            {/* Latest post end */}
                          </div>
                          {/* 1st post col end */}
              
                          <div className="col-lg-4 col-md-4 mb-4" data-aos="fade-up">
                            <div className="latest-post">
                              <div className="latest-post-media">
                                <a href="#!" className="latest-post-img">
                                  <img
                                    loading="lazy"
                                    className="img-fluid"
                                    src={bankingIndustry}
                                    alt="img"
                                  />
                                </a>
                              </div>
                              <div className="post-body">
                                <h4 className="post-title">
                                  <a href="#!" className="d-inline-block">
                                    Banking and Financial Services
                                  </a>
                                </h4>
                                <div className="latest-post-meta">
                                  <span className="post-item-date">
                                    <i className="fa fa-clock-o"></i>High-security
                                    infrastructure crucially serves to protect sensitive data.
                                  </span>
                                </div>
                              </div>
                            </div>
                            {/* Latest post end */}
                          </div>
                          <div className="col-lg-4 col-md-4 mb-4" data-aos="fade-up">
                            <div className="latest-post">
                              <div className="latest-post-media">
                                <a href="#!" className="latest-post-img">
                                  <img
                                    loading="lazy"
                                    className="img-fluid"
                                    src={healthcareIndustry}
                                    alt="img"
                                  />
                                </a>
                              </div>
                              <div className="post-body">
                                <h4 className="post-title">
                                  <a href="#!" className="d-inline-block">
                                    Healthcare
                                  </a>
                                </h4>
                                <div className="latest-post-meta">
                                  <span className="post-item-date">
                                    <i className="fa fa-clock-o"></i>Robust systems that
                                    ensure data privacy and uptime in critical environments.
                                  </span>
                                </div>
                              </div>
                            </div>
                            {/* Latest post end */}
                          </div>
                          <div className="col-lg-4 col-md-4 mb-4" data-aos="fade-up">
                            <div className="latest-post">
                              <div className="latest-post-media">
                                <a href="#!" className="latest-post-img">
                                  <img
                                    loading="lazy"
                                    className="img-fluid"
                                    src={governmentIndustry}
                                    alt="img"
                                  />
                                </a>
                              </div>
                              <div className="post-body">
                                <h4 className="post-title">
                                  <a href="#!" className="d-inline-block">
                                    Government & Public Sector
                                  </a>
                                </h4>
                                <div className="latest-post-meta">
                                  <span className="post-item-date">
                                    <i className="fa fa-clock-o"></i>Scalable and secure IT
                                    solutions for government entities.
                                  </span>
                                </div>
                              </div>
                            </div>
                            {/* Latest post end */}
                          </div>
                          <div className="col-lg-4 col-md-4 mb-4" data-aos="fade-up">
                            <div className="latest-post">
                              <div className="latest-post-media">
                                <a href="#!" className="latest-post-img">
                                  <img
                                    loading="lazy"
                                    className="img-fluid"
                                    src={manufacturingIndustry}
                                    alt="img"
                                  />
                                </a>
                              </div>
                              <div className="post-body">
                                <h4 className="post-title">
                                  <a href="#!" className="d-inline-block">
                                    Manufacturing
                                  </a>
                                </h4>
                                <div className="latest-post-meta">
                                  <span className="post-item-date">
                                    <i className="fa fa-clock-o"></i>Smart networks enabling
                                    automated data interchange throughout production.
                                  </span>
                                </div>
                              </div>
                            </div>
                            {/* Latest post end */}
                          </div>
                          <div className="col-lg-4 col-md-4 mb-4" data-aos="fade-up">
                            <div className="latest-post">
                              <div className="latest-post-media">
                                <a href="#!" className="latest-post-img">
                                  <img
                                    loading="lazy"
                                    className="img-fluid"
                                    src={educationIndustry}
                                    alt="img"
                                  />
                                </a>
                              </div>
                              <div className="post-body">
                                <h4 className="post-title">
                                  <a href="#!" className="d-inline-block">
                                    Education
                                  </a>
                                </h4>
                                <div className="latest-post-meta">
                                  <span className="post-item-date">
                                    <i className="fa fa-clock-o"></i>Reliable infrastructure
                                    for modern e-learning solutions and digital education.
                                  </span>
                                </div>
                              </div>
                            </div>
                            {/* Latest post end */}
                          </div>
                        </div>
                      </div>
                      {/*/ Container end */}
                    </section>
    </>
  )
}

export default IndustriesWeServe