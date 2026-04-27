import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { UserContext } from '../context/UserContext';

const ProtectedRoute = ({ children }) => {
  const { session, loading } = useContext(UserContext);
  const location = useLocation();

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: 'var(--bg-dark)' }}>
        <div style={{ color: 'var(--primary)', fontSize: '1.5rem' }}>Loading CareerPulse...</div>
      </div>
    );
  }

  // Allow access without session if Supabase is not configured yet to prevent hard lockouts during setup
  const isSupabaseConfigured = import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_URL !== 'https://placeholder-url.supabase.co';
  
  if (!session && isSupabaseConfigured) {
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  return children;
};

export default ProtectedRoute;
