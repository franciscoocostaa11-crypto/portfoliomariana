import { Link } from 'react-router-dom';
import '../App.css';
import './Designs.css';

function Design3() {
  const images = ['design3.jpg', 'nut1.png', 'nut2.jpg', 'nut3.jpg'];
  const nutImageSizes = [480, 960, 1600, 2400]
    .map((width) => `/.netlify/images?url=%2Fnut2.jpg&w=${width} ${width}w`)
    .join(', ');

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
            <img
              key={image}
              src={`/${image}`}
              srcSet={image === 'nut2.jpg' ? nutImageSizes : undefined}
              sizes={image === 'nut2.jpg' ? '(min-width: 75rem) 40vw, min(46rem, calc(100vw - clamp(2rem, 6.8vw, 6rem)))' : undefined}
              alt={`Design 3.${index + 1}`}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

export default Design3;
