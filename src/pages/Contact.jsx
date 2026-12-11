import React from 'react';
import Breadcrumb from '../components/Breadcrumb';
import { services } from '../data/services';
import '../styles/services.css';
export default function Contact() {
  return (<div className="services-page">
    <Breadcrumb items={[{name:'Inicio',path:'/'},{name:'Contacto',path:'/contacto'}]} />
    <section className="services-hero"><h1>Contacto</h1>
      <p>Cuéntame qué necesitas construir, medir o diseñar. Respondo por correo con ruta, tiempos y alcance.</p>
      <p className="service-cta"><a className="btn btn-primary" href="mailto:killerpollo22@msn.com">killerpollo22@msn.com</a></p>
    </section>
    <section className="service-detail"><h2>Áreas de atención</h2>
      <ul className="service-deliverables">{services.map((s)=><li key={s.slug}><strong>{s.category}:</strong> {s.name}</li>)}</ul>
    </section>
  </div>);
}
