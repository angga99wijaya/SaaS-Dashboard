import { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';

function AppContent() {
  const { user, logout } = useAuth();
  const [loggedIn, setLoggedIn] = useState(false);
  if (!loggedIn || !user) return <LoginPage onLogin={() => setLoggedIn(true)} />;
  return <DashboardPage onLogout={() => { logout(); setLoggedIn(false); }} />;
}

export default function App() {
  return <AuthProvider><AppContent /></AuthProvider>;
}