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
      <div id='home'><HeroSection /></div>
      <div id='about'><About /></div>         
      <div id='explore'><Explore /></div>
      <div id=''><Dashboard /></div>
      <div id='campaign'><CampaignsWidget /></div>
      <div id='species'><Species /></div>
      <div id='educate'><Educate /></div>      
      <Footer />
      
    </div>    
  );
};

export default App;
