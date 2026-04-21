import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import Experience from "./components/Experience/Experience";
import Projects from "./components/Projects/Projects";
import Contact from "./components/Contact/Contact";
import SolarSystem from "./components/SolarSystem/SolarSystem";
import "./App.css";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="div-for-spin">
        <div className="loading">
          <div className="spinner"></div>
          <div className="spinnerin"></div>
        </div>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/" element={
        <div className="app">
          <Navbar />
          <Hero />
          <Experience />
          <Projects />
          <Contact />
        </div>
      } />
      <Route path="/solar-system/:planetName" element={<SolarSystem />} />
    </Routes>
  );
}

export default App;