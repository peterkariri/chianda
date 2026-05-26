import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Menu, X } from 'lucide-react';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <header className="header">
      <div className="container header-container">
        <Link to="/" className="logo">
          <BookOpen className="logo-icon" size={32} />
          <div className="logo-text">
            <span className="logo-title">Chianda</span>
            <span className="logo-subtitle">Senior School</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="desktop-nav">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/about" className="nav-link">About Us</Link>
          <Link to="/academics" className="nav-link">Academics</Link>
          <Link to="/blog" className="nav-link">News/Blog</Link>
          <Link to="/contact" className="nav-link">Contact</Link>
          <Link to="/contact" className="btn btn-primary nav-cta">Admissions</Link>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="mobile-toggle" 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="mobile-nav">
          <Link to="/" className="mobile-link" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link to="/about" className="mobile-link" onClick={() => setIsMenuOpen(false)}>About Us</Link>
          <Link to="/academics" className="mobile-link" onClick={() => setIsMenuOpen(false)}>Academics</Link>
          <Link to="/contact" className="mobile-link" onClick={() => setIsMenuOpen(false)}>Contact</Link>
          <Link to="/contact" className="btn btn-primary" onClick={() => setIsMenuOpen(false)}>Admissions</Link>
        </div>
      )}
    </header>
  );
};

export default Header;
