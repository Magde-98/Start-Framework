import React, { useState } from "react";
import img1 from "../../assets/poert1.png";
import img2 from "../../assets/port2.png";
import img3 from "../../assets/port3.png";
import style from "./Portfolio.module.css";

export default function Portfolio() {
  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <section className={`${style.portfolio} text-center py-5`}>
      <div className="container">
        <h2 className="text-uppercase fw-bold fs-1 mb-4">portfolio component</h2>

        <div className="d-flex justify-content-center align-items-center mb-4">
          <div className={style.line}></div>
          <i className="fa-solid fa-star mx-3"></i>
          <div className={style.line}></div>
        </div>

        <div className="row g-5">

          <div className="col-md-4">
            <div className={style.imageContainer} onClick={() => setSelectedImg(img1)}>
              <img src={img1} className="w-100 rounded shadow-sm" alt="Portfolio 1" />
              <div className={style.overlay}>
                <i className="fa-solid fa-plus"></i>
              </div>
            </div>
          </div>

    
          <div className="col-md-4">
            <div className={style.imageContainer} onClick={() => setSelectedImg(img2)}>
              <img src={img2} className="w-100 rounded shadow-sm" alt="Portfolio 2" />
              <div className={style.overlay}>
                <i className="fa-solid fa-plus"></i>
              </div>
            </div>
          </div>

  
          <div className="col-md-4">
            <div className={style.imageContainer} onClick={() => setSelectedImg(img3)}>
              <img src={img3} className="w-100 rounded shadow-sm" alt="Portfolio 3" />
              <div className={style.overlay}>
                <i className="fa-solid fa-plus"></i>
              </div>
            </div>
          </div>

       
          <div className="col-md-4">
            <div className={style.imageContainer} onClick={() => setSelectedImg(img1)}>
              <img src={img1} className="w-100 rounded shadow-sm" alt="Portfolio 1" />
              <div className={style.overlay}>
                <i className="fa-solid fa-plus"></i>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className={style.imageContainer} onClick={() => setSelectedImg(img2)}>
              <img src={img2} className="w-100 rounded shadow-sm" alt="Portfolio 2" />
              <div className={style.overlay}>
                <i className="fa-solid fa-plus"></i>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className={style.imageContainer} onClick={() => setSelectedImg(img3)}>
              <img src={img3} className="w-100 rounded shadow-sm" alt="Portfolio 3" />
              <div className={style.overlay}>
                <i className="fa-solid fa-plus"></i>
              </div>
            </div>
          </div>
        </div>

    
        {selectedImg && (
          <div className={style.lightbox} onClick={() => setSelectedImg(null)}>
            <img src={selectedImg} alt="Expanded" className={style.expandedImg} />
          </div>
        )}
      </div>
    </section>
  );
}
