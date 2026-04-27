import React, { useContext } from 'react';
import { UserContext } from '../context/UserContext';
import { Target, Code, Clock, CalendarDays, Zap, ChevronRight } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const { user, metrics, readinessScore } = useContext(UserContext);

  const getScoreColor = (score) => {
    if (score >= 80) return 'var(--success)';
    if (score >= 50) return 'var(--warning)';
    return 'var(--danger)';
  };

  const getReadinessLevel = (score) => {
    if (score >= 80) return 'Job Ready';
    if (score >= 50) return 'On Track';
    return 'Needs Work';
  };

  const scoreColor = getScoreColor(readinessScore);

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>Welcome back, {user.name.split(' ')[0]}!</h1>
          <p>Here's a summary of your job readiness progress.</p>
        </div>
        <button className="btn btn-primary">
          Update Progress
        </button>
      </div>

      <div className="dashboard-grid">
        {/* Main Score Card */}
        <div className="card score-card">
          <h2>Readiness Score</h2>
          <div className="score-container">
            <div 
              className="circular-progress" 
              style={{
                background: `conic-gradient(${scoreColor} ${readinessScore * 3.6}deg, var(--bg-dark) 0deg)`
              }}
            >
              <div className="inner-circle">
                <span className="score-value">{readinessScore}%</span>
                <span className="score-label">{getReadinessLevel(readinessScore)}</span>
              </div>
            </div>
          </div>
          <div className="score-details">
            <div className="score-item">
              <div className="score-indicator" style={{backgroundColor: 'var(--primary)'}}></div>
              <span>Skills (30%)</span>
            </div>
            <div className="score-item">
              <div className="score-indicator" style={{backgroundColor: 'var(--secondary)'}}></div>
              <span>Projects (30%)</span>
            </div>
            <div className="score-item">
              <div className="score-indicator" style={{backgroundColor: 'var(--warning)'}}></div>
              <span>Practice (20%)</span>
            </div>
            <div className="score-item">
              <div className="score-indicator" style={{backgroundColor: 'var(--success)'}}></div>
              <span>Consistency (20%)</span>
            </div>
          </div>
        </div>

        {/* AI Suggestions Card */}
        <div className="card suggestions-card">
          <div className="card-header">
            <div className="flex items-center gap-2">
              <Zap className="text-warning" size={24} style={{color: 'var(--warning)'}} />
              <h2>AI Suggestions</h2>
            </div>
          </div>
          <div className="suggestions-list">
            {readinessScore < 50 && (
              <div className="suggestion-item critical">
                <div className="suggestion-icon">!</div>
                <div className="suggestion-content">
                  <h4>Focus on Core Skills</h4>
                  <p>Your skill score is holding you back. Complete your pending Node.js module.</p>
                </div>
              </div>
            )}
            {metrics.projectsCompleted < 5 && (
              <div className="suggestion-item">
                <div className="suggestion-icon"><Code size={16} /></div>
                <div className="suggestion-content">
                  <h4>Build More Projects</h4>
                  <p>You need {5 - metrics.projectsCompleted} more projects to maximize your project score.</p>
                </div>
              </div>
            )}
            <div className="suggestion-item">
              <div className="suggestion-icon"><Clock size={16} /></div>
              <div className="suggestion-content">
                <h4>Maintain Daily Practice</h4>
                <p>Try to add 2 hours of focused practice today to keep your streak alive.</p>
              </div>
            </div>
            {readinessScore >= 80 && (
              <div className="suggestion-item success">
                <div className="suggestion-icon">★</div>
                <div className="suggestion-content">
                  <h4>Start Applying</h4>
                  <p>You're job-ready! Check the Opportunities tab for matched roles.</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="metrics-grid">
          <div className="card metric-card">
            <div className="metric-icon-wrapper" style={{background: 'rgba(139, 92, 246, 0.2)', color: 'var(--primary)'}}>
              <Target size={24} />
            </div>
            <div className="metric-info">
              <h3>Skills</h3>
              <div className="metric-value">4 <span className="metric-sub">Tracked</span></div>
            </div>
          </div>
          
          <div className="card metric-card">
            <div className="metric-icon-wrapper" style={{background: 'rgba(14, 165, 233, 0.2)', color: 'var(--secondary)'}}>
              <Code size={24} />
            </div>
            <div className="metric-info">
              <h3>Projects</h3>
              <div className="metric-value">{metrics.projectsCompleted} <span className="metric-sub">Completed</span></div>
            </div>
          </div>
          
          <div className="card metric-card">
            <div className="metric-icon-wrapper" style={{background: 'rgba(245, 158, 11, 0.2)', color: 'var(--warning)'}}>
              <Clock size={24} />
            </div>
            <div className="metric-info">
              <h3>Practice</h3>
              <div className="metric-value">{metrics.practiceHours} <span className="metric-sub">Hours</span></div>
            </div>
          </div>
          
          <div className="card metric-card">
            <div className="metric-icon-wrapper" style={{background: 'rgba(16, 185, 129, 0.2)', color: 'var(--success)'}}>
              <CalendarDays size={24} />
            </div>
            <div className="metric-info">
              <h3>Consistency</h3>
              <div className="metric-value">{metrics.streakDays} <span className="metric-sub">Day Streak 🔥</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
