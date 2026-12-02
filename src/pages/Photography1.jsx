import { Link } from 'react-router-dom';
import '../App.css';
import './Photography.css';

function Photography1() {
  const images = ['joias2.png', 'Jheart.JPG', 'Jflor.jpg', 'Jflorbri.JPG', 'Jargolas.JPG', 'Jterco.JPG'];

  return (
    <div className="app app-silverclouds photography-detail page-transition">
      <header className="content">
        <nav className="nav-links detail-nav" aria-label="Gallery">
          <Link to="/">HOME</Link>
          <Link to="/photography">BACK TO PHOTOGRAPHY</Link>
        </nav>
      </header>
      <main className="photography-container">
        <div className="detail-gallery">
          {images.map((image, index) => (
            <img key={image} src={`/${image}`} alt={`Joias ${index + 1}`} />
          ))}
        </div>
      </main>
    </div>
  );
}

export default Photography1;
