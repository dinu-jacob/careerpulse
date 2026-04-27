import React, { useState, useContext } from 'react';
import { Briefcase, GraduationCap, FileText, ExternalLink, MapPin, DollarSign, Clock } from 'lucide-react';
import { UserContext } from '../context/UserContext';
import './Opportunities.css';

const mockOpportunities = [
  {
    id: 1,
    type: 'Job',
    title: 'Frontend Developer',
    company: 'TechCorp Solutions',
    location: 'Remote',
    salary: '$70k - $90k',
    posted: '2 days ago',
    matchScore: 92,
    icon: Briefcase,
    color: 'var(--primary)'
  },
  {
    id: 2,
    type: 'Internship',
    title: 'React Engineering Intern',
    company: 'StartupX',
    location: 'San Francisco, CA',
    salary: '$30/hr',
    posted: '5 hours ago',
    matchScore: 85,
    icon: GraduationCap,
    color: 'var(--secondary)'
  },
  {
    id: 3,
    type: 'Exam',
    title: 'SSC CGL Tier 1',
    company: 'Staff Selection Commission',
    location: 'All India',
    salary: 'Level 4-8',
    posted: 'Closing in 5 days',
    matchScore: 60,
    icon: FileText,
    color: 'var(--warning)'
  },
  {
    id: 4,
    type: 'Job',
    title: 'Junior Web Developer',
    company: 'Creative Agency',
    location: 'New York, NY (Hybrid)',
    salary: '$65k - $75k',
    posted: '1 week ago',
    matchScore: 78,
    icon: Briefcase,
    color: 'var(--primary)'
  }
];

const Opportunities = () => {
  const [filter, setFilter] = useState('All');
  const { searchQuery } = useContext(UserContext);

  const filteredOps = mockOpportunities.filter(op => {
    const matchesFilter = filter === 'All' || op.type === filter;
    const matchesSearch = !searchQuery || 
      op.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      op.company.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="opportunities-page">
      <div className="page-header">
        <div>
          <h1>Opportunity Feed</h1>
          <p>Curated jobs, internships, and exams based on your skills</p>
        </div>
      </div>

      <div className="filter-tabs">
        {['All', 'Job', 'Internship', 'Exam'].map(tab => (
          <button 
            key={tab}
            className={`tab-btn ${filter === tab ? 'active' : ''}`}
            onClick={() => setFilter(tab)}
          >
            {tab === 'All' ? 'All' : `${tab}s`}
          </button>
        ))}
      </div>

      <div className="opportunities-list">
        {filteredOps.map(op => (
          <div key={op.id} className="card opp-card">
            <div className="opp-header">
              <div className="opp-icon" style={{ backgroundColor: `${op.color}20`, color: op.color }}>
                <op.icon size={24} />
              </div>
              <div className="opp-match">
                <span className="match-score">{op.matchScore}% Match</span>
              </div>
            </div>
            
            <div className="opp-body">
              <span className="opp-type" style={{ color: op.color }}>{op.type}</span>
              <h3>{op.title}</h3>
              <p className="opp-company">{op.company}</p>
              
              <div className="opp-details">
                <div className="detail-item">
                  <MapPin size={14} />
                  <span>{op.location}</span>
                </div>
                <div className="detail-item">
                  <DollarSign size={14} />
                  <span>{op.salary}</span>
                </div>
                <div className="detail-item">
                  <Clock size={14} />
                  <span>{op.posted}</span>
                </div>
              </div>
            </div>
            
            <div className="opp-footer">
              <button className="btn btn-outline w-full">
                View Details
              </button>
              <button className="btn btn-primary w-full">
                Apply Now <ExternalLink size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Opportunities;
