import { Link } from 'react-router-dom';
import './App.css'

function App() {
  return (
    <div className="pages">
      <section className="section">
        <div className="app page-transition">
          <div className="content">
            <h1 className="title">Mariana Oliveira</h1>
            <p className="subtitle">
              Everything has its beauty, but not everyone sees it.
              <br />
              -Andy Warhol
            </p>
            <nav className="nav-links">
              <Link to="/cv">CV</Link>
              <Link to="/designs">DESIGNS</Link>
              <Link to="/photography">PHOTOGRAPHY</Link>
              <Link to="/freehand">FREEHAND</Link>
            </nav>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="app-silverclouds page-transition">
          <div className="content">
            <h2 className="title">More Work</h2>
            <p className="subtitle">Here you can showcase additional projects, a gallery, or contact info. Scroll up to return to the landing.</p>
            <nav className="nav-links">
              <Link to="/designs">See Designs</Link>
              <Link to="/photography">See Photography</Link>
            </nav>
          </div>
        </div>
      </section>
    </div>
  )
}

export default App
