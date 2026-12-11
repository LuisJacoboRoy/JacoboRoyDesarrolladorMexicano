import React from 'react';
import { Link, useParams } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb';
import { serviceBySlug, services } from '../data/services';
import '../styles/services.css';
const base = import.meta.env.BASE_URL;
export default function ServiceDetail() {
  const { slug } = useParams();
  const s = serviceBySlug(slug);
  if (!s) return (<div className="services-page"><Breadcrumb items={[{name:'Inicio',path:'/'},{name:'Servicios',path:'/servicios'}]} /><section className="services-hero"><h1>Servicio no encontrado</h1><p><Link to="/servicios">Ver todos los servicios</Link></p></section></div>);
  const others = services.filter((x) => x.slug !== s.slug).slice(0,3);
  return (<div className="services-page">
    <Breadcrumb items={[{name:'Inicio',path:'/'},{name:'Servicios',path:'/servicios'},{name:s.name,path:`/servicios/${s.slug}`}]} />
    <article className="service-detail">
      <h1>{s.name}</h1>
      <img src={`${base}images/servicios/${s.image}`} alt={s.alt} width="960" height="540" fetchPriority="high" decoding="async" />
      <p className="service-lead">{s.description}</p>
      <h2>Qué incluye</h2>
      <ul className="service-deliverables">{s.deliverables.map((d)=><li key={d}>{d}</li>)}</ul>
      <p className="service-cta"><a className="btn btn-primary" href="mailto:killerpollo22@msn.com">Solicitar este servicio</a></p>
      <h2>Otros servicios</h2>
      <ul className="service-others">{others.map((o)=><li key={o.slug}><Link to={`/servicios/${o.slug}`}>{o.name}</Link></li>)}</ul>
    </article>
  </div>);
}
