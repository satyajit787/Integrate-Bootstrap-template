import React from 'react'
import './Navbar.css'

const Navbar = () => {
  return (
    <header>
      <nav className="navbar navbar-expand-lg py-3">
        <div className="container">
          <a className="navbar-brand text-white" href="#" style={{ fontWeight: 700, fontSize: '25px' }}>
            Navbar
          </a>
          <button className="navbar-toggler text-white" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
            <span style={{ fontSize: '25px' }}><i className="ri-menu-3-line" /></span>
          </button>
          <div className="search-area order-lg-2  my-2 my-lg-0">
            {/* <div class="search-area order-lg-2 ms-lg-auto me-lg-3 my-2 my-lg-0"> */}
            <input type="text" className="search-input" id="userInput" placeholder="Search..." />
            <button className="search-button" id="search-btn"><i className="bi bi-search" /></button>
          </div>
          <div className="collapse navbar-collapse" id="navbarNavDropdown">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link text-white link-hover" aria-current="page" href="#">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link link active" href="#">
                  Courses
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-white link-hover" href="#">About Us</a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-white link-hover" href="#">Contact Us</a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-white link-hover" href="#">Admissions</a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-white link-hover" href="#">Facultys</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
