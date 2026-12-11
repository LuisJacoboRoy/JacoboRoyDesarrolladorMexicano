import React from 'react';
import { Link } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb';
import { services } from '../data/services';
import '../styles/services.css';
const base = import.meta.env.BASE_URL;
export default function Services() {
  return (<div className="services-page">
    <Breadcrumb items={[{name:'Inicio',path:'/'},{name:'Servicios',path:'/servicios'}]} />
    <section className="services-hero">
      <h1>Servicios</h1>
      <p>Desarrollo, datos, diseño e identidad digital con más de una década de trayectoria en sector público, político y empresarial.</p>
    </section>
    <section className="services-grid" aria-label="Lista de servicios">
      {services.map((s) => (
        <article className="service-card" key={s.slug}>
          <img src={`${base}images/servicios/${s.image}`} alt={s.alt} width="640" height="360" loading="lazy" decoding="async" />
          <h2><Link to={`/servicios/${s.slug}`}>{s.name}</Link></h2>
          <p>{s.short}</p>
          <Link className="service-more" to={`/servicios/${s.slug}`}>Ver servicio →</Link>
        </article>))}
    </section>
  </div>);
}
