import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-columns">
        <div>
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/about">About Us</a></li>
            <li><a href="/careers">Careers</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4>Contact Us</h4>
          <p>Email: info@volatusaerospace.com</p>
          <p>Phone: +1 (800) 123-4567</p>
        </div>
        <div>
          <h4>Follow Us</h4>
          <a href="https://facebook.com">Facebook</a> | 
          <a href="https://twitter.com">Twitter</a> | 
          <a href="https://linkedin.com">LinkedIn</a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Volatus Aerospace. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
