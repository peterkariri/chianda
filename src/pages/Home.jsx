import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Users, Award, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import HeroSlider from '../components/HeroSlider';
import './Home.css';

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

const Home = () => {
  return (
    <div className="home-page animate-fade-in">
      <HeroSlider />

      <section className="section features-section">
        <div className="container">
          <motion.div 
            className="text-center mb-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
          >
            <h2>Why Choose Chianda?</h2>
            <p className="text-light mt-4 max-w-2xl mx-auto">
              We are committed to providing an exceptional educational experience that prepares students for the future.
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={staggerContainer}
          >
            <motion.div className="feature-card" variants={fadeIn}>
              <div className="feature-icon-wrapper">
                <Award size={32} />
              </div>
              <h3>Academic Excellence</h3>
              <p>Consistently producing top-tier academic results and shaping brilliant minds for global success.</p>
            </motion.div>

            <motion.div className="feature-card" variants={fadeIn}>
              <div className="feature-icon-wrapper">
                <Users size={32} />
              </div>
              <h3>Holistic Development</h3>
              <p>Fostering character, discipline, and leadership skills to build well-rounded individuals.</p>
            </motion.div>

            <motion.div className="feature-card" variants={fadeIn}>
              <div className="feature-icon-wrapper">
                <BookOpen size={32} />
              </div>
              <h3>CBC Curriculum</h3>
              <p>Fully equipped and transitioned to the Competency-Based Curriculum for practical learning.</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="section section-alt about-snippet">
        <div className="container">
          <div className="grid grid-cols-2 gap-12 align-center">
            <motion.div 
              className="about-snippet-content"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2>A Legacy of Greatness</h2>
              <p className="mt-4 text-light">
                For decades, Chianda Senior School has stood as a beacon of academic excellence in Siaya County. 
                Our transition from a High School to a Senior School under the CBC framework marks a new era of 
                innovative education and skills development.
              </p>
              <Link to="/about" className="btn btn-secondary mt-8 inline-flex items-center gap-2">
                Discover Our History <ArrowRight size={20} />
              </Link>
            </motion.div>

            <motion.div 
              className="about-snippet-image"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop" 
                alt="Chianda Campus" 
              />
              <div className="image-accent"></div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
