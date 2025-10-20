import React from 'react'
import { NavLink } from 'react-router-dom'


export default function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg">
        <div className="container">
          <NavLink className="navbar-brand text-uppercase fw-bold fs-3" to={"/"}>Start Framework</NavLink>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-2  mb-lg-0 fw-bold">

              <li className="nav-item mx-2">
                <NavLink className="nav-link" to={'/about'} >ABOUT</NavLink>
              </li>
              <li className="nav-item mx-2">
                <NavLink className="nav-link fw-b" to={'/Portfolio'} >PORTFOLIO</NavLink>
              </li> <li className="nav-item mx-2">
                <NavLink className="nav-link" to={'/Contact'} >CONTACT</NavLink>
              </li>

            </ul>
          </div>
        </div>
      </nav>

    </>
  )
}
