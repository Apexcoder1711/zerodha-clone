import React from "react";
import Person from "./person";

function Team() {
  return (
    <div className="container mt-5" style={{ maxWidth: "1000px" }}>
      <div className="row mt-5">
        <h2 className="mt-5 text-center text-muted">People</h2>
      </div>

      <div className="row">
        <div className="col-5 mt-5">
          <img
            src="/media/nithinKamath.jpg"
            style={{ borderRadius: "50%", height: "300px" }}
            className="ms-5"
            alt="nithin kamath"
          ></img>
          <h5 className="text-center mt-4 text-muted">Nitin Kamath</h5>
          <p className="text-muted text-center">Founder , CEO</p>
        </div>
        <div className="col-7 mt-5" style={{ fontSize: "18px" }}>
          <p className="mt-3">
            Nithin bootstrapped and founded Zerodha in 2010 to overcome the
            hurdles he faced during his decade long stint as a trader. Today,
            Zerodha has changed the landscape of the Indian broking industry.
          </p>
          <p>
            He is a member of the SEBI Secondary Market Advisory Committee
            (SMAC) and the Market Data Advisory Committee (MDAC).
          </p>
          <p>Playing basketball is his zen.</p>
          <p>
            Connect on
            <a href="/" style={{ textDecoration: "none" }}>
              {" "}
              Homepage
            </a>{" "}
            /
            <a href="/" style={{ textDecoration: "none" }}>
              {" "}
              TradingQnA
            </a>{" "}
            /
            <a href="/" style={{ textDecoration: "none" }}>
              {" "}
              Twitter
            </a>
          </p>
        </div>
      </div>

      <div className="row mt-5 text-center justify-content-between">
        <div className="col-3 mt-5">
          <Person
            iamgeURL="/media/Nikhil.jpg"
            name="Nikhil Kamath"
            position="Co-founder & CFO"
          />
        </div>
        <div className="col-3 mt-5">
          <Person
            iamgeURL="/media/Kailash.jpg"
            name="Dr. Kailash Nadh"
            position="CTO"
          />
        </div>
        <div className="col-3 mt-5">
          <Person
            iamgeURL="/media/Venu.jpg"
            name="Venu Madhav"
            position="COO"
          />
        </div>
      </div>

      <div className="row mt-5 text-center justify-content-between">
        <div className="col-3 mt-2">
          <Person
            iamgeURL="/media/Hanan.jpg"
            name="Hanan Delvi"
            position="CCO"
          />
        </div>
        <div className="col-3 mt-2">
          <Person
            iamgeURL="/media/Seema.jpg"
            name="Seema Patil"
            position="Director"
          />
        </div>
        <div className="col-3 mt-2">
          <Person
            iamgeURL="/media/Karthik.jpg"
            name="Karthik Rangappa"
            position="Chief of Education"
          />
        </div>
      </div>

      <div className="row mt-5 text-center justify-content-between">
        <div className="col-3 mt-2">
          <Person
            iamgeURL="/media/Austin.jpg"
            name="Austin Prakesh"
            position="Director Strategy"
          />
        </div>
      </div>
    </div>
  );
}

export default Team;
