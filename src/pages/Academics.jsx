import React from 'react';
import { BookOpen, Microscope, Palette } from 'lucide-react';
import './Academics.css';

const Academics = () => {
  return (
    <div className="academics-page animate-fade-in">
      <header className="page-header">
        <div className="container">
          <h1>Academics & Pathways</h1>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <div className="cbc-framework">
            <div className="cbc-content">
              <h2 className="mb-4">Competency-Based Curriculum (CBC)</h2>
              <p className="mb-4 text-light">
                At Chianda Senior School, we fully embrace the Competency-Based Curriculum (CBC) 
                framework, designed to nurture every learner's potential. Our approach shifts focus 
                from traditional rote memorization to equipping students with practical skills, 
                critical thinking, and the ability to apply knowledge in real-world scenarios.
              </p>
              <p className="mb-4 text-light">
                The CBC structure ensures that each student discovers their passion and hones their 
                talents early on, paving the way for specialized pathways in Senior School. We are 
                committed to fostering creativity, communication, and problem-solving abilities 
                to prepare our graduates for the challenges of tomorrow.
              </p>
              <a href="#pathways" className="btn btn-primary mt-4">Explore Our Pathways</a>
            </div>
            <div className="cbc-image">
              <img 
                src="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2086&auto=format&fit=crop" 
                alt="Students collaborating in a modern classroom" 
              />
            </div>
          </div>
        </div>
      </section>

      <section id="pathways" className="section section-alt">
        <div className="container">
          <div className="pathway-title-wrapper">
            <h2>Our Senior School Pathways</h2>
            <p>
              Following the CBC guidelines, we offer three distinct pathways tailored to our students' 
              interests and career aspirations. Each pathway is supported by state-of-the-art facilities 
              and expert faculty.
            </p>
          </div>

          <div className="grid grid-cols-3">
            {/* STEM Pathway */}
            <div className="pathway-card">
              <div className="pathway-icon-wrapper">
                <Microscope size={36} />
              </div>
              <h3>STEM</h3>
              <p>
                Science, Technology, Engineering, and Mathematics. Focuses on developing analytical minds 
                and innovative problem solvers ready for the tech-driven future.
              </p>
            </div>

            {/* Social Sciences Pathway */}
            <div className="pathway-card">
              <div className="pathway-icon-wrapper">
                <BookOpen size={36} />
              </div>
              <h3>Social Sciences</h3>
              <p>
                A deep dive into humanities, languages, and societal structures. Prepares students for 
                careers in law, education, sociology, and international relations.
              </p>
            </div>

            {/* Arts & Sports Pathway */}
            <div className="pathway-card">
              <div className="pathway-icon-wrapper">
                <Palette size={36} />
              </div>
              <h3>Arts & Sports</h3>
              <p>
                Nurturing creative and athletic talents. Comprehensive training in visual arts, 
                performing arts, and professional sports development.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Academics;
