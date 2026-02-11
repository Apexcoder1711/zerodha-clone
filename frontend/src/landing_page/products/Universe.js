import React from "react";
import Platform from "./Platform";


function Universe() {
  return (
    <div className="container mt-5" style={{ width: "1100px" }}>
      <div className="row mt-5">
        <p className="fs-5 mt-5 text-center mb-5">
          Want to know more about our technology stack? Check out the
          <a href="/" style={{ textDecoration: "none" }}>
            {" "}
            Zerodha.tech{" "}
          </a>{" "}
          blog.
        </p>
      </div>

      <div className="row mt-5">
        <h2 className="text-center">The Zerodha Universe</h2>
        <p className="mt-3 text-center">
          Extend your trading and investment experience even further with our
          partner platforms
        </p>
      </div>

      <div className="row mt-5 justify-content-between">
        <div className="col">
          <Platform
            imageURL="media/zerodhafundhouse.png"
            iamgeDesciption="Our asset management venture
                that is creating simple and transparent index
                funds to help you save for your goals.
                "
          />
        </div>
        <div className="col mt-3">
          <Platform
            imageURL="media/sensibullLogo.svg"
            iamgeDesciption="Options trading platform that lets you
create strategies, analyze positions, and examine
data points like open interest, FII/DII, and more."
          />
        </div>
        <div className="col">
          <Platform
            imageURL="media/tijori.svg"
            iamgeDesciption="Investment research platform
that offers detailed insights on stocks,
sectors, supply chains, and more.
                "
            extraStyle={{ marginTop: "-15px" }}
          />
        </div>
      </div>

      <div className="row justify-content-between">
        <div className="col">
          <Platform
            imageURL="media/streakLogo.png"
            iamgeDesciption="Systematic trading platform
that allows you to create and backtest
strategies without coding."
          />
        </div>
        <div className="col mt-3">
          <Platform
            imageURL="media/smallcaseLogo.png"
            iamgeDesciption="Thematic investing platform
that helps you invest in diversified
baskets of stocks on ETFs."
          />
        </div>
        <div className="col">
          <Platform
            imageURL="media/dittoLogo.png"
            iamgeDesciption="Personalized advice on life
and health insurance. No spam
and no mis-selling."
          />
        </div>
      </div>

      <div className="row justify-content-center mt-5">
        <button
          className="btn btn-primary p-2 mt-4 fs-5 mb-5"
          style={{ width: "20%" }}
        >
          Sign up for free
        </button>
      </div>
    </div>
  );
}

export default Universe;
