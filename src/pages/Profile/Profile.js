import React,{useEffect,useState} from 'react'
import ProfessionalNavbar from '../../components/Navbar/ProfessionalNavbar'
import "./Profile.css"
import { UserAuth} from '../../context/AuthContext';
import {  useNavigate } from 'react-router-dom'
import LoadingComponent from '../../components/LoadingComponent/LoadingComponent';
import Footer from '../../components/Footer/Footer';
import axios from 'axios';
import { 
    TrendingUp, 
    Assessment, 
    Schedule, 
    Star,
    PlayArrow,
    History,
    Settings,
    Logout,
    Person,
    Email,
    CalendarToday,
    EmojiEvents,
    Timeline,
    CheckCircle,
    PendingActions
} from '@mui/icons-material';

const Profile = () => {
  const navigate = useNavigate()
  const {logout,user}  = UserAuth()
  const [loading,setLoading] = useState(true)
  const [userData,setUserData] = useState({})
  const [interviewCount,setInterviewCount] = useState(0)
  const [recentInterviews,setRecentInterviews] = useState([])
  const [averageScore,setAverageScore] = useState(0)
  const [totalQuestions,setTotalQuestions] = useState(0)
  const [strengths,setStrengths] = useState([])
  const [improvements,setImprovements] = useState([])

  const handleLogout = async ()=>{
      try {
        await logout();
    } catch (error) {
        console.log(error);
    }
  }

  useEffect(()=>{
    if(user == null){
        navigate('/')
    }
},[user,navigate])

useEffect(()=>{
  if(user?.uid) {
    // Fetch user data
  axios.get(`/user/${user.uid}`).then((response)=>{
    setUserData(response.data)
    setLoading(false)
  }).catch((err)=>{
    console.log(err);
      setLoading(false)
  })

    // Fetch user interviews
  axios.get(`/userInterview/${user.uid}`).then((response)=>{
      const interviews = response.data
      setInterviewCount(interviews.length)
      setRecentInterviews(interviews.slice(0, 5)) // Last 5 interviews
      
      // Calculate average score
      if(interviews.length > 0) {
        const totalScore = interviews.reduce((sum, interview) => sum + (interview.score || 0), 0)
        setAverageScore(Math.round(totalScore / interviews.length))
        
        // Calculate total questions answered
        const totalQ = interviews.reduce((sum, interview) => sum + (interview.questionsAnswered || 0), 0)
        setTotalQuestions(totalQ)
      }

      // Mock strengths and improvements (in real app, this would come from AI analysis)
      setStrengths(['Technical Knowledge', 'Problem Solving', 'Communication'])
      setImprovements(['Time Management', 'System Design', 'Behavioral Questions'])
    }).catch((err)=>{
      console.log(err);
    })
  }
  document.title = 'Dashboard'
},[user?.uid])

  const getScoreColor = (score) => {
    if(score >= 80) return '#10B981' // Green
    if(score >= 60) return '#F59E0B' // Yellow
    return '#EF4444' // Red
  }

  const getScoreLabel = (score) => {
    if(score >= 80) return 'Excellent'
    if(score >= 60) return 'Good'
    if(score >= 40) return 'Fair'
    return 'Needs Improvement'
  }

  return (
    <>
      <ProfessionalNavbar />
      <div className="dashboard-container">
        {/* Header Section */}
        <div className="dashboard-header">
          <div className="header-content">
            <div className="user-profile">
              <div className="profile-avatar">
                <img src={user?.photoURL || '/default-avatar.png'} alt={user?.displayName || 'User'} />
                <div className="status-indicator"></div>
              </div>
              <div className="profile-info">
                <h1>Welcome back, {user?.displayName || user?.email?.split('@')[0]}!</h1>
                <p>Ready to ace your next interview?</p>
                <div className="profile-meta">
                  <span><Email /> {user?.email}</span>
                  <span><CalendarToday /> Member since {new Date().getFullYear()}</span>
                </div>
              </div>
            </div>
            <div className="header-actions">
              <button className="btn-primary" onClick={() => navigate('/home')}>
                <PlayArrow /> Start New Interview
              </button>
              <button className="btn-secondary" onClick={() => navigate('/evaluation')}>
                <History /> View History
              </button>
              <button className="btn-logout" onClick={handleLogout}>
                <Logout /> Logout
              </button>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="stats-overview">
          <div className="stat-card primary">
            <div className="stat-icon">
              <Assessment />
            </div>
            <div className="stat-content">
              <h3>{loading ? '...' : averageScore}%</h3>
              <p>Average Score</p>
              <div className="stat-trend">
                <TrendingUp />
                <span>+5% this month</span>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <Schedule />
            </div>
            <div className="stat-content">
              <h3>{loading ? '...' : interviewCount}</h3>
              <p>Interviews Completed</p>
              <div className="stat-trend">
                <TrendingUp />
                <span>+2 this week</span>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <CheckCircle />
            </div>
            <div className="stat-content">
              <h3>{loading ? '...' : totalQuestions}</h3>
              <p>Questions Answered</p>
              <div className="stat-trend">
                <TrendingUp />
                <span>+15 today</span>
              </div>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">
              <Star />
            </div>
            <div className="stat-content">
              <h3>{loading ? '...' : getScoreLabel(averageScore)}</h3>
              <p>Performance Level</p>
              <div className="performance-badge" style={{backgroundColor: getScoreColor(averageScore)}}>
                {getScoreLabel(averageScore)}
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="dashboard-grid">
          {/* Progress Section */}
          <div className="dashboard-section">
            <div className="section-header">
              <h2><Timeline /> Your Progress</h2>
              <button className="btn-text">View Details</button>
            </div>
            <div className="progress-container">
              <div className="progress-item">
                <div className="progress-header">
                  <span>Overall Performance</span>
                  <span>{averageScore}%</span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{
                      width: `${averageScore}%`,
                      backgroundColor: getScoreColor(averageScore)
                    }}
                  ></div>
                </div>
              </div>
              
              <div className="progress-item">
                <div className="progress-header">
                  <span>Technical Skills</span>
                  <span>75%</span>
        </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{width: '75%', backgroundColor: '#10B981'}}></div>
                </div>
              </div>
              
              <div className="progress-item">
                <div className="progress-header">
                  <span>Communication</span>
                  <span>68%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{width: '68%', backgroundColor: '#F59E0B'}}></div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="dashboard-section">
            <div className="section-header">
              <h2><History /> Recent Activity</h2>
              <button className="btn-text">View All</button>
            </div>
            <div className="activity-list">
              {loading ? (
                <div className="loading-placeholder">Loading recent activity...</div>
              ) : recentInterviews.length > 0 ? (
                recentInterviews.map((interview, index) => (
                  <div key={index} className="activity-item">
                    <div className="activity-icon">
                      <Assessment />
                    </div>
                    <div className="activity-content">
                      <h4>{interview.company} - {interview.role}</h4>
                      <p>Score: {interview.score || 0}% • {interview.questionsAnswered || 0} questions</p>
                      <span className="activity-time">
                        {new Date(interview.createdAt || Date.now()).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="activity-score" style={{color: getScoreColor(interview.score || 0)}}>
                      {interview.score || 0}%
                    </div>
                  </div>
                ))
              ) : (
                <div className="empty-state">
                  <Assessment />
                  <h3>No interviews yet</h3>
                  <p>Start your first interview to see your activity here</p>
                  <button className="btn-primary" onClick={() => navigate('/home')}>
                    Start Interview
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Strengths & Improvements */}
          <div className="dashboard-section">
            <div className="section-header">
              <h2><EmojiEvents /> Your Insights</h2>
            </div>
            <div className="insights-grid">
              <div className="insight-card strengths">
                <h3>Strengths</h3>
                <ul>
                  {strengths.map((strength, index) => (
                    <li key={index}>
                      <CheckCircle />
                      {strength}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="insight-card improvements">
                <h3>Areas to Improve</h3>
                <ul>
                  {improvements.map((improvement, index) => (
                    <li key={index}>
                      <PendingActions />
                      {improvement}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="dashboard-section">
            <div className="section-header">
              <h2><Settings /> Quick Actions</h2>
            </div>
            <div className="quick-actions">
              <button className="action-card" onClick={() => navigate('/home')}>
                <PlayArrow />
                <span>Start New Interview</span>
              </button>
              <button className="action-card" onClick={() => navigate('/evaluation')}>
                <History />
                <span>View History</span>
              </button>
              <button className="action-card" onClick={() => navigate('/home')}>
                <Assessment />
                <span>Practice Mode</span>
              </button>
              <button className="action-card" onClick={() => navigate('/contact')}>
                <Person />
                <span>Get Help</span>
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Profile
