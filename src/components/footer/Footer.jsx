import React from "react";
import style from "./Footer.module.css";

export default function Footer() {
  return (
    <>
      <footer className={`${style.footer} text-white text-center py-5`}>
        <div className="container py-4">
          <div className="row gy-4">

            <div className="col-md-4">
              <h3 className="text-uppercase fs fw-bold mb-3">Location</h3>
              <p>2215 John Daniel Drive</p>
              <p>Clark, MO 65243</p>
            </div>

            <div className="col-md-4">
              <h3 className="text-uppercase fw-bold mb-3">Around the Web</h3>
              <div className="d-flex justify-content-center gap-3">
                <span className={style.icon}>
                  <i className="fa-brands fa-facebook-f"></i>
                </span>
                <span className={style.icon}>
                  <i className="fa-brands fa-twitter"></i>
                </span>
                <span className={style.icon}>
                  <i className="fa-brands fa-linkedin-in"></i>
                </span>
                <span className={style.icon}>
                  <i className="fa-solid fa-globe"></i>
                </span>
              </div>
            </div>

            <div className="col-md-4">
              <h3 className="text-uppercase fw-bold mb-3">About Freelancer</h3>
              <p>
                Freelance is a free to use, licensed Bootstrap theme created by
                Route
              </p>
            </div>
          </div>
        </div>
      </footer>

      <div className={style.copyRight}>
        <p className="mb-0 text-white py-4 text-center">
          Copyright © Your Website 2021
        </p>
      </div>
    </>
  );
}
