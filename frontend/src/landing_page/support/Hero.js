import React from "react";

function Hero() {
  return (
    <div style={{ backgroundColor: "#f6f6f6" }} className="py-5">
      <div className="container" style={{ width: "1200px" }}>
        <div className="row ">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignContent: "center",
            }}
          >
            <h1>Support Portal</h1>

            <button
              className="btn btn-primary p-2 fs-4"
              style={{ width: "15%" }}
            >
              My tickets
            </button>
          </div>
        </div>

        <div className="row py-4">
          <div className="position-relative mt-4">
            <input
                autoFocus
              type="text"
              placeholder="Eg: how do i open my account , how do i activate F&O..."
              className="form-control py-3 ps-5  fs-5 text-muted"
              style={{
                boxShadow: "0 10px 25px rgba(0,0,0,0.1)", 
                border: "none",
                borderRadius: "4px",
              }}
            />
            <style>
              {`
                input::placeholder {
                color: #888 !important; /* Proper text-muted color for placeholder */
                opacity: 0.8;
                }
                `}
            </style>
            <i
              className="fa-solid fa-magnifying-glass position-absolute"
              style={{
                left: "30px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "#666",
                fontSize: "20px",
              }}
            ></i>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
