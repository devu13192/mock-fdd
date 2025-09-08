import React, { useEffect } from 'react'
import "./Landing.css"
import ProfessionalNavbar from "../../components/Navbar/ProfessionalNavbar"
import { Link } from "react-router-dom";
const Landing = () => {
  useEffect(()=>{
    document.title = 'EIRA - AI-Powered Interview Preparation Platform'
  },[])
  return (
    <>
    <ProfessionalNavbar />
    <div className='landing-container' id='home'>
      <div className='uhalf'>
        <h1>AI-Powered Interview <span>Excellence.</span></h1>
      </div>
      <div className='lhalf'>
      <Link className="button-28" to="/login">Get Started</Link>
      </div>
    </div>
    <section className='features-section'>
      <div className='features-inner'>
        <h2 className='section-title'>Revolutionary Interview Preparation</h2>
        <p className='features-subtitle section-subtitle'>Experience the future of interview practice with our cutting-edge AI technology that delivers personalized insights, real-time feedback, and comprehensive performance analysis.</p>
        <div className='features-grid'>
          <div className='feature-card'>
            <div className='feature-icon'>🎤</div>
            <h4>Advanced Speech Recognition</h4>
            <p>State-of-the-art speech-to-text technology that captures every detail of your interview responses with exceptional accuracy and clarity.</p>
          </div>
          <div className='feature-card'>
            <div className='feature-icon'>🤖</div>
            <h4>Intelligent AI Analysis</h4>
            <p>Sophisticated natural language processing that evaluates your responses and provides detailed insights on communication skills and technical knowledge.</p>
          </div>
          <div className='feature-card'>
            <div className='feature-icon'>📊</div>
            <h4>Comprehensive Analytics</h4>
            <p>Detailed performance metrics and actionable recommendations that help you identify strengths and areas for improvement.</p>
          </div>
          <div className='feature-card'>
            <div className='feature-icon'>🔐</div>
            <h4>Enterprise Security</h4>
            <p>Bank-level security with advanced authentication, encrypted data transmission, and comprehensive privacy protection for your peace of mind.</p>
          </div>
        </div>
        <div className='features-cta'>
          <Link to="/about" className="learn-more-btn">Discover Our Technology</Link>
          <Link to="/contact" className="contact-btn">Contact Sales</Link>
        </div>
      </div>
    </section>
    </>
  )
}

export default Landing
