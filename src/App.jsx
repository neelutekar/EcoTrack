import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './pages/LandingPage';
import InputForm from './pages/InputForm';
import ResultsDashboard from './pages/ResultsDashboard';
import HistoryPage from './pages/HistoryPage';
import { EcoProvider } from './context/EcoContext';

function App() {
  return (
    <EcoProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Navbar />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/calculate" element={<InputForm />} />
            <Route path="/results" element={<ResultsDashboard />} />
            <Route path="/history" element={<HistoryPage />} />
          </Routes>
        </div>
      </Router>
    </EcoProvider>
  );
}

export default App;