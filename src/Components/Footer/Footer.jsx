import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <footer className="py-5 mt-5">
      <div className="container">
        <div className="row">

          {/* First Section */}

          <div className="col-lg-3 col-md-6 mb-4 mb-md-0 footer-section affter-hover ">
            <h5 className="footer-title text-white">Our Courses</h5>
            <a href="#" className="py-1">Python</a>
            <a href="#" className="py-1">Java</a>
            <a href="#" className="py-1">C language</a>
            <a href="#" className="py-1">C++</a>
            <a href="#" className="py-1">Javascript</a>
          </div>

          {/* Second Section */}

          <div className="col-lg-3 col-md-6 mb-4 mb-md-0 footer-section affter-hover">
            <h5 className="footer-title text-white">Important Pages</h5>
            <a href="#" className="py-1">Home</a>
            <a href="#" className="py-1">About</a>
            <a href="#" className="py-1">Contact</a>
            <a href="#" className="py-1">Admission</a>
            <a href="#" className="py-1">Courses</a>
          </div>

          {/* Third Section */}

          <div className="col-lg-3 col-md-6 mb-4 mb-md-0 footer-section affter-hover">
            <h5 className="footer-title text-white">Section</h5>
            <a href="#" className="py-1">FAQs</a>
            <a href="#" className="py-1">Contact Support</a>
            <a href="#" className="py-1">Terms &amp; Conditions</a>
            <a href="#" className="py-1">Privacy policy</a>
            <a href="#" className="py-1">Site Map</a>
          </div>

          {/* Social Media Section */}
          
          <div className="col-lg-3 col-md-6 mb-4 mb-md-0 footer-section">
            <h5 className="footer-title text-white">Follow Us</h5>
            <div className="d-flex mt-3">
              <a href="#" className="social-icon" style={{ transform: 'translateX(0)' }}>
                <i className="bi bi-facebook" /></a>
              <a href="#" className="social-icon" style={{ transform: 'translateX(0)' }}>
                <i className="bi bi-twitter" /></a>
              <a href="#" className="social-icon" style={{ transform: 'translateX(0)' }}>
                <i className="bi bi-instagram" /></a>
              <a href="#" className="social-icon" style={{ transform: 'translateX(0)' }}>
                <i className="bi bi-linkedin" /></a>
              <a href="#" className="social-icon" style={{ transform: 'translateX(0)' }}>
                <i className="bi bi-youtube" /></a>
            </div>
            <p className="mt-4 text-white">Subscribe to our newsletter for updates</p>
            <div className="input-group mb-3">
              <input type="email" className="form-control" placeholder="Your email" aria-label="Email" />
              <button className="btn btn-primary" type="button">Subscribe</button>
            </div>
          </div>
        </div>
        <div className="row mt-5">
          <div className="col-12 text-center copyright">
            <p className="text-white">© 2025 Logo. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
