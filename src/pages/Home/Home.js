import React, { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ProfessionalNavbar from '../../components/Navbar/ProfessionalNavbar'
import axios from "axios"
import "./Home.css"
import LoadingComponent from '../../components/LoadingComponent/LoadingComponent'
import Footer from '../../components/Footer/Footer'
import { 
    Assessment, 
    Schedule, 
    Star,
    PlayArrow,
    School,
    Work,
    Business,
    Search,
    Refresh
} from '@mui/icons-material'
const Home = () => {
  const navigate = useNavigate()
  const [interviews, setInterviews] = useState([])
  const [interviewList,setInterviewList] = useState([])
  const [loading,setLoading] = useState(true)

  // Only keeping interviews listing on the Home page

  useEffect(() => {
    document.title = 'Dashboard'
    axios.get('/interview')
      .then(response => {
        setInterviewList(response.data)
        setInterviews(response.data)
        setLoading(false)
      })
      .catch(error => {
        console.log(error);
      });
    
  }, [])

  const companies = useMemo(() => {
    return Array.from(new Set((interviewList || []).map(i => i.company))).sort()
  }, [interviewList])
  const roles = useMemo(() => {
    return Array.from(new Set((interviewList || []).map(i => i.role))).sort()
  }, [interviewList])

  // Derive companies and roles for counts in the header
  
  return (
    <>
      <ProfessionalNavbar />
      <div className='dashboard-container' id="home">

          {/* Available Interviews */}
          <div className="interviews-section">
            <div className="interviews-header">
              <div className="header-content">
                <div className="header-text">
                  <h2><School /> Available Interviews</h2>
                  <p>Choose from our curated collection of interview questions</p>
                </div>
                <div className="header-stats">
                  <div className="stat-item">
                    <span className="stat-number">{interviews.length}</span>
                    <span className="stat-label">Available</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">{companies.length}</span>
                    <span className="stat-label">Companies</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">{roles.length}</span>
                    <span className="stat-label">Roles</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="interviews-content">
              {loading ? (
                <div className="loading-container">
                  <LoadingComponent />
                  <p>Loading available interviews...</p>
                </div>
              ) : interviews.length !== 0 ? (
                <div className="interviews-grid">
                  {interviews.map((element) => (
                    <div key={element._id} className="professional-interview-card">
                      <div className="card-header">
                        <div className="company-info">
                          <div className="company-logo">
                            <Business />
                          </div>
                          <div className="company-details">
                            <h3>{element.company}</h3>
                            <p>{element.role}</p>
                          </div>
                        </div>
                        <div className="difficulty-badge">
                          <span>Intermediate</span>
                        </div>
                      </div>
                      
                      <div className="card-body">
                        <div className="interview-stats">
                          <div className="stat">
                            <Assessment />
                            <span>{element.questions?.length || 0} Questions</span>
                          </div>
                          <div className="stat">
                            <Schedule />
                            <span>15-20 min</span>
                          </div>
                          <div className="stat">
                            <Star />
                            <span>4.8 Rating</span>
                          </div>
                        </div>
                        
                        <div className="interview-description">
                          <p>Practice with real interview questions from {element.company} for the {element.role} position.</p>
                        </div>
                      </div>
                      
                      <div className="card-footer">
                        <button className="btn-start-interview" onClick={() => navigate(`/interview/${element._id}`)}>
                          <PlayArrow />
                          Start Interview
                        </button>
                        <button className="btn-preview" onClick={() => navigate(`/interview/${element._id}`)}>
                          <Search />
                          Preview
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <div className="empty-icon">
                    <Work />
                  </div>
                  <h3>No interviews found</h3>
                  <p>Try adjusting your search criteria or browse all available interviews</p>
                  <button className="btn-primary" onClick={() => {
                    setInterviews(interviewList);
                  }}>
                    <Refresh />
                    Reset Filters
                  </button>
                </div>
              )}
            </div>
          </div>
      </div>
      <Footer />
    </>
  )
}

export default Home
