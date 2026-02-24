import { Link } from 'react-router-dom';
import '../App.css';
import './Designs.css';

function Design1() {
  const images = ['design1.png', 'design1.1.png', 'design1.2.png'];

  return (
    <div className="app app-silverclouds designs-scrollable page-transition">
      <div className="content">
        <nav className="nav-links">
          <Link to="/">HOME</Link>
          <Link to="/designs">BACK TO DESIGNS</Link>
        </nav>
      </div>
      <div className="gallery-container">
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem', maxWidth: '40%', margin: '0 auto' }}>
          {images.map((image, index) => (
            <div key={index} style={{ width: '100%', borderRadius: '8px', overflow: 'hidden' }}>
              <img src={`/${image}`} alt={`Design 1.${index + 1}`} style={{ width: '100%', height: 'auto', display: 'block' }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Design1;
