import React from "react";

function Pricing() {
  return (
    <div className="container " style={{ marginTop: "150px" }}>
      <div className="row mt-5 ps-5">
        <div className="col-5">
          <h1>Unbeatable pricing</h1>
          <p className="mt-3">
            We pioneered the concept of discount broking and price transparency
            in India. Flat fees and no hidden charges.
          </p>
          <br></br>
          <a href="/" style={{ textDecoration: "none" }}>
            See pricing <i className="fa-solid fa-arrow-right"></i>
          </a>
        </div>
        <div className="col-7">
          <div className="row">
            <div className="col-4 d-flex align-items-center">
              <img src="media/pricing0.svg" alt="Pricing 0" style={{width:"50%"}}></img>
              <p>Free account opening</p>
            </div>
            <div className="col-4 d-flex align-items-center">
              <img src="media/pricing0.svg" alt="Pricing 0" style={{width:"50%"}}></img>
              <p>Free account opening</p>
            </div>
            <div className="col-4 d-flex align-items-center">

                <img src="media/other-trades.svg" alt="other-trade" style={{width:"50%"}}></img>
                <p>Intraday and F&O</p>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing;
