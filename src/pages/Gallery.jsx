import React from 'react';
import { Link } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb';
import { services } from '../data/services';
import '../styles/gallery.css';
import '../styles/services.css';
const base = import.meta.env.BASE_URL;
function Gallery() {
  return (
    <div className="gallery-page">
      <Breadcrumb items={[{name:'Inicio',path:'/'},{name:'Galería',path:'/gallery'}]} />
      <section className="gallery-header"><div className="gallery-content">
        <h1>Galería</h1>
        <p className="gallery-intro">Líneas de trabajo de Luis Jacobo Santos Roy: desarrollo, datos, diseño e identidad digital.</p>
      </div></section>
      <section className="services-grid" aria-label="Trabajos por servicio">
        {services.map((s)=>(<article className="service-card" key={s.slug}>
          <img src={`${base}images/servicios/${s.image}`} alt={s.alt} width="640" height="360" loading="lazy" decoding="async" />
          <h2><Link to={`/servicios/${s.slug}`}>{s.name}</Link></h2><p>{s.short}</p>
        </article>))}
      </section>
    </div>
  );
}
export default Gallery;
