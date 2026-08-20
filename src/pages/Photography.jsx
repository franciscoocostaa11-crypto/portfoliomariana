import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import '../App.css';
import './Photography.css';
import Footer from '../components/Footer';

function Photography() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = (e) => {
      const container = e.target;
      const photoContainer = container.querySelector('.photography-container');
      if (photoContainer) {
        const photoRect = photoContainer.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        // Trigger when photos are 300px into viewport
        const isVisible = photoRect.top < viewportHeight - 300;
        setIsScrolled(isVisible);
      }
    };

    const container = document.querySelector('.photography-scrollable');
    container?.addEventListener('scroll', handleScroll);

    return () => container?.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app app-silverclouds photography-scrollable page-transition">
      <div className={`content ${isScrolled ? 'scrolled' : ''}`}>
        <h1 className="title">Photography</h1>
        <p className="photography-quote">
          The best thing about a picure is that it never changes, even when people in it do. <span className="quote-author">- Andy Warhol</span>
        </p>
        <nav className="nav-links">
          <Link to="/">HOME</Link>
          <Link to="/cv">CV</Link>
          <Link to="/designs">DESIGNS</Link>
          <Link to="/freehand">FREEHAND</Link>
        </nav>
      </div>
      <div className="photography-container">
        <div className="photography-squares">
          <div className="photo-square"></div>
          <Link to="/photography1" className="photo-square">
            <img src="/joias2.png" alt="Joias" className="photo-square-img" />
          </Link>
          <div className="photo-square"></div>
          <div className="photo-square"></div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Photography;
