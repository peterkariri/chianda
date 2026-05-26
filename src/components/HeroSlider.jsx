import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import './HeroSlider.css';

const slides = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop',
    title: 'Welcome to Chianda Senior School',
    subtitle: 'Nurturing excellence and empowering future leaders through modern education.',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=2070&auto=format&fit=crop',
    title: 'Our Dedicated Faculty',
    subtitle: 'Experienced educators committed to holistic student development.',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1558234850-3ddca1dd50b4?q=80&w=2072&auto=format&fit=crop',
    title: 'Safe & Reliable Transport',
    subtitle: 'Ensuring our students arrive safely and ready to learn.',
  }
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="hero-slider-wrapper">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="hero-slide-bg"
          style={{ backgroundImage: `url(${slides[current].image})` }}
        />
      </AnimatePresence>
      <div className="hero-overlay"></div>
      
      <div className="container hero-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hero-text-wrapper"
          >
            <h1 className="hero-title">{slides[current].title}</h1>
            <p className="hero-subtitle">{slides[current].subtitle}</p>
            <Link to="/contact" className="btn btn-primary hero-btn">
              Apply Now
            </Link>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="hero-indicators">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`indicator ${index === current ? 'active' : ''}`}
            onClick={() => setCurrent(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
