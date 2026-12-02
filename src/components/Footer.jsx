import './Footer.css';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-wave">
        <svg viewBox="0 0 1440 50" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,25 C360,55 1080,0 1440,25 L1440,50 L0,50 Z" fill="transparent" />
        </svg>
      </div>
      <div className="footer-content">
        <div className="footer-socials">
          <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="footer-social-btn" aria-label="Instagram">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              <circle cx="12" cy="12" r="4"/>
              <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none"/>
            </svg>
          </a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" className="footer-social-btn" aria-label="LinkedIn">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
              <rect x="2" y="9" width="4" height="12"/>
              <circle cx="4" cy="4" r="2"/>
            </svg>
          </a>
          <a href="https://www.behance.net/" target="_blank" rel="noopener noreferrer" className="footer-social-btn" aria-label="Behance">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
              <path d="M7.5 11.25c.69 0 1.25-.56 1.25-1.25S8.19 8.75 7.5 8.75H5v2.5h2.5zm.25 2.5H5v2.75h2.75c.76 0 1.375-.615 1.375-1.375S8.51 13.75 7.75 13.75zM2 6v12h6.25c1.93 0 3.5-1.57 3.5-3.5 0-1.05-.46-1.99-1.19-2.63A3.25 3.25 0 0 0 10 10c0-1.93-1.32-3.5-3.25-3.5H2zm13.5 1.75h4.25v1H15.5v-1zM22 14.5h-6.5c0 1.1.9 2 2 2 .69 0 1.3-.35 1.65-.88h2.7C21.3 17.12 19.8 18 18 18c-2.21 0-4-1.79-4-4s1.79-4 4-4c2.1 0 3.8 1.6 4 3.67V14.5zm-2.1-1.5c-.2-.9-1-1.55-1.9-1.55-.95 0-1.76.65-1.96 1.55H19.9z"/>
            </svg>
          </a>
        </div>
        <span className="footer-copy">© 2026 Mariana Oliveira</span>
      </div>
    </footer>
  );
}

export default Footer;
