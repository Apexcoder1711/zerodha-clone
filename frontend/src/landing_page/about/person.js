import React from "react";

function Person({iamgeURL , name , position}) {
  return (
    <div>
      <img
        src={iamgeURL}
        alt={name}
        style={{ borderRadius: "50%", height: "250px", width: "250px" }}
      ></img>
      <h5 className="text-center mt-4 text-muted">{name}</h5>
      <p className="text-muted text-center">{position}</p>
      <p className="text-muted text-center">
        Bio <i class="fa-solid fa-caret-down"></i>
      </p>
    </div>
  );
}

export default Person;
