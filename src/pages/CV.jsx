import { Link } from 'react-router-dom';
import { useState } from 'react';
import '../App.css';
import './CV.css';
import Footer from '../components/Footer';

function CV() {
  const [language, setLanguage] = useState('portuguese');

  const toggleLanguage = () => {
    setLanguage(language === 'portuguese' ? 'english' : 'portuguese');
  };

  return (
    <div className="app app-silverclouds cv-scrollable page-transition">
      <header className="content">
        <h1 className="title">CV</h1>
        <nav className="nav-links" aria-label="Portfolio">
          <Link to="/">HOME</Link>
          <Link to="/designs">DESIGNS</Link>
          <Link to="/photography">PHOTOGRAPHY</Link>
          <Link to="/freehand">FREEHAND</Link>
        </nav>
        <button type="button" className="language-subnav" onClick={toggleLanguage}>
          {language === 'portuguese' ? 'ENGLISH' : 'PORTUGUÊS'}
        </button>
      </header>
      <main className="cv-image-section">
        <img 
          src={language === 'portuguese' ? '/cv.jpg' : '/CVEnglish.jpg'} 
          alt="Curriculum Vitae" 
          className="cv-img" 
        />
      </main>
      <Footer />
    </div>
  );
}

export default CV;
