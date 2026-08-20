import { Link } from 'react-router-dom';
import '../App.css';
import './Photography.css';

function Photography1() {
  const images = ['joias2.png', 'Jheart.JPG', 'Jflor.jpg', 'Jflorbri.JPG', 'Jargolas.JPG', 'Jterco.JPG'];

  return (
    <div className="app app-silverclouds photography-scrollable page-transition">
      <div className="content">
        <nav className="nav-links">
          <Link to="/">HOME</Link>
          <Link to="/photography">BACK TO PHOTOGRAPHY</Link>
        </nav>
      </div>
      <div className="photography-container">
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem', maxWidth: '40%', margin: '0 auto' }}>
          {images.map((image, index) => (
            <div key={index} style={{ width: '100%', borderRadius: '8px', overflow: 'hidden' }}>
              <img src={`/${image}`} alt={`Joias ${index + 1}`} style={{ width: '100%', height: 'auto', display: 'block' }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Photography1;
