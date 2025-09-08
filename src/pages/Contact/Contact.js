import React, { useEffect, useState } from 'react';
import "./Contact.css";
import ProfessionalNavbar from "../../components/Navbar/ProfessionalNavbar";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: '',
    message: '',
    consent: false
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    document.title = 'Contact Us - EIRA Interview Platform';
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      alert('Thank you for your message! We\'ll get back to you soon.');
      setFormData({
        name: '',
        email: '',
        topic: '',
        message: '',
        consent: false
      });
    }, 1000);
  };

  return (
    <>
      <ProfessionalNavbar />
      <div className="contact-hero">
        <div className="contact-hero-content">
          <h1>Get in Touch</h1>
          <p>Ready to transform your interview preparation experience? Our team is here to help you get started with EIRA's advanced AI-powered platform.</p>
        </div>
      </div>

      <section className="contact-main">
        <div className="contact-container">
          <div className="contact-info-section">
            <h2>Contact Information</h2>
            <div className="availability-notice">
              <div className="notice-icon">ℹ️</div>
              <div className="notice-content">
                <h4>Current Availability</h4>
                <p>Our services are currently available exclusively for students of AJCE (Amal Jyothi College of Engineering) as we focus on perfecting our platform and ensuring optimal performance. This controlled rollout allows us to gather valuable feedback and optimize our systems for future scalability.</p>
              </div>
            </div>
            <div className="contact-methods">
              <div className="contact-method">
                <div className="contact-icon">📧</div>
                <div className="contact-details">
                  <h4>General Inquiries</h4>
                  <p><a href="mailto:info@eira.app">info@eira.app</a></p>
                  <span className="response-time">Response within 24 hours</span>
                </div>
              </div>

              <div className="contact-method">
                <div className="contact-icon">🕒</div>
                <div className="contact-details">
                  <h4>Business Hours</h4>
                  <p>Monday - Friday</p>
                  <span className="response-time">9:00 AM - 6:00 PM UTC</span>
                </div>
              </div>

              <div className="contact-method">
                <div className="contact-icon">💼</div>
                <div className="contact-details">
                  <h4>Enterprise Solutions</h4>
                  <p><a href="mailto:enterprise@eira.app">enterprise@eira.app</a></p>
                  <span className="response-time">Custom implementations and partnerships</span>
                </div>
              </div>

              <div className="contact-method">
                <div className="contact-icon">🔧</div>
                <div className="contact-details">
                  <h4>Technical Support</h4>
                  <p><a href="mailto:support@eira.app">support@eira.app</a></p>
                  <span className="response-time">Platform assistance and troubleshooting</span>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-section">
            <h2>Send us a Message</h2>
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Full Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email address"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="topic">Inquiry Type *</label>
                <select
                  id="topic"
                  name="topic"
                  value={formData.topic}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select inquiry type</option>
                  <option value="demo">Request Demo</option>
                  <option value="pricing">Pricing Information</option>
                  <option value="enterprise">Enterprise Solutions</option>
                  <option value="technical">Technical Support</option>
                  <option value="partnership">Partnership Opportunities</option>
                  <option value="feedback">Product Feedback</option>
                  <option value="scaling">Future Scaling Inquiries</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows="6"
                  placeholder="Tell us about your needs and how we can help you achieve your interview preparation goals..."
                  required
                ></textarea>
              </div>

              <div className="form-group checkbox-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="consent"
                    checked={formData.consent}
                    onChange={handleInputChange}
                    required
                  />
                  <span className="checkmark"></span>
                  I agree to be contacted regarding my inquiry and consent to the processing of my personal data for business purposes.
                </label>
              </div>

              <button 
                type="submit" 
                className="submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="faq-section">
        <div className="faq-container">
          <h2>Frequently Asked Questions</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h4>How does EIRA's AI technology work?</h4>
              <p>Our platform combines advanced speech recognition, natural language processing, and machine learning to analyze interview responses and provide comprehensive feedback on performance, communication skills, and technical knowledge automatically.</p>
            </div>
            <div className="faq-item">
              <h4>What makes EIRA different from traditional interview prep?</h4>
              <p>Unlike traditional methods that require scheduling and human interaction, EIRA provides 24/7 access to realistic interview simulations with instant, AI-powered feedback that's more consistent and comprehensive than human evaluation.</p>
            </div>
            <div className="faq-item">
              <h4>Why is EIRA currently limited to AJCE students?</h4>
              <p>We're currently in a controlled rollout phase, focusing on perfecting our platform with AJCE students. This allows us to gather valuable feedback, optimize performance, and ensure scalability before expanding to a wider audience.</p>
            </div>
            <div className="faq-item">
              <h4>When will EIRA be available to other institutions?</h4>
              <p>We're actively working on scaling our infrastructure and expanding our services. We plan to gradually roll out to other institutions and organizations as we ensure optimal performance and user experience.</p>
            </div>
            <div className="faq-item">
              <h4>Can EIRA be customized for our organization?</h4>
              <p>Absolutely! We offer enterprise solutions with custom question banks, branded interfaces, and integration capabilities to meet your specific organizational needs and training objectives.</p>
            </div>
            <div className="faq-item">
              <h4>What kind of support do you provide?</h4>
              <p>We offer comprehensive support including technical assistance, onboarding guidance, training sessions, and dedicated account management for enterprise clients to ensure successful platform adoption.</p>
            </div>
            <div className="faq-item">
              <h4>How secure is the platform?</h4>
              <p>EIRA implements enterprise-grade security measures including encrypted data transmission, secure authentication, and strict privacy policies to protect all user information and interview data.</p>
            </div>
            <div className="faq-item">
              <h4>What industries does EIRA support?</h4>
              <p>Our platform is designed to support interview preparation across various industries including technology, finance, healthcare, consulting, and more, with customizable question sets for different roles and sectors.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
