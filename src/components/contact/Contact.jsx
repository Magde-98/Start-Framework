import React from "react";
import style from "./Contact.module.css";

export default function Contact() {
  return (
    <section className={`${style.contact} py-5`}>
      <div className="container">
        <h2 className="text-uppercase text-center fw-bold fs-1 mb-4">
          Contact Section
        </h2>

        <div className="d-flex justify-content-center align-items-center mb-4">
          <div className={style.line}></div>
          <i className="fa-solid fa-star mx-3"></i>
          <div className={style.line}></div>
        </div>

        <form className="w-75 mx-auto mt-5">
          <div className="form-group mb-4">
            <input
              type="text"
              className={`form-control border-0 border-bottom py-3 ${style.input}`}
              placeholder="userName"
            />
          </div>
          
          <div className="form-group mb-4">
            <input
              type="number"
              className={`form-control border-0 border-bottom py-3 ${style.input}`}
              placeholder="userAge"
            />
          </div>

          <div className="form-group mb-4">
            <input
              type="email"
              className={`form-control border-0 border-bottom py-3 ${style.input}`}
              placeholder="userEmail"
            />
          </div>

          <div className="form-group mb-4">
            <input
              type="password"
              className={`form-control border-0 border-bottom py-3 ${style.input}`}
              placeholder="userPassword"
            />

          </div>

          <button className={`${style.btn} text-white mt-3`} type="submit">
            Send Message
          </button>

        </form>
      </div>
    </section>
  );
}

