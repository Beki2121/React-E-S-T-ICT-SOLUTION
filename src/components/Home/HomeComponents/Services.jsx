import React from "react";
import { Link } from "react-router-dom"; 
import ens from "../../../assets/images/icon-image/Enterpruner.jpg";
import consult from "../../../assets/images/icon-image/consultancy.webp";
import manage from "../../../assets/images/icon-image/managment.webp";
import datacenter from "../../../assets/images/icon-image/Datacenter.png";
import training from "../../../assets/images/icon-image/service-icon5.webp";
import software from "../../../assets/images/icon-image/softwar.png";
import ENS from "../../../assets/images/services/enterprise-network-bg.jpg";
import CONSULT from "../../../assets/images/services/consultancy2.jpg";
import MANAGE from "../../../assets/images/services/manage2.jpg";
import DATACENTER from "../../../assets/images/services/dataCenter.jpeg";
import TRAINING from "../../../assets/images/services/Training.jpg";
import SOFTWARE from "../../../assets/Images/services/developer.jpg";
function Services() {
  return (
    <>
      <section
        data-aos="fade-up"
        id="ts-service-area"
        className="ts-service-area pb-0 align-items-center"
      >
        <div className="container">
          <div className="row text-center">
            <div className="col-12">
              <h2 className="section-title zoom">We Are Specialists In</h2>
              <h3 className="section-sub-title zoom">What We Do</h3>
            </div>
          </div>
          {/*/ Title row end */}

          {/* Service 1 */}
          <div className="row" data-aos="fade-up">
            <div className="col-lg-6 col-sm-12" data-aos="fade-right">
              <div className="ts-service-box d-flex">
                <div className="ts-service-box-img zoom">
                  <img loading="lazy" src={ens} alt="service-icon" />
                </div>
                <div className="ts-service-box-info">
                  <h3 className="service-box-title">
                    <Link
                      to="/services/enterprise-network"
                      className="btn btn-primary zoom"
                    >
                      Enterprise Network Solutions
                    </Link>
                  </h3>
                  <p>
                    We design, implement, and manage reliable and secure network
                    infrastructures tailored to your business needs. Our
                    solutions ensure robust connectivity and performance,
                    minimizing downtime and optimizing productivity.
                  </p>
                  <ul className="custom-bullets zoom">
                    <li>
                      <strong>Network Design & Architecture</strong>
                    </li>
                    <li>
                      <strong>LAN/WAN Solutions</strong>
                    </li>
                    <li>
                      <strong>Wireless Networking</strong>
                    </li>
                    <li>
                      <strong>Data Center Networking</strong>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-sm-12 col-lg-6" data-aos="fade-left">
              <img
                className="custom-rounded"
                src={ENS}
                height="320px "
                width="550px"
                alt="Enterprise Network Solutions"
              />
            </div>
          </div>
          {/* Service 1 end */}

          <br />
          <br />

          {/* Service 2 */}
          <div className="row" data-aos="fade-up">
            <div className="col-lg-6 col-sm-12" data-aos="fade-right">
              <div className="ts-service-box d-flex">
                <div className="ts-service-box-img zoom">
                  <img loading="lazy" src={consult} alt="service-icon" />
                </div>
                <div className="ts-service-box-info">
                  <h3 className="service-box-title">
                    <Link
                      to="/services/ict-consultancy"
                      className="btn btn-primary zoom"
                    >
                      ICT Consultancy Services
                    </Link>
                  </h3>
                  <p>
                    Our consultancy team brings years of experience in the ICT
                    field to help organizations plan and execute their
                    technology roadmaps. We provide strategic advice and
                    technical expertise to ensure that your ICT investments
                    align with your business goals.
                  </p>
                  <ul className="custom-bullets zoom">
                    <li>
                      <strong>Infrastructure Audits & Assessments</strong>
                    </li>
                    <li>
                      <strong>Technology Roadmaps</strong>
                    </li>
                    <li>
                      <strong>Cloud Migration</strong>
                    </li>
                    <li>
                      <strong>IT Service Management (ITSM)</strong>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-sm-12" data-aos="fade-left">
              <img
                className="custom-rounded"
                src={CONSULT}
                height="320px "
                width="550px"
                alt="ICT Consultancy Services"
              />
            </div>
          </div>
          {/* Service 2 end */}

          <br />
          <br />

          {/* Service 3 */}
          <div className="row" data-aos="fade-up">
            <div className="col-lg-6 col-sm-12" data-aos="fade-right">
              <div className="ts-service-box d-flex">
                <div className="ts-service-box-img zoom">
                  <img loading="lazy" src={manage} alt="service-icon" />
                </div>
                <div className="ts-service-box-info">
                  <h3 className="service-box-title">
                    <Link
                      to="/services/managed-ict"
                      className="btn btn-primary zoom"
                    >
                      Managed ICT Services
                    </Link>
                  </h3>
                  <p>
                    Our managed services model ensures that your business can
                    focus on core activities while we handle the complexity of
                    managing and optimizing your IT systems. We provide 24/7
                    support and proactive monitoring to keep your operations
                    running smoothly.
                  </p>
                  <ul className="custom-bullets zoom">
                    <li>
                      <strong>Proactive Network Monitoring</strong>
                    </li>
                    <li>
                      <strong>Cybersecurity Solutions</strong>
                    </li>
                    <li>
                      <strong>Disaster Recovery & Business Continuity</strong>
                    </li>
                    <li>
                      <strong>Help Desk & Support</strong>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-sm-12" data-aos="fade-left">
              <img
                className="custom-rounded"
                src={MANAGE}
                height="345px "
                width="550px"
                alt="Managed ICT Services"
              />
            </div>
          </div>
          {/* Service 3 end */}

          <br />
          <br />

          {/* Service 4 */}
          <div className="row" data-aos="fade-up">
            <div className="col-lg-6 col-sm-12" data-aos="fade-right">
              <div className="ts-service-box d-flex">
                <div className="ts-service-box-img zoom">
                  <img loading="lazy" src={datacenter} alt="service-icon" />
                </div>
                <div className="ts-service-box-info">
                  <h3 className="service-box-title">
                    <Link
                      to="/services/data-center"
                      className="btn btn-primary zoom"
                    >
                      Data Center Facility Solutions
                    </Link>
                  </h3>
                  <p>
                    Our expertise in data center infrastructure ensures that
                    your business-critical applications and data are housed in
                    secure, reliable, and highly available environments.
                  </p>
                  <ul className="custom-bullets zoom">
                    <li>
                      <strong>Planning & Optimization</strong>
                    </li>
                    <li>
                      <strong>Server & Storage Solutions</strong>
                    </li>
                    <li>
                      <strong>Virtualization</strong>
                    </li>
                    <li>
                      <strong>Cooling & Power Solutions</strong>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-sm-12" data-aos="fade-left">
              <img
                className="custom-rounded"
                src={DATACENTER}
                height="300px "
                width="550px"
                alt="Data Center Facility Solutions"
              />
            </div>
          </div>
          {/* Service 4 end */}

          <br />
          <br />

          {/* Service 5 */}
          <div className="row" data-aos="fade-up">
            <div className="col-lg-6 col-sm-12" data-aos="fade-right">
              <div className="ts-service-box d-flex">
                <div className="ts-service-box-img zoom">
                  <img loading="lazy" src={training} alt="service-icon" />
                </div>
                <div className="ts-service-box-info">
                  <h3 className="service-box-title">
                    <Link
                      to="/services/training"
                      className="btn btn-primary zoom"
                    >
                      Training and Capacity Building
                    </Link>
                  </h3>
                  <p>
                    We offer a wide range of professional training programs to
                    empower your IT staff with the skills and knowledge they
                    need to manage and optimize ICT infrastructure. Our training
                    sessions are led by certified experts with real-world
                    experience.
                  </p>
                  <ul className="custom-bullets zoom">
                    <li>
                      <strong>Certified Training Programs</strong>
                    </li>
                    <li>
                      <strong>Custom Training</strong>
                    </li>
                    <li>
                      <strong>Data Center Training</strong>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-sm-12" data-aos="fade-left">
              <img
                className="custom-rounded"
                src={TRAINING}
                height="300px "
                width="550px"
                alt="Training and Capacity Building"
              />
            </div>
          </div>
          {/* Service 5 end */}
          {/* Service 6 */}
          <div className="row mt-5" data-aos="fade-up">
            <div className="col-lg-6 col-sm-12" data-aos="fade-right">
              <div className="ts-service-box d-flex">
                <div className="ts-service-box-img zoom">
                  <img loading="lazy" src={software} alt="service-icon" />
                </div>
                <div className="ts-service-box-info">
                  <h3 className="service-box-title">
                    <Link
                      to="/services/data-center"
                      className="btn btn-primary zoom"
                    >
                      Software Services
                    </Link>
                  </h3>
                  <p>
                    Unlock the full potential of your business with our
                    comprehensive software services. From custom application
                    development to seamless software integration and robust
                    maintenance, we provide tailored solutions to meet your
                    unique needs and drive efficiency.
                  </p>
                  <ul className="custom-bullets zoom">
                    <li>
                      <strong>Custom Application Development</strong>
                    </li>
                    <li>
                      <strong>Software Integration</strong>
                    </li>
                    <li>
                      <strong>Software Maintenance and Support</strong>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-lg-6 col-sm-12" data-aos="fade-left">
              <img
                className="custom-rounded"
                src={SOFTWARE}
                height="300px"
                width="550px"
                alt="Software Services"
              />
            </div>
          </div>
          {/* Service 6 end */}
        </div>
        {/*/ Container end */}
      </section>
    </>
  );
}

export default Services;
