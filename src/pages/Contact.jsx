import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    grade: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log('Form submitted:', formData);
    alert('Thank you for your inquiry. We will get back to you soon!');
    setFormData({ name: '', email: '', phone: '', grade: '', message: '' });
  };

  return (
    <div className="contact-page-wrapper">
      {/* Page Header Banner */}
      <div className="page-header">
        <div className="container">
          <h1 className="animate-fade-in">Admissions & Contact</h1>
          <p className="mt-4 animate-fade-in" style={{ animationDelay: '0.2s', opacity: 0 }}>
            Get in touch with us for admissions, inquiries, or any other information.
          </p>
        </div>
      </div>

      {/* Main Content Section */}
      <section className="section">
        <div className="container">
          <div className="grid grid-cols-2">
            
            {/* Left Side: Contact Information */}
            <div className="contact-info-wrapper animate-fade-in" style={{ animationDelay: '0.3s', opacity: 0 }}>
              <h2 className="mb-8">Get In Touch</h2>
              
              <div className="contact-info-item">
                <div className="contact-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </div>
                <div className="contact-details">
                  <h3>Phone</h3>
                  <p>(+254) 0722939454</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                </div>
                <div className="contact-details">
                  <h3>Email</h3>
                  <p>Schoolchiandahigh@gmail.com</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                </div>
                <div className="contact-details">
                  <h3>Location</h3>
                  <p>East Uyoma, Rarieda<br/>Siaya County, Kenya</p>
                </div>
              </div>
            </div>

            {/* Right Side: Admission Inquiry Form */}
            <div className="contact-form-wrapper animate-fade-in" style={{ animationDelay: '0.5s', opacity: 0 }}>
              <h2>Admission Inquiry</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Full Name</label>
                  <input 
                    type="text" 
                    id="name"
                    name="name"
                    className="form-control" 
                    placeholder="Enter your full name" 
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email Address</label>
                  <input 
                    type="email" 
                    id="email"
                    name="email"
                    className="form-control" 
                    placeholder="Enter your email" 
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="grid grid-cols-2" style={{ gap: '1rem', marginBottom: '20px' }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label htmlFor="phone" className="form-label">Phone Number</label>
                    <input 
                      type="tel" 
                      id="phone"
                      name="phone"
                      className="form-control" 
                      placeholder="Your phone number" 
                      value={formData.phone}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label htmlFor="grade" className="form-label">Target Grade/Form</label>
                    <select 
                      id="grade"
                      name="grade"
                      className="form-control"
                      value={formData.grade}
                      onChange={handleChange}
                      required
                    >
                      <option value="" disabled>Select a Form</option>
                      <option value="Form 1">Form 1</option>
                      <option value="Form 2">Form 2</option>
                      <option value="Form 3">Form 3</option>
                      <option value="Form 4">Form 4</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">Message / Inquiry</label>
                  <textarea 
                    id="message"
                    name="message"
                    className="form-control" 
                    placeholder="How can we help you?" 
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary submit-btn">
                  Send Message
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
