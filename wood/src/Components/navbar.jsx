import React from "react";
import "./navbar.css";
function navbar() {
  return (
    <div>
      <nav
        className="navbar navbar-expand-lg"
        style={{ backgroundColor: "#f5f5f0" }}
      >
        <div className="container">
          {/* Logo */}
          <a className="navbar-brand fw-bold" href="/">
            <h1 style={{
              fontWeight:"bolder"
            }

            }
            >
              W
            </h1>
          </a>

          {/* Toggler for mobile */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Links */}
          <div
            className="collapse navbar-collapse justify-content-center"
            id="navbarNav"
          >
            <ul className="navbar-nav gap-3">
              <li className="nav-item">
                <a className="nav-link" href="/home">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/about">
                  About
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/blog">
                  Blog
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/collection">
                  Collection
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="/contact">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Shop Button */}
          <a
            href="/shop"
            className="btn text-white px-4"
            style={{ backgroundColor: "#1a1a1a", borderRadius: "20px" }}
          >
            Shop ➜
          </a>
        </div>
      </nav>
    </div>
  );
}

export default navbar;
