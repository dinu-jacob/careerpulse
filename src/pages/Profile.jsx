import React, { useContext } from 'react';
import { UserContext } from '../context/UserContext';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Award, Flame, Star, Trophy } from 'lucide-react';
import './Profile.css';

const mockChartData = [
  { name: 'Week 1', score: 30 },
  { name: 'Week 2', score: 45 },
  { name: 'Week 3', score: 55 },
  { name: 'Week 4', score: 62 },
  { name: 'Week 5', score: 75 },
  { name: 'Current', score: 85 },
];

const Profile = () => {
  const { user, metrics, readinessScore } = useContext(UserContext);

  const updatedChartData = [...mockChartData];
  updatedChartData[updatedChartData.length - 1] = { name: 'Current', score: readinessScore };

  return (
    <div className="profile-page">
      <div className="profile-header card">
        <div className="profile-avatar-large">
          {user.name.charAt(0)}
        </div>
        <div className="profile-info">
          <h1>{user.name}</h1>
          <p className="profile-title">{user.title}</p>
          <div className="profile-badges">
            <span className="badge badge-advanced"><Trophy size={12} style={{marginRight: '4px'}} /> Top 10% Learner</span>
            <span className="badge badge-intermediate"><Flame size={12} style={{marginRight: '4px'}} /> {metrics.streakDays} Day Streak</span>
          </div>
        </div>
        <button className="btn btn-primary edit-profile-btn">Edit Profile</button>
      </div>

      <div className="profile-grid">
        <div className="card chart-card">
          <div className="card-header">
            <h2>Readiness Score Trend</h2>
            <p>Your progress over the last 6 weeks</p>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={updatedChartData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--text-secondary)" tick={{fill: 'var(--text-secondary)'}} />
                <YAxis stroke="var(--text-secondary)" tick={{fill: 'var(--text-secondary)'}} domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--primary)' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="score" 
                  stroke="var(--primary)" 
                  strokeWidth={3}
                  dot={{ fill: 'var(--bg-card)', stroke: 'var(--primary)', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, fill: 'var(--primary)' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card achievements-card">
          <div className="card-header">
            <h2>Achievements</h2>
          </div>
          <div className="achievements-list">
            <div className="achievement-item earned">
              <div className="achievement-icon"><Flame size={24} /></div>
              <div className="achievement-details">
                <h4>7-Day Streak</h4>
                <p>Consistently practiced for a week</p>
              </div>
            </div>
            <div className="achievement-item earned">
              <div className="achievement-icon"><Star size={24} /></div>
              <div className="achievement-details">
                <h4>First Project</h4>
                <p>Completed your first portfolio project</p>
              </div>
            </div>
            <div className="achievement-item locked">
              <div className="achievement-icon"><Award size={24} /></div>
              <div className="achievement-details">
                <h4>Job Ready</h4>
                <p>Reach 80% Readiness Score</p>
              </div>
              <div className="achievement-progress">
                <span>{readinessScore} / 80</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
