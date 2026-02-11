import React from "react";

function Education() {
  return (
    <div className="container">
      <div className="row mt-5">
        <div className="col-6">
          <img
            src="media/education.svg"
            alt="Largest broker"
            className="mt-5 p-5"
          ></img>
        </div>
        <div className="col-6 p-4 mt-5">
          <h3 className="mt-5">Free and open market education</h3>
          <p className="mt-4">
            Varsity, the largest online stock market education book in the world
            covering everything from the basics to advanced trading.
          </p>

          <a href="/" className="mt-4 d-block" style={{ textDecoration: "none" }}> Varsity <i className="fa-solid fa-arrow-right"></i></a>


       
          <p className="mt-4">
            TradingQ&A, the most active trading and investment community in India for all your market related queries.
          </p>

          <a href="/" className="mt-4 d-block" style={{ textDecoration: "none" }}> TradingQ&A <i className="fa-solid fa-arrow-right"></i></a>
        </div>
      </div>
    </div>
  );
}

export default Education;
