import React from "react";

function Stats() {
  return (
    <div className="container mt-5">
      <div className="row ps-5 mt-5">
        <div className="col-6">
          <h2>Trust with confidence</h2>

          <div className="card border-0 ">
            <div className="card-body p-0 mt-5">
              <div className="card-titile">
                <h3>Customer-first always</h3>
              </div>

              <div className="card-text mb-5 text-muted" style={{ width: "80%" }}>
                That's why 1.6+ crore customers trust Zerodha with ~ ₹6 lakh
                crores of equity investments, making us India’s largest broker;
                contributing to 15% of daily retail exchange volumes in India.
              </div>

              <div className="card-titile">
                <h3>No spam or gimmicks</h3>
              </div>

              <div className="card-text mb-5 text-muted" style={{ width: "80%" }}>
                No gimmicks, spam, "gamification", or annoying push
                notifications. High quality apps that you use at your pace, the
                way you like.
                <a href="/" style={{ textDecoration: "none" }}>
                  Our Philosophies
                </a>
              </div>

              <div className="card-titile">
                <h3>The Zerodha universe</h3>
              </div>

              <div className="card-text mb-5 text-muted" style={{ width: "80%" }}>
                Not just an app, but a whole ecosystem. Our investments in 30+
                fintech startups offer you tailored services specific to your
                needs.
              </div>

              <div className="card-titile">
                <h3>Do better with money</h3>
              </div>

              <div className="card-text mb-5 text-muted" style={{ width: "80%" }}>
                With initiatives like{" "}
                <a href="/" style={{ textDecoration: "none" }}>
                  Nudge
                </a>{" "}
                and{" "}
                <a href="/" style={{ textDecoration: "none" }}>
                  Kill
                </a>{" "}
                Switch, we don't just facilitate transactions, but actively help
                you do better with your money.
              </div>
            </div>
          </div>
        </div>
        <div className="col-6">
          <img
            src="/media/ecosystem.png"
            alt="Ecosystem"
            style={{ width: "94%" }}
            className="mt-5 p-4"
          ></img>
          <div className="mt-4">
            <a
              href="/"
              className="ms-5 fs-5"
              style={{ textDecoration: "none" }}
            >
              Explore our products
              <i class="fa-solid fa-arrow-right"></i>
            </a>
            <a
              href="/"
              className="ms-5 fs-5"
              style={{ textDecoration: "none" }}
            >
              Try Kite demo 
              <i class="fa-solid fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </div>

      <img src="media/pressLogos.png" alt="presslogo" className="mt-5 items-center mb-5" style={{display : "block", margin : "0 auto"}}></img>
    </div>
    
  );
}

export default Stats;
