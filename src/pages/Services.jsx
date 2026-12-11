import React from 'react';
import { Link } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb';
import { services } from '../data/services';
import '../styles/services.css';
const base = import.meta.env.BASE_URL;
const areas = [...new Set(services.map((s) => s.category))];
export default function Services() {
  return (<div className="services-page">
    <Breadcrumb items={[{name:'Inicio',path:'/'},{name:'Servicios',path:'/servicios'}]} />
    <section className="services-hero">
      <h1>Servicios</h1>
      <p>Áreas separadas y claras: tecnología, datos, diseño, crecimiento digital y formación. Cada servicio tiene su propia ficha, alcance y entregables.</p>
    </section>
    {areas.map((area) => (
      <section className="service-area" key={area} aria-label={`Servicios de ${area}`}>
        <h2 className="service-area-title">{area}</h2>
        <div className="services-grid services-grid-area">
          {services.filter((s) => s.category === area).map((s) => (
            <article className="service-card" key={s.slug}>
              <img src={`${base}images/servicios/${s.image}`} alt={s.alt} width="640" height="360" loading="lazy" decoding="async" />
              <h3><Link to={`/servicios/${s.slug}`}>{s.name}</Link></h3>
              <p>{s.short}</p>
              <Link className="service-more" to={`/servicios/${s.slug}`} aria-label={`Ver servicio ${s.name}`}>Ver servicio →</Link>
            </article>))}
        </div>
      </section>))}
  </div>);
}
