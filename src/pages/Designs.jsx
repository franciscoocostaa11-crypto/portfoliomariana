import { Link } from 'react-router-dom';
import { useState } from 'react';
import '../App.css';
import './Designs.css';
import Footer from '../components/Footer';

function Designs() {
  const [lang, setLang] = useState('EN');

  const descriptions = {
    EN: "Here you'll find a curated selection of branding and visual design projects. Click on each piece to view the complete work. Laptops lead to live websites I designed to bring those identities to life.",
    PT: "Aqui encontrarás uma seleção de projetos de branding e design visual. Clica em cada peça para explorar o projeto completo. Os portáteis redirecionam para websites que desenvolvi para dar vida a essas identidades.",
  };

  const logos = [
    { src: 'FomeLogo.png' },
  ];

  const websites = [
    { src: 'ifoundsite.png', href: 'https://www.ifound.tech/pt' },
  ];

  const projects = [
    { src: 'design1.png', link: '/design1' },
    { src: 'design2.png', link: '/design2' },
    { src: 'design3.jpg', link: '/design3' },
    { src: 'design4.png', link: '/design4' },
  ];

  return (
    <div className="app app-silverclouds designs-scrollable page-transition">
      <header className="content">
        <h1 className="title">Designs</h1>
        <nav className="nav-links" aria-label="Portfolio">
          <Link to="/">HOME</Link>
          <Link to="/cv">CV</Link>
          <Link to="/photography">PHOTOGRAPHY</Link>
          <Link to="/freehand">FREEHAND</Link>
        </nav>
      </header>

      <main className="gallery-container">

        <section className="designs-section designs-hero-logos">
          <p className="designs-intro">{descriptions[lang]}</p>
          <div className="designs-description-lang">
            <button type="button" className={`lang-btn${lang === 'EN' ? ' active' : ''}`} aria-pressed={lang === 'EN'} onClick={() => setLang('EN')}>EN</button>
            <span className="lang-divider">|</span>
            <button type="button" className={`lang-btn${lang === 'PT' ? ' active' : ''}`} aria-pressed={lang === 'PT'} onClick={() => setLang('PT')}>PT</button>
          </div>
          <h2 className="section-title">Logos</h2>
          <div className="logos-grid">
            {logos.map((item, i) => (
              <div key={i} className="logo-item">
                <img src={`/${item.src}`} alt={`Logo ${i + 1}`} className="logo-img" />
              </div>
            ))}
          </div>
        </section>

        <section className="designs-section">
          <h2 className="section-title">Websites</h2>
          <div className="portfolio-grid websites-grid">
            {websites.map((item, i) => (
              <a key={i} href={item.href} target="_blank" rel="noopener noreferrer" className="portfolio-item">
                <img src={`/${item.src}`} alt={`Website ${i + 1}`} className="portfolio-img" />
              </a>
            ))}
          </div>
        </section>

        <section className="designs-section designs-hero-projects">
          <h2 className="section-title">Projects</h2>
          <div className="portfolio-grid projects-grid">
            {projects.map((item, i) => (
              <Link key={i} to={item.link} className="portfolio-item">
                <img src={`/${item.src}`} alt={`Project ${i + 1}`} className="portfolio-img" />
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default Designs;
