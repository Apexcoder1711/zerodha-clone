import React from "react";
function RightSection({
  imageURL,
  productName,
  productDescription,
  learnMore,
  learnMoreLink,
  customStyle
}) {
  return (
    <div className="container">
      <div className="row mt-5 ">
        <div
          className="col-6 "
          style={{ width: "350px", marginLeft: "120px", marginTop: "150px" }}
        >
          <h3 className="mt-5">{productName}</h3>
          <p style={{ lineHeight: "30px" }} className="mt-4">
            {productDescription}
          </p>


          {learnMore && (
              <a
                href={learnMoreLink}
                style={{ textDecoration: "none", marginLeft: "30px" }}
              >
                {learnMore} <i className="fa-solid fa-arrow-right"></i>
              </a>
            )}


        </div>
        <div className="col-6" style={customStyle} >
          <img src={imageURL} alt=""></img>
        </div>
      </div>
    </div>
  );
}

export default RightSection;
