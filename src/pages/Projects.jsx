import React from 'react';
import { Link } from 'react-router-dom';
import Breadcrumb from '../components/Breadcrumb';
import { services } from '../data/services';
import '../styles/services.css';
const base = import.meta.env.BASE_URL;
const projects = [
  { name:'Sistemas electorales e institucionales', area:'IEPC Jalisco · SEP Chihuahua', text:'Sistemas de información, diseño institucional y gestión de datos para procesos electorales y educativos.', img:'institucional.svg', slug:'desarrollo-de-sistemas' },
  { name:'Monitoreo GPS y análisis Sisco', area:'Grupo Tomza · Cd. Juárez', text:'Monitoreo de flotas, análisis de datos empresariales y tableros de operación en tiempo real.', img:'datos.svg', slug:'analisis-de-datos' },
  { name:'Medios y plataformas digitales', area:'Tuxtepec en Línea · Veracruz · Oaxaca', text:'Creación de contenidos, diseño editorial y dirección de plataformas digitales regionales.', img:'contenidos.svg', slug:'contenidos-y-medios' },
  { name:'Identidad digital y entidad', area:'Perfiles verificados · Schema.org', text:'Perfiles exactos enlazados, datos estructurados y señales de reconocimiento para personas y marcas.', img:'seo.svg', slug:'identidad-digital-y-seo' },
];
export default function Projects() {
  return (<div className="services-page">
    <Breadcrumb items={[{name:'Inicio',path:'/'},{name:'Proyectos',path:'/proyectos'}]} />
    <section className="services-hero"><h1>Proyectos</h1><p>Trabajo aplicado en gobierno, empresa, medios y emprendimiento digital.</p></section>
    <section className="services-grid" aria-label="Proyectos destacados">
      {projects.map((pr)=>(<article className="service-card" key={pr.name}>
        <img src={`${base}images/servicios/${pr.img}`} alt={`Ilustración de ${pr.name}`} width="640" height="360" loading="lazy" decoding="async" />
        <h2>{pr.name}</h2><p><strong>{pr.area}</strong></p><p>{pr.text}</p>
        <Link className="service-more" to={`/servicios/${pr.slug}`} aria-label={`Servicio relacionado con ${pr.name}`}>Servicio relacionado →</Link>
      </article>))}
    </section>
  </div>);
}
