import React, { Suspense, lazy } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Header from './components/Header';
import Index from './pages/Index';
import './styles/app.css';
const About = lazy(() => import('./pages/About'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Services = lazy(() => import('./pages/Services'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const Projects = lazy(() => import('./pages/Projects'));
const Contact = lazy(() => import('./pages/Contact'));
function App() {
  return (
    <div className="app-container">
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Header />
      <main className="main-content" id="contenido">
        <Suspense fallback={<p className="route-loading">Cargando…</p>}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/servicios" element={<Services />} />
            <Route path="/servicios/:slug" element={<ServiceDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/proyectos" element={<Projects />} />
            <Route path="/contacto" element={<Contact />} />
            <Route path="/gallery" element={<Gallery />} />
          </Routes>
        </Suspense>
      </main>
      <footer className="footer">
        <p>Luis Jacobo Santos Roy © 2026 · Desarrollador y diseñador mexicano</p>
        <nav className="footer-nav" aria-label="Pie de página">
          <Link to="/servicios">Servicios</Link><Link to="/proyectos">Proyectos</Link><Link to="/about">Perfil</Link><Link to="/contacto">Contacto</Link>
        </nav>
      </footer>
    </div>
  );
}
export default App;
