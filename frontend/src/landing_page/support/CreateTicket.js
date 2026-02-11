import React from "react";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import LocalLibraryIcon from "@mui/icons-material/LocalLibrary";

function CreateTickets() {
  return (
    <div className="container" style={{ width: "1200px" }}>
      <div className="row mt-5">
        <div className="col-8">
          <div
            className="border py-3 px-4 d-flex justify-content-between align-items-center mt-5 support-topic-box"
            style={{ borderRadius: "4px" }}
          >
            <div className="d-flex align-items-center">
              <AddCircleOutlineIcon />

              <h5 className="mb-0 ms-3 text-muted fw-normal">
                Account opening
              </h5>
            </div>

            <div className="text-muted">
              <i className="fa-solid fa-circle-chevron-down fs-5"></i>
            </div>
          </div>

          <div
            className="border py-3 px-4 d-flex justify-content-between align-items-center mt-4 support-topic-box"
            style={{ borderRadius: "4px" }}
          >
            <div className="d-flex align-items-center">
              <AccountCircleIcon />

              <h5 className="mb-0 ms-3 text-muted fw-normal">
                Your Zerodha Account
              </h5>
            </div>

            <div className="text-muted">
              <i className="fa-solid fa-circle-chevron-down fs-5"></i>
            </div>
          </div>

          <div
            className="border py-3 px-4 d-flex justify-content-between align-items-center mt-4 support-topic-box"
            style={{ borderRadius: "4px" }}
          >
            <div className="d-flex align-items-center">
              <CurrencyRupeeIcon />

              <h5 className="mb-0 ms-3 text-muted fw-normal">Funds</h5>
            </div>

            <div className="text-muted">
              <i className="fa-solid fa-circle-chevron-down fs-5"></i>
            </div>
          </div>
          <div
            className="border py-3 px-4 d-flex justify-content-between align-items-center mt-4 support-topic-box"
            style={{ borderRadius: "4px" }}
          >
            <div className="d-flex align-items-center">
              <i class="fa-solid fa-coins"></i>

              <h5 className="mb-0 ms-3 text-muted fw-normal">Coins</h5>
            </div>

            <div className="text-muted">
              <i className="fa-solid fa-circle-chevron-down fs-5"></i>
            </div>
          </div>
          <div
            className="border py-3 px-4 d-flex justify-content-between align-items-center mt-4 support-topic-box"
            style={{ borderRadius: "4px" }}
          >
            <div className="d-flex align-items-center">
              <i class="fa-solid fa-terminal"></i>

              <h5 className="mb-0 ms-3 text-muted fw-normal">Console</h5>
            </div>

            <div className="text-muted">
              <i className="fa-solid fa-circle-chevron-down fs-5"></i>
            </div>
          </div>
          <div
            className="border py-3 px-4 d-flex justify-content-between align-items-center mt-4 support-topic-box"
            style={{ borderRadius: "4px" }}
          >
            <div className="d-flex align-items-center">
              <LocalLibraryIcon />

              <h5 className="mb-0 ms-3 text-muted fw-normal">Kite</h5>
            </div>

            <div className="text-muted">
              <i className="fa-solid fa-circle-chevron-down fs-5"></i>
            </div>
          </div>
        </div>

        <div className="col-4">
          <div
            className="mt-5 p-4 ms-5"
            style={{
              backgroundColor: "#fff4e5",
              minHeight: "130px",
              width: "90%",
              borderLeft: "16px solid #ff9d33",

              borderRadius: "0 4px 4px 0", // Round only the right corners
            }}
          >
            <p
              className="mb-0"
              style={{ fontSize: "1.1rem", lineHeight: "1.6", color: "#444" }}
            >
              Due to high volume,
              <a href="/" style={{ textDecoration: "none" }}>
                {" "}
                reactivation{" "}
              </a>{" "}
              requests may take an extra 24-48 business hours to process.
            </p>
          </div>

          <div style={{ width: "90%" }}>
            <table class="table mt-5 ms-5">
              <thead>
                <tr className="table-active">
                  <th scope="col" className="fw-normal text-dark">
                    Quick links
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" className="fw-normal text-dark fs-5">
                    <a href="/" style={{ textDecoration: "none" }}>
                      1. Track account opening
                    </a>
                  </th>
                </tr>
                <tr>
                  <th scope="row" className="fw-normal text-dark fs-5">
                    <a href="/" style={{ textDecoration: "none" }}>
                      2. Track segment activation
                    </a>
                  </th>
                </tr>
                <tr>
                  <th scope="row" className="fw-normal text-dark fs-5">
                    <a href="/" style={{ textDecoration: "none" }}>
                      3. Intraday margins
                    </a>
                  </th>
                </tr>
                <tr>
                  <th scope="row" className="fw-normal text-dark fs-5">
                    <a href="/" style={{ textDecoration: "none" }}>
                      4. Kite user manual
                    </a>
                  </th>
                </tr>
                <tr>
                  <th scope="row" className="fw-normal text-dark fs-5">
                    <a href="/" style={{ textDecoration: "none" }}>
                      5. Learn how to create a ticket
                    </a>
                  </th>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateTickets;
