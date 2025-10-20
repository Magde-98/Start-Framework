import React from "react";
import style from "./About.module.css";

export default function About() {
  return (
    <section className={`${style.about} text-white text-center py-5`}>
      <div className="container py-5">
        <h2 className="text-uppercase fw-bold fs-1 mb-3">About Component</h2>

        <div className="d-flex justify-content-center align-items-center mb-3">
          <div className={style.line}></div>
          <i className="fa-solid fa-star mx-3"></i>
          <div className={style.line}></div>
        </div>

        <div className="row justify-content-center px-3">
          <div className="col-md-5 mb-3 text-start">
            <p>
              Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
            </p>
          </div>

          <div className="col-md-5 mb-3 text-start">
            <p>
              Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

