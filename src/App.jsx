import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Sidebar from "./components/sidebar";
import Dashboard from "./components/Dashboard";
import QR from "./components/QR";
import History from "./components/History";
import Profile from "./components/Profile";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";


const AppLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth > 900);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 900) {
        setSidebarOpen(true);
      } else {
        setSidebarOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    // Set initial state on mount
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <Router>
      <div className="bg-light min-vh-100">
        <Header onSidebarToggle={() => setSidebarOpen((v) => !v)} sidebarOpen={sidebarOpen} />
        <div className="d-flex justify-content-center">
          <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
          <div>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/qr" element={<QR />} />
              <Route path="/history" element={<History />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
};

export default AppLayout;
