import React from "react";

function Platform({ imageURL, iamgeDesciption, extraStyle }) {
  return (
    <div className="text-center p-3">
      <img
        src={imageURL}
        // Spread operator use karein taaki extraStyle ke properties merge ho jayein
        style={{ width: "160px", ...extraStyle }} 
        alt="platform logo"
        className="mb-4 d-block mx-auto"
      />
      <p
        style={{ fontSize: "13px", fontWeight: "500", lineHeight: "1.6" }}
        className="text-muted"
      >
        {iamgeDesciption}
      </p>
    </div>
  );
}

export default Platform;