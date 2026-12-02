import { Link } from 'react-router-dom';
import '../App.css';
import Footer from '../components/Footer';

function Freehand() {
  return (
    <div className="app app-silverclouds page-transition">
      <main className="content">
        <h1 className="title">Freehand</h1>
        <nav className="nav-links" aria-label="Portfolio">
          <Link to="/">HOME</Link>
          <Link to="/cv">CV</Link>
          <Link to="/designs">DESIGNS</Link>
          <Link to="/photography">PHOTOGRAPHY</Link>
        </nav>
      </main>
      <Footer />
    </div>
  );
}

export default Freehand;
