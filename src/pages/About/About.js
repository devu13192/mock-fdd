import React, { useEffect } from 'react';
import "./About.css";
import ProfessionalNavbar from "../../components/Navbar/ProfessionalNavbar";

const About = () => {
  useEffect(() => {
    document.title = 'About EIRA - AI-Powered Interview Platform';
  }, []);

  return (
    <>
      <ProfessionalNavbar />
      <div className="about-hero">
        <div className="about-hero-content">
          <h1>About EIRA</h1>
          <p>Leading the future of interview preparation with intelligent AI technology that transforms how candidates prepare for success.</p>
        </div>
      </div>

      <section className="mission-section">
        <div className="mission-container">
          <div className="mission-content">
            <h2>Our Mission</h2>
            <p>EIRA is revolutionizing interview preparation by providing a sophisticated, AI-driven platform that delivers personalized practice experiences. We eliminate the traditional barriers of scheduling conflicts and limited availability, offering 24/7 access to comprehensive interview simulation and analysis powered entirely by artificial intelligence.</p>
            <div className="mission-stats">
              <div className="stat-item">
                <h3>Intelligent</h3>
                <p>AI-Powered Analysis</p>
              </div>
              <div className="stat-item">
                <h3>Accessible</h3>
                <p>24/7 Availability</p>
              </div>
              <div className="stat-item">
                <h3>Comprehensive</h3>
                <p>Full-Spectrum Feedback</p>
              </div>
            </div>
          </div>
          <div className="mission-image">
            <div className="image-placeholder">
              <span>🚀</span>
            </div>
          </div>
        </div>
      </section>

      <section className="story-section">
        <div className="story-container">
          <h2>Our Story</h2>
          <div className="story-content">
            <div className="story-text">
              <p>EIRA was born from a fundamental insight: the traditional interview preparation model was broken. Students and professionals faced significant challenges accessing quality practice opportunities due to high costs, inconsistent feedback quality, and the inability to practice at their own pace.</p>
              <p>We recognized that AI technology could bridge this gap. By combining advanced artificial intelligence, natural language processing, and speech recognition, we've created a platform that not only simulates realistic interview experiences but provides deeper insights than traditional methods, all without the need for human intervention.</p>
              <p><strong>Current Availability:</strong> Our services are currently available exclusively for students of AJCE (Amal Jyothi College of Engineering) as we focus on perfecting our platform and ensuring optimal performance. This controlled rollout allows us to gather valuable feedback and optimize our systems for future scalability.</p>
            </div>
            <div className="story-timeline">
              <div className="timeline-item">
                <div className="timeline-marker">2023</div>
                <div className="timeline-content">
                  <h4>Foundation</h4>
                  <p>Core platform development with authentication and basic interview functionality</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-marker">2024</div>
                <div className="timeline-content">
                  <h4>Innovation</h4>
                  <p>Advanced AI integration and comprehensive performance analytics</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-marker">2025</div>
                <div className="timeline-content">
                  <h4>Expansion</h4>
                  <p>Enterprise solutions and advanced speech analysis capabilities</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="values-section">
        <div className="values-container">
          <h2>Our Values</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">🎯</div>
              <h3>Excellence</h3>
              <p>We strive for excellence in every aspect of our platform, from user experience to technical performance and customer support.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🤖</div>
              <h3>Innovation</h3>
              <p>Continuously pushing the boundaries of what's possible with AI and machine learning to deliver cutting-edge solutions.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">📊</div>
              <h3>Data-Driven</h3>
              <p>Leveraging comprehensive analytics and insights to provide actionable feedback and continuous improvement.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🔒</div>
              <h3>Trust</h3>
              <p>Building trust through robust security measures, transparent practices, and reliable service delivery.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">🚀</div>
              <h3>Scalability</h3>
              <p>Designing solutions that grow with our clients' needs while maintaining performance and quality standards.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">💡</div>
              <h3>User-Centric</h3>
              <p>Placing user needs at the center of our design decisions to create intuitive and effective solutions.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="team-section">
        <div className="team-container">
          <h2>Our Expertise</h2>
          <div className="team-grid">
            <div className="team-member">
              <div className="member-avatar">
                <span>💻</span>
              </div>
              <h3>Frontend Excellence</h3>
              <p className="member-title">React.js Development</p>
              <p className="member-bio">Modern, responsive user interfaces that provide seamless user experiences across all devices and platforms.</p>
            </div>
            <div className="team-member">
              <div className="member-avatar">
                <span>⚙️</span>
              </div>
              <h3>Backend Architecture</h3>
              <p className="member-title">Node.js & Express.js</p>
              <p className="member-bio">Robust, scalable server infrastructure designed to handle high-performance requirements and complex integrations.</p>
            </div>
            <div className="team-member">
              <div className="member-avatar">
                <span>🗄️</span>
              </div>
              <h3>Data Management</h3>
              <p className="member-title">MongoDB Solutions</p>
              <p className="member-bio">Efficient data architecture that ensures fast access, secure storage, and reliable performance for all user interactions.</p>
            </div>
            <div className="team-member">
              <div className="member-avatar">
                <span>🧠</span>
              </div>
              <h3>AI & Machine Learning</h3>
              <p className="member-title">Intelligent Systems</p>
              <p className="member-bio">Advanced natural language processing and speech recognition that delivers accurate, meaningful insights and feedback without human intervention.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="technology-section">
        <div className="technology-container">
          <h2>Our Technology</h2>
          <div className="tech-content">
            <div className="tech-description">
              <p>EIRA leverages cutting-edge technology to deliver a platform that's not just powerful, but also intuitive and reliable. Our architecture is designed for performance, security, and scalability, ensuring we can meet the needs of individual users and enterprise clients alike with fully automated AI-powered solutions.</p>
              <div className="tech-features">
                <div className="tech-feature">
                  <h4>🔐 Enterprise Security</h4>
                  <p>Google OAuth 2.0 integration with JWT tokens and role-based access control for maximum security</p>
                </div>
                <div className="tech-feature">
                  <h4>🎤 Advanced Speech Processing</h4>
                  <p>State-of-the-art speech recognition technology for seamless interview simulation and response capture</p>
                </div>
                <div className="tech-feature">
                  <h4>🤖 Intelligent Analysis</h4>
                  <p>Sophisticated NLP algorithms that provide comprehensive performance evaluation and personalized insights automatically</p>
                </div>
                <div className="tech-feature">
                  <h4>📊 Comprehensive Analytics</h4>
                  <p>Detailed performance metrics and actionable recommendations generated instantly by our AI systems</p>
                </div>
              </div>
            </div>
            <div className="tech-visual">
              <div className="tech-diagram">
                <div className="diagram-layer">
                  <span>🎤</span>
                  <p>Input Capture</p>
                </div>
                <div className="diagram-layer">
                  <span>🔄</span>
                  <p>Processing</p>
                </div>
                <div className="diagram-layer">
                  <span>📈</span>
                  <p>Analysis</p>
                </div>
                <div className="diagram-layer">
                  <span>💡</span>
                  <p>Insights</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-container">
          <h2>Ready to Experience the Future of Interview Preparation?</h2>
          <p>Currently available exclusively for AJCE students as we perfect our platform. Join us in this exciting journey as we prepare to scale our revolutionary AI-powered interview preparation technology to a wider audience.</p>
          <div className="cta-buttons">
            <a href="/login" className="cta-btn primary">Start Your Journey</a>
            <a href="/contact" className="cta-btn secondary">Learn More</a>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
