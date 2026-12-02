import { Link } from 'react-router-dom';
import './App.css';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app app-home page-transition">
      <main className="content">
        <h1 className="title">Mariana Oliveira</h1>
        <p className="subtitle">
          Everything has its beauty, but not everyone sees it.
          <br />
          -Andy Warhol
        </p>
        <nav className="nav-links" aria-label="Portfolio">
          <Link to="/cv">CV</Link>
          <Link to="/designs">DESIGNS</Link>
          <Link to="/photography">PHOTOGRAPHY</Link>
          <Link to="/freehand">FREEHAND</Link>
        </nav>
      </main>
      <Footer />
    </div>
  )
}

export default App
