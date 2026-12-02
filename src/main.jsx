import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import CV from './pages/CV.jsx'
import Designs from './pages/Designs.jsx'
import Photography from './pages/Photography.jsx'
import Photography1 from './pages/Photography1.jsx'
import Freehand from './pages/Freehand.jsx'
import Design1 from './pages/Design1.jsx'
import Design2 from './pages/Design2.jsx'
import Design3 from './pages/Design3.jsx'
import Design4 from './pages/Design4.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/cv" element={<CV />} />
        <Route path="/designs" element={<Designs />} />
        <Route path="/design1" element={<Design1 />} />
        <Route path="/design2" element={<Design2 />} />
        <Route path="/design3" element={<Design3 />} />
        <Route path="/design4" element={<Design4 />} />
        <Route path="/photography" element={<Photography />} />
        <Route path="/photography1" element={<Photography1 />} />
        <Route path="/freehand" element={<Freehand />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
