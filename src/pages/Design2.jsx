import { Link } from 'react-router-dom';
import '../App.css';
import './Designs.css';

function Design2() {
  const images = ['design2.png', 'topperkika.png', 'kikaconvite1.png'];

  return (
    <div className="app app-silverclouds design-detail page-transition">
      <header className="content">
        <nav className="nav-links detail-nav" aria-label="Gallery">
          <Link to="/">HOME</Link>
          <Link to="/designs">BACK TO DESIGNS</Link>
        </nav>
      </header>
      <main className="gallery-container">
        <div className="detail-gallery">
          {images.map((image, index) => (
            <img key={image} src={`/${image}`} alt={`Design 2.${index + 1}`} />
          ))}
        </div>
      </main>
    </div>
  );
}

export default Design2;
