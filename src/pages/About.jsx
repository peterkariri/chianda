import React from 'react';
import './About.css';
import { Target, Eye, BookOpen, GraduationCap } from 'lucide-react';

const About = () => {
  return (
    <div className="about-page">
      {/* Page Header Banner */}
      <section className="page-header">
        <div className="container">
          <h1 className="animate-fade-in">About Chianda Senior School</h1>
          <p className="mt-4 animate-fade-in" style={{ animationDelay: '0.2s', opacity: 0, animationFillMode: 'forwards' }}>
            Shaping the future through excellence, innovation, and character.
          </p>
        </div>
      </section>

      {/* History & Transition Section */}
      <section className="section about-history">
        <div className="container">
          <div className="grid grid-cols-2 align-center gap-12">
            <div className="history-image-wrapper animate-fade-in">
              <img 
                src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop" 
                alt="Chianda Senior School Campus" 
                className="history-image"
              />
              <div className="experience-badge">
                <span className="years">Legacy</span>
                <span className="text">of Excellence</span>
              </div>
            </div>
            
            <div className="history-content animate-fade-in" style={{ animationDelay: '0.2s', opacity: 0, animationFillMode: 'forwards' }}>
              <h2 className="section-title">Our Rich History & Evolution</h2>
              <h3 className="section-subtitle mt-4">Embracing the Competency Based Curriculum (CBC)</h3>
              
              <div className="history-text mt-4">
                <p className="mb-4">
                  For decades, Chianda has stood as a beacon of academic excellence and character development. Originally established as a premier High School, we have consistently nurtured brilliant minds who have gone on to make significant contributions to society across various fields.
                </p>
                <p className="mb-8">
                  In our commitment to progressive education, we have proudly transitioned to <strong>Chianda Senior School</strong>, fully adopting the modern Competency Based Curriculum (CBC). This evolution represents our dedication to moving beyond rote learning to foster critical thinking, practical skills, and holistic student development.
                </p>
              </div>

              <div className="features-list">
                <div className="feature-item">
                  <div className="feature-icon">
                    <BookOpen size={24} />
                  </div>
                  <div className="feature-text">
                    <h4>Modern Curriculum</h4>
                    <p>Fully equipped to deliver the CBC pathway.</p>
                  </div>
                </div>
                <div className="feature-item">
                  <div className="feature-icon">
                    <GraduationCap size={24} />
                  </div>
                  <div className="feature-text">
                    <h4>Holistic Growth</h4>
                    <p>Focusing on talents, skills, and academic excellence.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="section section-alt mission-vision">
        <div className="container">
          <div className="text-center mb-8 animate-fade-in">
            <h2>Our Guiding Principles</h2>
            <p className="mt-4 text-light max-w-2xl mx-auto">
              The core values that drive our institution and shape the educational experience of every student who walks through our doors.
            </p>
          </div>

          <div className="grid grid-cols-2 mt-8 gap-8">
            <div className="card mission-card animate-fade-in" style={{ animationDelay: '0.3s', opacity: 0, animationFillMode: 'forwards' }}>
              <div className="card-icon">
                <Target size={40} />
              </div>
              <h3>Our Mission</h3>
              <p>
                To provide a transformative educational environment that empowers students with core competencies, practical skills, and strong moral values, preparing them to excel in a dynamic global society.
              </p>
            </div>

            <div className="card vision-card animate-fade-in" style={{ animationDelay: '0.4s', opacity: 0, animationFillMode: 'forwards' }}>
              <div className="card-icon">
                <Eye size={40} />
              </div>
              <h3>Our Vision</h3>
              <p>
                To be the leading Senior School of choice, renowned for innovative education, holistic character development, and producing future-ready leaders.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
