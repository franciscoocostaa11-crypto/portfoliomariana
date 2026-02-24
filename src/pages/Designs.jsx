import { Link } from 'react-router-dom';
import '../App.css';
import './Designs.css';

function Designs() {
  const images = [
    { src: 'design1.png', link: '/design1' },
    { src: 'design2.png', link: '/design2' },
    { src: 'design3.jpg', link: '/design3' },
    { src: 'design4.png', link: '/design4' },
  ];

  return (
    <div className="app app-silverclouds designs-scrollable page-transition">
      <div className="content">
        <h1 className="title">Designs</h1>
        <nav className="nav-links">
          <Link to="/">HOME</Link>
          <Link to="/cv">CV</Link>
          <Link to="/photography">PHOTOGRAPHY</Link>
          <Link to="/freehand">FREEHAND</Link>
        </nav>
      </div>
      <div className="gallery-container">
        <div className="gallery-grid">
          {images.map((image, index) => (
            <Link key={index} to={image.link} className="gallery-item">
              <img src={`/${image.src}`} alt={`Design ${index + 1}`} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Designs;
