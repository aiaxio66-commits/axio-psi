import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Notifications from './pages/Notifications';
import Assessments from './pages/Assessments';
import Homework from './pages/Homework';
import Materials from './pages/Materials';
import Events from './pages/Events';
import QA from './pages/QA';
import Layout from './Layout';
import './index.css';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const [username, setUsername] = useState('User');
  const [userRole, setUserRole] = useState('Student');

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  // Simple route guard to simulate login
  const isAuthenticated = true; // For demo, always true

  return (
    <Router>
      <Routes>

        <Route path="/" element={<Login setUsername={setUsername} setUserRole={setUserRole} />} />

        {/* Protected Routes */}
        <Route element={<Layout />}>
          <Route
            path="/dashboard"
            element={<Dashboard username={username} toggleTheme={toggleTheme} isDarkMode={isDarkMode} />}
          />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/assessments" element={<Assessments userRole={userRole} />} />
          <Route path="/homework" element={<Homework userRole={userRole} />} />
          <Route path="/materials" element={<Materials userRole={userRole} />} />
          <Route path="/events" element={<Events userRole={userRole} />} />
          <Route path="/qa" element={<QA userRole={userRole} />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
