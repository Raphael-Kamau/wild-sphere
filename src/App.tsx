import React from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import LandingBanner from './components/LandingBanner'; 
import WildlifeNavbar from './components/WildlifeNavbar';
import About from './components/About';
import Species from './components/SpeciesCard';
import CampaignsWidget from './components/CampaignWidget';
import Footer from './components/Footer';

const App: React.FC = () =>  {
  return (
    <div className="App">
      <WildlifeNavbar />
      <LandingBanner /> 
      <About />
      <Species />
      <CampaignsWidget />
      <Footer />
    </div>
  );
}

export default App;
