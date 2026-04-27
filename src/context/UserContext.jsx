import React, { createContext, useState, useEffect } from 'react';
import { supabase } from '../services/supabase';
import { calculateReadinessScore } from '../services/readinessEngine';

export const UserContext = createContext();

// Mock data fallback
const defaultSkills = [
  { id: '1', name: 'React.js', level: 'Intermediate', progress: 65 },
  { id: '2', name: 'JavaScript', level: 'Advanced', progress: 85 },
];
const defaultMetrics = { projects_completed: 3, practice_hours: 45, consistency_days: 12 };
const defaultUser = { name: 'Demo User', title: 'Frontend Developer', role: 'user' };

export const UserProvider = ({ children }) => {
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(defaultUser);
  const [skills, setSkills] = useState([]);
  const [metrics, setMetrics] = useState(defaultMetrics);
  const [readinessScore, setReadinessScore] = useState(0);
  const [loading, setLoading] = useState(true);
  
  // App-wide state
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // Check initial auth state
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) {
        setUser({ 
          name: session.user.email.split('@')[0], 
          title: 'Developer',
          email: session.user.email,
          role: session.user.user_metadata?.role || 'user' // Assume role from metadata
        });
        fetchUserData(session.user.id);
      } else {
        // Fallback to local storage or defaults if not logged in
        setSkills(defaultSkills);
        setMetrics(defaultMetrics);
        setLoading(false);
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) {
        setUser({ 
          name: session.user.email.split('@')[0], 
          title: 'Developer',
          email: session.user.email,
          role: session.user.user_metadata?.role || 'user'
        });
        fetchUserData(session.user.id);
      } else {
        setUser(defaultUser);
        setSkills(defaultSkills);
        setMetrics(defaultMetrics);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchUserData = async (userId) => {
    setLoading(true);
    try {
      // Fetch skills
      const { data: skillsData, error: skillsError } = await supabase
        .from('skills')
        .select('*')
        .eq('user_id', userId);
      
      if (skillsError) throw skillsError;
      setSkills(skillsData || []);

      // Fetch progress/metrics
      const { data: progressData, error: progressError } = await supabase
        .from('progress')
        .select('*')
        .eq('user_id', userId)
        .single();
      
      if (progressError && progressError.code !== 'PGRST116') { // PGRST116 is not found
        throw progressError;
      }

      if (progressData) {
        setMetrics(progressData);
      } else {
        // Insert default progress if not found
        const { data: newProgress } = await supabase
          .from('progress')
          .insert([{ user_id: userId }])
          .select()
          .single();
        if (newProgress) setMetrics(newProgress);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
      // Fallback on error
      if (skills.length === 0) setSkills(defaultSkills);
    } finally {
      setLoading(false);
    }
  };

  // Update score whenever skills or metrics change
  useEffect(() => {
    setReadinessScore(calculateReadinessScore(skills, metrics));
  }, [skills, metrics]);

  // Skill Actions
  const addSkill = async (skill) => {
    if (!session) {
      // Local only
      setSkills([...skills, { ...skill, id: Date.now().toString() }]);
      return;
    }

    try {
      const { data, error } = await supabase
        .from('skills')
        .insert([{ ...skill, user_id: session.user.id }])
        .select()
        .single();
      
      if (error) throw error;
      setSkills([...skills, data]);
    } catch (error) {
      console.error('Error adding skill:', error);
      alert('Failed to add skill.');
    }
  };

  const updateSkill = async (id, updatedSkill) => {
    if (!session) {
      setSkills(skills.map(s => s.id === id ? { ...s, ...updatedSkill } : s));
      return;
    }

    try {
      const { data, error } = await supabase
        .from('skills')
        .update(updatedSkill)
        .eq('id', id)
        .eq('user_id', session.user.id)
        .select()
        .single();

      if (error) throw error;
      setSkills(skills.map(s => s.id === id ? data : s));
    } catch (error) {
      console.error('Error updating skill:', error);
      alert('Failed to update skill.');
    }
  };

  const deleteSkill = async (id) => {
    if (!session) {
      setSkills(skills.filter(s => s.id !== id));
      return;
    }

    try {
      const { error } = await supabase
        .from('skills')
        .delete()
        .eq('id', id)
        .eq('user_id', session.user.id);

      if (error) throw error;
      setSkills(skills.filter(s => s.id !== id));
    } catch (error) {
      console.error('Error deleting skill:', error);
      alert('Failed to delete skill.');
    }
  };

  // Metrics Actions
  const updateMetrics = async (newMetrics) => {
    const updated = { ...metrics, ...newMetrics };
    
    if (!session) {
      setMetrics(updated);
      return;
    }

    try {
      const { data, error } = await supabase
        .from('progress')
        .update(newMetrics)
        .eq('user_id', session.user.id)
        .select()
        .single();

      if (error) throw error;
      setMetrics(data);
    } catch (error) {
      console.error('Error updating progress:', error);
    }
  };

  const logout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <UserContext.Provider value={{
      session, user, loading,
      skills, addSkill, updateSkill, deleteSkill,
      metrics, updateMetrics,
      readinessScore,
      searchQuery, setSearchQuery,
      logout
    }}>
      {children}
    </UserContext.Provider>
  );
};
