import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import backgroundImage from '../assets/images/background.png';
import '../App.css';
{/* HeroSection.tsx */}


const messages = [
  {
    title: 'Protect Wildlife',
    subtitle: 'Join campaigns that safeguard endangered species and habitats.',
    cta: 'Support a Cause',
    route: '/campaigns',
  },
  {
    title: 'Explore Nature',
    subtitle: 'Discover species, migration patterns, and habitat health in real time.',
    cta: 'Start Exploring',
    route: '/explore',
  },
  {
    title: 'Educate & Inspire',
    subtitle: 'Learn, share, and empower communities through conservation stories.',
    cta: 'Get Involved',
    route: '/educate',
  },
];

const HeroSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % messages.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleCTA = () => {
    navigate(messages[activeIndex].route);
  };

  return (
    <>
      <section
        className="hero"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="hero-content">
          <h1 className="hero-title">{messages[activeIndex].title}</h1>
          <p className="hero-subtitle">{messages[activeIndex].subtitle}</p>
          <button className="hero-cta" onClick={handleCTA}>
            {messages[activeIndex].cta}
          </button>
        </div>
      </section>

      <div className="hero-nav">
        {messages.map((_, index) => (
          <button
            key={index}
            className={`nav-dot ${index === activeIndex ? 'active' : ''}`}
            onClick={() => setActiveIndex(index)}
            aria-label={`Slide ${index + 1}`}
          />
        ))}
      </div>
    </>
  );
};

export default HeroSection;
