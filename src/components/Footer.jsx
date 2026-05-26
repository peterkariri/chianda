import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Globe } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h3 className="footer-title">Chianda Senior School</h3>
            <p className="footer-desc">
              Empowering students through academic excellence, character development, and comprehensive competency-based education.
            </p>
            <div className="social-links">
              <a href="https://www.facebook.com/chiandahighschool/" target="_blank" rel="noreferrer" className="social-icon">
                <Globe size={24} />
              </a>
            </div>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/academics">Academics</Link></li>
              <li><Link to="/blog">News/Blog</Link></li>
              <li><Link to="/contact">Admissions</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Contact Info</h4>
            <ul className="footer-contact">
              <li>
                <MapPin size={20} className="contact-icon" />
                <span>East Uyoma, Rarieda, Siaya County</span>
              </li>
              <li>
                <Phone size={20} className="contact-icon" />
                <span>(+254) 0722939454</span>
              </li>
              <li>
                <Mail size={20} className="contact-icon" />
                <span>Schoolchiandahigh@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Chianda Senior School. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
