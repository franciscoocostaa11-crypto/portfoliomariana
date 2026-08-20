import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import '../App.css';
import './Freehand.css';
import Footer from '../components/Footer';

function Freehand() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = (e) => {
      const scrollTop = e.target.scrollTop;
      setIsScrolled(scrollTop > 50);
    };

    const container = document.querySelector('.freehand-scrollable');
    container?.addEventListener('scroll', handleScroll);

    return () => container?.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app app-silverclouds freehand-scrollable page-transition">
      <div className={`content ${isScrolled ? 'scrolled' : ''}`}>
        <h1 className="title">Freehand</h1>
        <nav className="nav-links">
          <Link to="/">HOME</Link>
          <Link to="/cv">CV</Link>
          <Link to="/designs">DESIGNS</Link>
          <Link to="/photography">PHOTOGRAPHY</Link>
        </nav>
      </div>
      <Footer />
    </div>
  );
}

export default Freehand;
