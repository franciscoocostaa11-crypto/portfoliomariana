import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import '../App.css';
import './CV.css';
import Footer from '../components/Footer';

function CV() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [language, setLanguage] = useState('portuguese');

  const toggleLanguage = () => {
    setLanguage(language === 'portuguese' ? 'english' : 'portuguese');
  };

  useEffect(() => {
    const handleScroll = (e) => {
      const container = e.target;
      const imageSection = container.querySelector('.cv-image-section');
      if (imageSection) {
        const imageRect = imageSection.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        // Trigger when images are 300px into viewport
        const isVisible = imageRect.top < viewportHeight - 300;
        setIsScrolled(isVisible);
      }
    };

    const container = document.querySelector('.cv-scrollable');
    container?.addEventListener('scroll', handleScroll);

    return () => container?.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app app-silverclouds cv-scrollable page-transition">
      <div className={`content ${isScrolled ? 'scrolled' : ''}`}>
        <h1 className="title">CV</h1>
        <nav className="nav-links">
          <Link to="/">HOME</Link>
          <Link to="/designs">DESIGNS</Link>
          <Link to="/photography">PHOTOGRAPHY</Link>
          <Link to="/freehand">FREEHAND</Link>
        </nav>
        <div className="language-subnav" onClick={toggleLanguage}>
          <span>{language === 'portuguese' ? 'ENGLISH' : 'PORTUGUÊS'}</span>
        </div>
      </div>
      <div className="cv-image-section">
        <img 
          src={language === 'portuguese' ? '/cv.jpg' : '/CVEnglish.jpg'} 
          alt="Curriculum Vitae" 
          className="cv-img" 
        />
      </div>
      <Footer />
    </div>
  );
}

export default CV;
