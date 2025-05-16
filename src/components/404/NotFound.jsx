import React from "react";
import { Link } from "react-router-dom"; 
function NotFound() {
  return (
    <section id="main-container" className="main-container">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="error-page text-center">
              <div className="error-code">
                <h2>
                  <strong>404</strong>
                </h2>
              </div>
              <div className="error-message">
                <h3>Oops... Page Not Found!</h3>
              </div>
              <div className="error-body container">
                The page you are trying to open does not exist. You may have
                mistyped the address, or the page has been moved to another URL.
                If you think this is an error, contact support or try using the
                button below to go to the main page of the site <br />
                <Link to="/" className="btn btn-primary">
                  Back to Home Page
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NotFound;
