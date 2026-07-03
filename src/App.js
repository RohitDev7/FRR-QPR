import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './constants/Navbar';
import Login from './credentional/Login';
import Register from './credentional/Register';
import Dashboard from './pages/Dashboard';
import QPRDataEntry from './pages/QPRDataEntry';
import IndicatorManagement from './pages/IndicatorManagement';
import ReportsAnalytics from './pages/Report';
import Footer from './constants/Footer';

function AppContent() {
  const location = useLocation();
  const isAuthPage = location.pathname === '/' || location.pathname === '/login' || location.pathname === '/register';
  
  return (
    <div className="App">
      <Navbar className={isAuthPage ? 'auth-navbar' : ''} />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/qpr-data-entry" element={<QPRDataEntry />} />
        <Route path="/indicators" element={<IndicatorManagement />} />
        <Route path="/reports" element={<ReportsAnalytics />} />
      </Routes>
      {!isAuthPage && <Footer />}
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;