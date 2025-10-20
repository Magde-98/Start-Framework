import React from 'react'
import style from './Home.module.css';
import img1 from '../../assets/avataaars.svg';

export default function Home() {
  return (
    <section className={`${style.home} d-flex justify-content-center align-items-center text-center text-white`}>
      <div className="container">
        <div className={style.homeContent}>
          <img
            src={img1}
            className={`${style.homeImg} mb-4`}
            alt="avatar"
          />
          <h2 className="fw-bold fs-1 text-uppercase mb-3">Start Framework</h2>

          <div className="d-flex justify-content-center align-items-center mb-3">
            <div className={style.line}></div>
            <i className="fa-solid fa-star mx-3"></i>
            <div className={style.line}></div>
          </div>

          <p className="fs-6">Graphic Artist - Web Designer - Illustrator</p>
        </div>
      </div>
    </section>
  )
}


