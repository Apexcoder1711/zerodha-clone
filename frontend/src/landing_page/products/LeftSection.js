import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemoLink,
  tryDemo,
  learnMoreLink,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container">
      <div className="row mt-5 ms-5">
        <div className="col-6 mt-5 ms-5">
          <img src={imageURL} alt={productName}></img>
        </div>
        <div
          className="col-6 mt-5"
          style={{ width: "380px", marginLeft: "100px", lineHeight: "30px" }}
        >
          <h2 className="text-muted mt-5">{productName}</h2>
          <p className="mt-4">{productDescription}</p>
          <div>
            {tryDemo && (
              <a
                href={tryDemoLink}
                style={{ textDecoration: "none" }}
                className="me-5"
              >
                {tryDemo} <i className="fa-solid fa-arrow-right"></i>
              </a>
            )}

            {learnMore && (
              <a
                href={learnMoreLink}
                style={{ textDecoration: "none", marginLeft: "30px" }}
              >
                {learnMore} <i className="fa-solid fa-arrow-right"></i>
              </a>
            )}
          </div>
          <a href={googlePlay}>
            <img
              src="media/googlePlayBadge.svg"
              alt="google play badge"
              className="mt-4 me-5"
            ></img>
          </a>
          <a href={appStore}>
            <img
              src="media/appstoreBadge.svg"
              alt="app store badge"
              className="mt-4"
              style={{ width: "130px" }}
            ></img>
          </a>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
