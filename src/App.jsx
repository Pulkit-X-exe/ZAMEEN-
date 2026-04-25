import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import axios from 'axios';
import Navbar from './components/layout/Navbar';
import Home from './pages/Home';
import PropertyDetail from './pages/PropertyDetail';
import Dashboard from './pages/Dashboard';
import Footer from './components/layout/footer';


function App() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);


  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const response = await axios.get('/api/properties.json');
        setProperties(response.data);
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', marginTop: '100px', fontFamily: 'Arial' }}>
        <h1>Loading Properties...</h1>
      </div>
    );
  }

  return (
    <Router>
      <div className={darkMode ? "dark-mode app-wrapper" : "app-wrapper"}>
        <Navbar toggleDarkMode={toggleDarkMode} darkMode={darkMode} />
        <div className="container">
          <Routes>
            <Route path="/" element={<Home properties={properties} />} />
            <Route path="/property/:id" element={<PropertyDetail properties={properties} />} />
            <Route path="/dashboard" element={<Dashboard properties={properties} />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
