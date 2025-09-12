import React from 'react';
import { Routes, Route } from 'react-router-dom';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import HeroSection from './components/HeroSection'; 
import WildlifeNavbar from './components/WildlifeNavbar';
import About from './components/About';
import Species from './components/SpeciesCard';
import CampaignsWidget from './components/CampaignWidget';
import Footer from './components/Footer';
import Explore from './components/Explore';
import Dashboard from './components/Dashboard';
import Educate from './components/Educate';

const App: React.FC = () => {
  return (
    <div>
      <WildlifeNavbar />

      <Routes>
      <Route path="/" element={<HeroSection />} />
      <Route path="/about" element={<About />} />
      <Route path="/species" element={<Species />} />
      <Route path="/campaigns" element={<CampaignsWidget />} />
      <Route path="/explore" element={<Explore />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/educate" element={<Educate />} />
      <Route path="/footer" element={<Footer />} />
    </Routes>
    </div>    
  );
};

export default App;
