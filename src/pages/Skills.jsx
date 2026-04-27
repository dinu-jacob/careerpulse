import React, { useContext, useState } from 'react';
import { UserContext } from '../context/UserContext';
import { Plus, Edit2, Trash2, Target, Check, X } from 'lucide-react';
import './Skills.css';

const Skills = () => {
  const { skills, addSkill, updateSkill, deleteSkill, searchQuery } = useContext(UserContext);
  const [isAdding, setIsAdding] = useState(false);
  const [newSkill, setNewSkill] = useState({ name: '', level: 'Beginner', progress: 0 });
  const [editingId, setEditingId] = useState(null);
  const [editSkillData, setEditSkillData] = useState(null);

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (newSkill.name.trim()) {
      addSkill({
        ...newSkill,
        progress: parseInt(newSkill.progress, 10)
      });
      setNewSkill({ name: '', level: 'Beginner', progress: 0 });
      setIsAdding(false);
    }
  };

  const startEditing = (skill) => {
    setEditingId(skill.id);
    setEditSkillData({ ...skill });
  };

  const handleSaveEdit = () => {
    if (editSkillData.name.trim()) {
      updateSkill(editingId, {
        ...editSkillData,
        progress: parseInt(editSkillData.progress, 10)
      });
      setEditingId(null);
      setEditSkillData(null);
    }
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditSkillData(null);
  };

  const getProgressColor = (progress) => {
    if (progress >= 80) return 'var(--success)';
    if (progress >= 40) return 'var(--warning)';
    return 'var(--danger)';
  };

  // Filter skills based on search query
  const filteredSkills = (skills || []).filter(skill => {
    if (!searchQuery) return true;
    return skill.name.toLowerCase().includes(searchQuery.toLowerCase());
  });

  return (
    <div className="skills-page">
      <div className="page-header">
        <div>
          <h1>Skills Tracker</h1>
          <p>Manage your technical and soft skills</p>
        </div>
        <button className="btn btn-primary" onClick={() => setIsAdding(!isAdding)}>
          <Plus size={18} />
          Add Skill
        </button>
      </div>

      {isAdding && (
        <div className="card add-skill-form">
          <h3>Add New Skill</h3>
          <form onSubmit={handleAddSkill} className="form-grid">
            <div className="input-group">
              <label>Skill Name</label>
              <input 
                type="text" 
                className="input-control" 
                value={newSkill.name}
                onChange={(e) => setNewSkill({...newSkill, name: e.target.value})}
                placeholder="e.g., React.js, Python, Leadership"
                required
              />
            </div>
            <div className="input-group">
              <label>Level</label>
              <select 
                className="input-control"
                value={newSkill.level}
                onChange={(e) => setNewSkill({...newSkill, level: e.target.value})}
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
            <div className="input-group">
              <label>Progress ({newSkill.progress}%)</label>
              <input 
                type="range" 
                min="0" max="100" 
                className="range-control"
                value={newSkill.progress}
                onChange={(e) => setNewSkill({...newSkill, progress: e.target.value})}
              />
            </div>
            <div className="form-actions">
              <button type="button" className="btn btn-outline" onClick={() => setIsAdding(false)}>Cancel</button>
              <button type="submit" className="btn btn-primary">Save Skill</button>
            </div>
          </form>
        </div>
      )}

      <div className="skills-list">
        {filteredSkills.map(skill => (
          <div key={skill.id} className="card skill-card">
            {editingId === skill.id ? (
              <div className="skill-edit-mode">
                 <div className="input-group" style={{ marginBottom: '0.5rem' }}>
                  <input 
                    type="text" 
                    className="input-control" 
                    value={editSkillData.name}
                    onChange={(e) => setEditSkillData({...editSkillData, name: e.target.value})}
                    style={{ padding: '0.5rem' }}
                  />
                </div>
                <div className="input-group" style={{ marginBottom: '0.5rem' }}>
                  <select 
                    className="input-control"
                    value={editSkillData.level}
                    onChange={(e) => setEditSkillData({...editSkillData, level: e.target.value})}
                    style={{ padding: '0.5rem' }}
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
                <div className="input-group">
                  <label style={{ fontSize: '0.75rem' }}>Progress: {editSkillData.progress}%</label>
                  <input 
                    type="range" 
                    min="0" max="100" 
                    className="range-control"
                    value={editSkillData.progress}
                    onChange={(e) => setEditSkillData({...editSkillData, progress: e.target.value})}
                  />
                </div>
                <div className="skill-actions" style={{ marginTop: '1rem', justifyContent: 'flex-end' }}>
                  <button className="btn-icon" onClick={cancelEditing}><X size={16} /></button>
                  <button className="btn-icon" style={{color: 'var(--success)'}} onClick={handleSaveEdit}><Check size={16} /></button>
                </div>
              </div>
            ) : (
              <>
                <div className="skill-header">
                  <div className="skill-info">
                    <h3>{skill.name}</h3>
                    <span className={`badge badge-${skill.level.toLowerCase()}`}>{skill.level}</span>
                  </div>
                  <div className="skill-actions">
                    <button className="btn-icon" onClick={() => startEditing(skill)}><Edit2 size={16} /></button>
                    <button className="btn-icon text-danger" onClick={() => deleteSkill(skill.id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                <div className="skill-progress-container">
                  <div className="flex justify-between" style={{marginBottom: '0.5rem', fontSize: '0.875rem'}}>
                    <span>Progress</span>
                    <span style={{fontWeight: 600}}>{skill.progress}%</span>
                  </div>
                  <div className="progress-bar-bg">
                    <div 
                      className="progress-bar-fill" 
                      style={{
                        width: `${skill.progress}%`,
                        backgroundColor: getProgressColor(skill.progress)
                      }}
                    ></div>
                  </div>
                </div>
              </>
            )}
          </div>
        ))}
        {filteredSkills.length === 0 && !isAdding && (
          <div className="empty-state">
            <Target size={48} />
            <h3>No skills found</h3>
            <p>{searchQuery ? "Try adjusting your search." : "Add your first skill to start tracking your progress."}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Skills;
