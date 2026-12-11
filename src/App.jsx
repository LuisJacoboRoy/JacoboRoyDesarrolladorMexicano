import React, { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Index from './pages/Index';
import './styles/app.css';
const About = lazy(() => import('./pages/About'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Services = lazy(() => import('./pages/Services'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
function App() {
  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <Suspense fallback={<p className="route-loading">Cargando…</p>}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/servicios" element={<Services />} />
            <Route path="/servicios/:slug" element={<ServiceDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/gallery" element={<Gallery />} />
          </Routes>
        </Suspense>
      </main>
      <footer className="footer">
        <p>Luis Jacobo Santos Roy © 2026 · Desarrollador y diseñador mexicano</p>
      </footer>
    </div>
  );
}
export default App;
