import React from "react";
import { Helmet } from "react-helmet";
import about from "../../assets/Images/banner/about-usssss.jpeg";
import mission from "../../assets/Images/Mission.jpg";
import vision from "../../assets/Images/vision.png";
import rahel from "../../assets/Images/OurTeams/Rahel.jpg";
import addisu from "../../assets/Images/OurTeams/Addisu.jpg";
function About() {
  return (
    <>
      <Helmet>
        <title>About Us - E S T ICT SOLUTION PLC</title>
        <meta
          name="description"
          content="Learn more about E S T ICT SOLUTION PLC, our mission, and our expertise in ICT consulting and solutions in Ethiopia."
        />
        <meta property="og:title" content="About Us - E S T ICT SOLUTION PLC" />
        <meta
          property="og:description"
          content="Learn more about E S T ICT SOLUTION PLC, our mission, and our expertise in ICT consulting and solutions in Ethiopia."
        />
        <meta
          property="og:image"
          content="https://www.estictsolution.com/images/about.jpg"
        />
        <meta
          property="og:url"
          content="https://www.estictsolution.com/about"
        />
        <link rel="canonical" href="https://www.estictsolution.com/about" />
      </Helmet>
      <div
        data-aos="fade-up"
        className="banner-area"
        style={{
          backgroundImage: `url(${about})`,
        }}
      >
        <div className="banner-text">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="banner-heading">
                  <h1 className="banner-title " data-aos="fade-up">
                    About Us
                  </h1>
                  <nav aria-label="breadcrumb">
                    <ol className="breadcrumb justify-content-center">
                      <li className="breadcrumb-item">
                        <a href="" data-aos="fade-up">
                          Home
                        </a>
                      </li>
                      <li
                        className="breadcrumb-item active"
                        aria-current="page"
                        data-aos="fade-up"
                      >
                        About Us
                      </li>
                    </ol>
                  </nav>
                </div>
              </div>
              {/* Col end */}
            </div>
            {/* Row end */}
          </div>
          {/* Container end */}
        </div>
        {/* Banner text end */}
      </div>
      {/* Banner area end */}

      <section
        id="main-container"
        className="main-container"
        data-aos="fade-up"
      >
        <div className="container">
          {/* Who We Are Section */}
          <div className="who-we-are-section">
            <h1 className="column-title text-center zoom">Who We Are</h1>
            <div className="styled-description">
              <p>
                Founded by
                <strong>Mr. Eyuel Tirsite, E S T ICT SOLUTION PLC</strong> is
                driven by the mission to transform Ethiopia's ICT landscape. As
                a trusted partner, we specialize in delivering high-performance
                and scalable network solutions, enterprise-level networking,
                data center infrastructure, and managed ICT services, all
                tailored to improve operational efficiency, reduce downtime, and
                enhance security for businesses ranging from SMEs to large
                corporations.
              </p>
            </div>
          </div>

          {/* Mission and Vision Section */}
          <h3 className="zoom into-sub-title text-center mb-5">
            <strong>Mission and Vision</strong>
          </h3>
          <div className="row" data-aos="fade-up">
            {/* Mission Card */}
            <div className="col-lg-6 mb-4">
              <div className="card custom-card">
                <img
                  className="card-img-top custom-rounded"
                  src={mission}
                  alt="Mission"
                />
                <div className="card-body styled-text">
                  <div className="card-text ">
                    To provide world-class ICT solutions that empower
                    businesses, enhancing operational efficiency, security, and
                    scalability while driving innovation and digital
                    transformation in Africa.
                  </div>
                </div>
              </div>
            </div>

            {/* Vision Card */}
            <div className="col-lg-6 mb-4">
              <div className="card custom-card">
                <img
                  className="card-img-top custom-rounded"
                  src={vision}
                  alt="Vision"
                />
                <div className="card-body styled-text">
                  <div className="card-text">
                    To be a leader in the African ICT sector, recognized for
                    delivering top-tier, innovative, and secure technology
                    solutions that enable businesses to thrive in an
                    increasingly digital world.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Core Values Section */}
          <div className="col-lg mt-4 mt-lg-0" data-aos="fade-up">
            <h3 className="into-sub-title text-center mb-5 zoom">
              <strong>Our Core Values</strong>
            </h3>
            <div className="row">
              {/* Customer Focus */}
              <div className="col-lg-4 col-md-6 mb-4 " data-aos="fade-up">
                <div className="value-card text-center ">
                  <div className="value-icon">
                    <i className="fas fa-users"></i>
                  </div>
                  <h4 className="value-title">Customer Focus</h4>
                  <p className="value-text zoom">
                    We listen to our customers’ needs and deliver solutions that
                    exceed expectations.
                  </p>
                </div>
              </div>

              {/* Innovation */}
              <div className="col-lg-4 col-md-6 mb-4" data-aos="fade-up">
                <div className="value-card text-center">
                  <div className="value-icon">
                    <i className="fas fa-lightbulb"></i>
                  </div>
                  <h4 className="value-title">Innovation</h4>
                  <p className="value-text zoom">
                    We constantly seek new technologies to offer groundbreaking
                    solutions to our clients.
                  </p>
                </div>
              </div>

              {/* Integrity */}
              <div className="col-lg-4 col-md-6 mb-4" data-aos="fade-up">
                <div className="value-card text-center">
                  <div className="value-icon">
                    <i className="fas fa-handshake"></i>
                  </div>
                  <h4 className="value-title">Integrity</h4>
                  <p className="value-text zoom">
                    We conduct business with transparency, honesty, and respect
                    for our clients, partners, and employees.
                  </p>
                </div>
              </div>

              {/* Excellence */}
              <div className="col-lg-4 col-md-6 mb-4" data-aos="fade-up">
                <div className="value-card text-center">
                  <div className="value-icon">
                    <i className="fas fa-award"></i>
                  </div>
                  <h4 className="value-title">Excellence</h4>
                  <p className="value-text zoom">
                    We are committed to delivering high-quality services and
                    products that stand the test of time.
                  </p>
                </div>
              </div>

              {/* Sustainability */}
              <div className="col-lg-4 col-md-6 mb-4" data-aos="fade-up">
                <div className="value-card text-center">
                  <div className="value-icon">
                    <i className="fas fa-leaf"></i>
                  </div>
                  <h4 className="value-title">Sustainability</h4>
                  <p className="value-text zoom">
                    We strategically promote and implement eco-friendly and
                    sustainable ICT solutions.
                  </p>
                </div>
              </div>

              {/* Collaboration */}
              <div className="col-lg-4 col-md-6 mb-4" data-aos="fade-up">
                <div className="value-card text-center">
                  <div className="value-icon">
                    <i className="fas fa-users-cog"></i>
                  </div>
                  <h4 className="value-title">Collaboration</h4>
                  <p className="value-text zoom">
                    Our partnerships tightly integrate clients and tech
                    providers for shared success.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Container end */}
      </section>
      <div className="team-section container" data-aos="fade-up">
        <h1 className="team-title text-center">Our Team</h1>
        <p className="team-description text-center">
          Our team is composed of highly skilled professionals with extensive
          experience in the ICT sector. We are committed to delivering
          innovative solutions that meet the unique needs of our clients.
        </p>
        <div className="team-cards">
          <div className="team-card">
            <div className="team-card-content">
              <img src={rahel} alt="Rahel" />
              <div className="team-card-info">
                <h3 className="team-card-name">RAHEL GETACHEW</h3>
                <p className="team-card-position">Chief Marketing Officer</p>
              </div>
            </div>
          </div>
          <div className="team-card">
            <div className="team-card-content">
              <img src={addisu} alt="Addisu" />
              <div className="team-card-info">
                <h3 className="team-card-name">ADDISU FANTAHUN</h3>
                <p className="team-card-position">Chief Technical Officer</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default About;
