import { Link } from 'react-router-dom';
import '../App.css';
import './Photography.css';
import Footer from '../components/Footer';

function Photography() {
  return (
    <div className="app app-silverclouds page-transition">
      <header className="content">
        <h1 className="title">Photography</h1>
        <p className="photography-quote">
          The best thing about a picure is that it never changes, even when people in it do. <span className="quote-author">- Andy Warhol</span>
        </p>
        <nav className="nav-links" aria-label="Portfolio">
          <Link to="/">HOME</Link>
          <Link to="/cv">CV</Link>
          <Link to="/designs">DESIGNS</Link>
          <Link to="/freehand">FREEHAND</Link>
        </nav>
      </header>
      <main className="photography-container">
        <div className="photography-squares">
          <div className="photo-square"></div>
          <Link to="/photography1" className="photo-square">
            <img src="/joias2.png" alt="Joias" className="photo-square-img" />
          </Link>
          <div className="photo-square"></div>
          <div className="photo-square"></div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default Photography;
