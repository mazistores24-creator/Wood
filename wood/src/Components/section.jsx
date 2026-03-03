import React from "react";
import "./section.css";
function section() {
  return (
    <div>
      <div
        className="container-fluid position-relative "
        id="Craft
      "
      >
        <div className="row">
          <div
            className="col-md-12  
          "
          >
            <div className="row">
              <div className="col-md-12 col-sm-6">
                <h1
                  className="ht 
      "
                >
                  woodcraft
                </h1>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        className="container-fluid
      "
      >
        <div className="row">
          <div
            className="col-md-4
          "
          >
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit.
              Necessitatibus enim eum doloribus dolore totam debitis voluptas
              suscipit voluptatibus earum excepturi vero facilis, quos tempora
              quam vel.
            </p>
          </div>
        </div>
        <div className="row">
          <div className="col-md-5">
            <button
              style={{
                borderRadius: "4rem",
                borderStyle: "none",
                width: "200px",
                height: "40px",
                fontWeight: "bolder",
                backgroundColor: "black",
                color: "white",
              }}
            >
              explore ➜
            </button>
          </div>
        </div>
        <div className="container position-relative z-1" id="craft1 col-sm-12">
          <div className="row">
            <div className="col-md-6">
              <div
                className="card"
                style={{
                  borderRadius: "9rem",
                }}
              >
                <img
                  src="ww.jpg
                  "
                  alt=""
                  className="img-fluid"
                />
              </div>
            </div>
          </div>
          <div className="container position-absolute" id="craft2 col-sm-12">
            <div
              className="col-md-3
            "
            >
              <div
                className="card bg-black 
              "
                style={{
                  borderRadius: "4rem",
                }}
              >
                <div
                  className="card-body"
                  style={{
                    borderRadius: "3rem",
                  }}
                >
                  <img
                    style={{
                      borderRadius: "3rem",
                    }}
                    src="ww.jpg
                  "
                    alt=""
                    className="img-fluid"
                  />
                </div>
                <h1
                  style={{
                    color: "white",
                    textAlign: "center",
                    marginBottom: "20px",
                  }}
                >
                  full Colection
                </h1>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default section;
