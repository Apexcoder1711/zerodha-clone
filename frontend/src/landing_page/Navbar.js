import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav class="navbar navbar-expand-lg sticky-top py-3 border-bottom" style={{backgroundColor : "white"}}>
      <div class="container-fluid ">
        <Link class="navbar-brand" to="/">
          <img src="media/logo.svg" alt="logo" style={{ width: "18%" , marginLeft : "155px"}}></img>
        </Link>
        
        <div class="collapse navbar-collapse justify-content-between" id="navbarSupportedContent">
          <ul class="navbar-nav me-auto mb-2 mb-lg-0 gap-4">
            <li class="nav-item">
              <Link class="nav-link active"  to="/signup">
                Signup
              </Link>
            </li>
            <li class="nav-item">
              <Link class="nav-link active" to="/about">
                About
              </Link>
            </li>
            <li class="nav-item">
              <Link class="nav-link active" to="/products">
                Products
              </Link>
            </li>
            <li class="nav-item">
              <Link class="nav-link active" to="/pricing">
                Pricing
              </Link>
            </li>
            <li class="nav-item">
              <Link class="nav-link active" to="/support">
                Support
              </Link>
            </li>
            
            {/* <li class="nav-item fs-4 ">
              <Link class="nav-link active" to="/" >
                <i class="fa-solid fa-bars"></i>
              </Link>
            </li> */}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
