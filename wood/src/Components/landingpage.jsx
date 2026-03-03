 import React from "react";
import Navbar from "./navbar";
import Section from "./section";
import Slide from "./slide";
import Footer from "./footer";
function landingpage() {
  return (
    <div className=" d-flex flex-column min-vh-100">
      <div>
        <Navbar />
      </div>
      <div className="container-fluid bg-white">
        <Section />
      </div>
      <div className="flex-grow-1">
        <Slide />
      </div>
      <div className="container-fluid bg-black m-0 p-0">
        <Footer />
      </div>
    </div>
  );
}

export default landingpage;
