import React from "react";
import "./footer.css";
function footer() {
  return (
    <div>
      <div className="container">
        <div className="row">
          <div className="col-md-5">
            <div className="card m-5 ms-5">
              <img src="ww.jpg" className="image-fluid" alt="" />
            </div>
          </div>
          <div className="col-md-7">
            <div className="row">
              <div className="col-md-12 m-5">
                <h1 style={{ marginBottom: "30px", color: "white" }}>
                  COLLECTION
                </h1>
                <p style={{ marginBottom: "80px", color: "white" }}>
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit.{" "}
                  Dolorum quisquam modi nesciunt tenetur ipsam quo, molestias
                  quas atque quam, recusandae quasi magni earum aut reiciendis
                  ex illo nulla in voluptates?Lorem ipsum dolor, sit amet
                  consectetur adipisicing elit. Maxime magnam quidem sit vel,
                  odio molestiae dicta in! Saepe sapiente eveniet sint!
                  Doloremque vel hic quisquam minus esse tenetur. Nam,
                  exercitationem?
                </p>
                <div className="row mt-5">
                  <div className="col-md-4">
                    <div className="card" id="wood1">
                      <img src="white.jpg" className="img-fluid" alt="" />
                      <img
                        src="back1 (1).jpg"
                        className="img-fluid"
                        alt=""
                        id="wood4"
                      />
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="card" id="wood2">
                      <img src="white.jpg" className="img-fluid" alt="" />
                      <img
                        src="back1 (1).jpg"
                        className="img-fluid"
                        alt=""
                        id="wood5"
                      />
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="card" id="wood3">
                      <img src="white.jpg" className="img-fluid" alt="" />
                      <img
                        src="back1 (1).jpg"
                        className="img-fluid"
                        alt=""
                        id="wood6"
                      />
                    </div>
                  </div>
                  <div className="row">
                    <div className="col-md-6 my-5">
                      <p style={{ color: "white" }}>
                        Lorem ipsum dolor sit amet consectetur adipisicing elit.
                        Iusto, laboriosam natus.{" "}
                      </p>
                    </div>
                    <div className="col-md-6 d-flex justify-content-end my-5">
                      <button
                        style={{
                          borderRadius: "4rem",
                          borderStyle: "none",
                          width: "200px",
                          height: "40px",
                          fontWeight: "bolder",
                        }}
                      >
                        View More ➜
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default footer;
