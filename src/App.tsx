import React from 'react';
import { useAuthStore } from './store/authStore';
import { Landing } from './pages/Landing';
import { Auth } from './pages/Auth';
import { DashboardLayout } from './pages/Dashboard/DashboardLayout';
import { useState } from 'react';

const AppContent: React.FC = () => {
  const { isAuthenticated, user } = useAuthStore();
  const [view, setView] = useState<'landing' | 'auth'>('landing');

  // Logic for displaying correct view
  if (isAuthenticated && user) {
    return <DashboardLayout />;
  }

  if (view === 'auth') {
    return (
      <Auth 
        initialRole="farmer" 
        onBack={() => setView('landing')} 
      />
    );
  }

  return (
    <Landing 
      onNavigateToAuth={() => {
        setView('auth');
      }} 
    />
  );
};

export default function App() {
  return (
    <div className="min-h-screen text-gray-800 font-sans selection:bg-emerald-200">
      <AppContent />
    </div>
  );
}
