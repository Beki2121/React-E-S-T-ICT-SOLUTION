import React, { useState } from "react";
import { Helmet } from "react-helmet";
import contact from "../../assets/Images/banner/contact12345.jpeg";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true); // Start loading
    try {
      const response = await fetch("http://localhost:3000/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to send message. Please try again.");
      }

      setIsSubmitted(true);
    } catch (err) {
      if (err.message === "Failed to fetch") {
        setError("Failed to send message");
      } else {
        setError(err.message);
      }
    } finally {
      setIsLoading(false); // Stop loading
    }
  };

  const handleBackToForm = () => {
    setIsSubmitted(false);
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
    setError(null);
  };

  return (
    <>
      <Helmet>
        <title>Contact Us - E S T ICT SOLUTION PLC</title>
        <meta
          name="description"
          content="Get in touch with E S T ICT SOLUTION PLC for expert ICT consulting and solutions in Ethiopia."
        />
        <meta
          property="og:title"
          content="Contact Us - E S T ICT SOLUTION PLC"
        />
        <meta
          property="og:description"
          content="Get in touch with E S T ICT SOLUTION PLC for expert ICT consulting and solutions in Ethiopia."
        />
        <meta
          property="og:image"
          content="https://www.estictsolution.com/images/contact.jpg"
        />
        <meta
          property="og:url"
          content="https://www.estictsolution.com/contact"
        />
        <link rel="canonical" href="https://www.estictsolution.com/contact" />
      </Helmet>
      <div
        data-aos="fade-up"
        className="banner-area"
        style={{
          backgroundImage: `url(${contact})`,
        }}
      >
        <div className="banner-text">
          <div className="container">
            <div className="row">
              <div className="col-lg-12">
                <div className="banner-heading" data-aos="fade-up">
                  <h1 className="banner-title">Contact Us</h1>
                  <nav aria-label="breadcrumb">
                    <ol className="breadcrumb justify-content-center">
                      <li className="breadcrumb-item">
                        <a href="/index.html">Home</a>
                      </li>
                      <li
                        className="breadcrumb-item active"
                        aria-current="page"
                      >
                        <a href="./contact.html">Contact Us</a>
                      </li>
                    </ol>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="gap-60"></div>
      <div class="row text-center" data-aos="fade-up">
        <div class="col-12">
          <h2 class="section-title">Reaching our Office</h2>
          <h3 class="section-sub-title">Find Our Location</h3>
        </div>
      </div>
      <div className="row" data-aos="fade-up">
        <div className="col-md-4">
          <div className="ts-service-box-bg text-center h-100">
            <span className="ts-service-icon icon-round">
              <i className="fas fa-map-marker-alt mr-0"></i>
            </span>
            <div className="ts-service-box-content">
              <h4>Visit Our Office</h4>
              <p>
                <a
                  href="https://www.google.com/maps/@8.9898751,38.7945503,125m/data=!3m1!1e3?entry=ttu&g_ep=EgoyMDI1MDQyMC4wIKXMDSoJLDEwMjExNDU1SAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <strong>ADDIS ABABA, ETHIOPIA</strong>
                </a>
              </p>
            </div>
          </div>
        </div>
        {/* Col 1 end */}

        <div className="col-md-4" data-aos="fade-up">
          <div className="ts-service-box-bg text-center h-100">
            <span className="ts-service-icon icon-round">
              <i className="fa fa-envelope mr-0"></i>
            </span>
            <div className="ts-service-box-content">
              <h4>Email Us</h4>
              <p>
                <a href="mailto:info@estictsolution.et">
                  <strong>info@estictsolution.et</strong>
                </a>
              </p>
            </div>
          </div>
        </div>
        {/* Col 2 end */}

        <div className="col-md-4" data-aos="fade-up">
          <div className="ts-service-box-bg text-center h-100">
            <span className="ts-service-icon icon-round">
              <i className="fa fa-phone-square mr-0"></i>
            </span>
            <div className="ts-service-box-content">
              <h4>Call Us</h4>
              <p>
                <a href="tel:+251-913820682">
                  <strong>+251-913820682</strong>
                </a>
              </p>
            </div>
          </div>
        </div>
        {/* Col 3 end */}
      </div>
      {/* 1st row end */}

      <div className="gap-60"></div>

      <iframe
        data-aos="fade-up"
        id="map"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d187.61162892468795!2d38.794198549366214!3d8.989962468671338!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85cd5b2c196d%3A0x489d0aab80bee0e0!2sGorilla%20Media!5e1!3m2!1sen!2set!4v1730188726958!5m2!1sen!2set"
        width="1200"
        height="450"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>

      <section
        id="main-container"
        className="main-container"
        data-aos="fade-up"
      >
        <div className="container">
          <div className="row text-center">
            <div className="col-md-12">
              {error && (
                <div
                  style={{
                    backgroundColor: "#ffcccc",
                    color: "#cc0000",
                    padding: "20px",
                    borderRadius: "5px",
                    textAlign: "center",
                    fontWeight: "bold",
                    marginTop: "20px",
                  }}
                >
                  {error}
                </div>
              )}
              {!isSubmitted ? (
                <>
                  <h3 className="column-title">We'd Love to Hear From You</h3>
                  <form
                    id="contact-form"
                    onSubmit={handleSubmit}
                    className="styled-contact-form"
                  >
                    <div className="row">
                      <div className="col-md-4" data-aos="fade-up">
                        <div className="form-group">
                          <label htmlFor="name">Your Name</label>
                          <input
                            className="form-control form-control-name"
                            name="name"
                            id="name"
                            placeholder="Enter your full name"
                            type="text"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            aria-required="true"
                          />
                        </div>
                      </div>
                      <div className="col-md-4" data-aos="fade-up">
                        <div className="form-group">
                          <label htmlFor="email">Your Email</label>
                          <input
                            className="form-control form-control-email"
                            name="email"
                            id="email"
                            placeholder="Enter your email address"
                            type="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            aria-required="true"
                          />
                        </div>
                      </div>
                      <div className="col-md-4" data-aos="fade-up">
                        <div className="form-group">
                          <label htmlFor="subject">Subject</label>
                          <input
                            className="form-control form-control-subject"
                            name="subject"
                            id="subject"
                            placeholder="Enter the subject"
                            type="text"
                            value={formData.subject}
                            onChange={handleChange}
                            required
                            aria-required="true"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="form-group" data-aos="fade-up">
                      <label htmlFor="message">Your Message</label>
                      <textarea
                        className="form-control form-control-message"
                        name="message"
                        id="message"
                        placeholder="Write your message here..."
                        rows="8"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        aria-required="true"
                      ></textarea>
                    </div>
                    <div className="text-right">
                      <button
                        className="btn btn-primary solid blank"
                        type="submit"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <span>
                            <i className="fa fa-spinner fa-spin"></i> Sending...
                          </span>
                        ) : (
                          "Send Message"
                        )}
                      </button>
                    </div>
                  </form>
                </>
              ) : (
                <div
                  style={{
                    backgroundColor: "#f9f9f9",
                    padding: "30px",
                    borderRadius: "10px",
                    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                    textAlign: "center",
                    marginTop: "20px",
                  }}
                >
                  <h3 style={{ color: "#007bff", marginBottom: "20px" }}>
                    Dear {formData.name}, Thank You for Your Message!
                  </h3>
                  <p
                    style={{
                      fontSize: "16px",
                      fontWeight: "bold",
                      color: "#333",
                    }}
                  >
                    We will get in touch with you soon.
                  </p>
                  <hr style={{ margin: "20px 0" }} />
                  <p style={{ fontSize: "16px", color: "#555" }}>
                    <strong>Name:</strong> {formData.name}
                  </p>
                  <p style={{ fontSize: "16px", color: "#555" }}>
                    <strong>Email:</strong> {formData.email}
                  </p>
                  <p style={{ fontSize: "16px", color: "#555" }}>
                    <strong>Subject:</strong> {formData.subject}
                  </p>
                  <p style={{ fontSize: "16px", color: "#555" }}>
                    <strong>Message:</strong> {formData.message}
                  </p>
                  <button
                    className="btn btn-primary solid blank"
                    style={{
                      marginTop: "20px",
                      padding: "10px 20px",
                      fontSize: "16px",
                      borderRadius: "5px",
                    }}
                    onClick={handleBackToForm}
                  >
                    Back to Form
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
