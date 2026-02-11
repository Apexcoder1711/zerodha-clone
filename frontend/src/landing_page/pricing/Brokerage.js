import React from "react";

function Brokerage() {
  return (
    <div className="container mt-5" style={{ width: "1100px" }}>
      {/* Header Links for Sections */}
      <div className="row text-center mb-5 mt-5">
        <div className="col-4">
          <a href="/" className="text-decoration-none fw-semibold fs-5">
            Equity
          </a>
        </div>
        <div className="col-4">
          <a
            href="/"
            className="text-decoration-none text-muted fw-semibold fs-5"
          >
            Currency
          </a>
        </div>
        <div className="col-4">
          <a
            href="/"
            className="text-decoration-none text-muted fw-semibold fs-5"
          >
            Commodity
          </a>
        </div>
      </div>

      <div className="row mt-5">
       
        <table className="table border mt-2 align-middle table-striped">
          <thead className="table-light">
            <tr className="text-muted">
              <th scope="col" className="py-3"></th>
              <th scope="col" className="py-3">
                Equity delivery
              </th>
              <th scope="col" className="py-3">
                Equity intraday
              </th>
              <th scope="col" className="py-3">
                F&O - Futures
              </th>
              <th scope="col" className="py-3">
                F&O - Options
              </th>
            </tr>
          </thead>
          <tbody className="text-muted" style={{ fontSize: "15px" }}>
            <tr>
              <th scope="row" className="fw-normal text-dark">
                Brokerage
              </th>
              <td>Zero Brokerage</td>
              <td>0.03% or ₹20/executed order whichever is lower</td>
              <td>0.03% or ₹20/executed order whichever is lower</td>
              <td>Flat ₹20 per executed order</td>
            </tr>
            <tr>
              <th scope="row" className="fw-normal text-dark">
                STT/CTT
              </th>
              <td>0.1% on buy & sell</td>
              <td>0.025% on the sell side</td>
              <td>0.02% on the sell side</td>
              <td>
                <ul className="ps-3 mb-0">
                  <li>
                    0.125% of the intrinsic value on options that are exercised
                  </li>
                  <li>0.1% on sell side (on premium)</li>
                </ul>
              </td>
            </tr>
            <tr>
              <th scope="row" className="fw-normal text-dark">
                Transaction charges
              </th>
              <td>
                NSE: 0.00297% <br /> BSE: 0.00375%
              </td>
              <td>
                NSE: 0.00297% <br /> BSE: 0.00375%
              </td>
              <td>
                NSE: 0.00173% <br /> BSE: 0
              </td>
              <td>
                NSE: 0.03503% (on premium) <br /> BSE: 0.0325% (on premium)
              </td>
            </tr>
            <tr>
              <th scope="row" className="fw-normal text-dark">
                GST
              </th>
              <td>18% on (brokerage + SEBI + transaction)</td>
              <td>18% on (brokerage + SEBI + transaction)</td>
              <td>18% on (brokerage + SEBI + transaction)</td>
              <td>18% on (brokerage + SEBI + transaction)</td>
            </tr>
            <tr>
              <th scope="row" className="fw-normal text-dark">
                SEBI charges
              </th>
              <td>₹10 / crore</td>
              <td>₹10 / crore</td>
              <td>₹10 / crore</td>
              <td>₹10 / crore</td>
            </tr>
            <tr>
              <th scope="row" className="fw-normal text-dark">
                Stamp charges
              </th>
              <td>0.015% or ₹1500 / crore on buy</td>
              <td>0.003% or ₹300 / crore on buy</td>
              <td>0.002% or ₹200 / crore on buy</td>
              <td>0.003% or ₹300 / crore on buy</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Brokerage;
