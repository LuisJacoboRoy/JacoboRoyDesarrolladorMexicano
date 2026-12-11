import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { services } from './src/data/services.js';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const SITE = 'https://luisjacoboroy.github.io/JacoboRoyDesarrolladorMexicano';
const person = { '@id': `${SITE}/#person` };
const crumbs = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${SITE}${it.path}` })),
});
const routes = [
  { path: '/servicios/', title: 'Servicios — Luis Jacobo Santos Roy', desc: 'Servicios de desarrollo de sistemas, análisis de datos, diseño institucional, diseño editorial, identidad digital SEO y automatización con IA.',
    schema: [{ '@type': 'CollectionPage', '@id': `${SITE}/servicios/#webpage`, url: `${SITE}/servicios/`, name: 'Servicios', isPartOf: { '@id': `${SITE}/#website` }, about: person },
      { '@type': 'OfferCatalog', name: 'Servicios de Luis Jacobo Santos Roy', itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, url: `${SITE}/servicios/${s.slug}/` } })) },
      crumbs([{ name: 'Inicio', path: '/' }, { name: 'Servicios', path: '/servicios/' }])] },
  ...services.map((s) => ({
    path: `/servicios/${s.slug}/`, title: `${s.name} — Luis Jacobo Santos Roy`, desc: s.description,
    schema: [{ '@type': 'WebPage', '@id': `${SITE}/servicios/${s.slug}/#webpage`, url: `${SITE}/servicios/${s.slug}/`, name: s.name, isPartOf: { '@id': `${SITE}/#website` }, about: person },
      { '@type': 'Service', '@id': `${SITE}/servicios/${s.slug}/#service`, name: s.name, description: s.description, serviceType: s.name, provider: person, areaServed: { '@type': 'Country', name: 'México' }, url: `${SITE}/servicios/${s.slug}/`, image: `${SITE}/images/servicios/${s.image}` },
      crumbs([{ name: 'Inicio', path: '/' }, { name: 'Servicios', path: '/servicios/' }, { name: s.name, path: `/servicios/${s.slug}/` }])],
  })),
  { path: '/about/', title: 'Perfil — Luis Jacobo Santos Roy', desc: 'Perfil profesional de Luis Jacobo Santos Roy: desarrollador y diseñador mexicano, especialista en IT y análisis de datos.',
    schema: [{ '@type': 'ProfilePage', '@id': `${SITE}/about/#webpage`, url: `${SITE}/about/`, name: 'Perfil', mainEntity: person }, crumbs([{ name: 'Inicio', path: '/' }, { name: 'Perfil', path: '/about/' }])] },
  { path: '/proyectos/', title: 'Proyectos — Luis Jacobo Santos Roy', desc: 'Proyectos de sistemas electorales, monitoreo GPS, medios digitales e identidad de entidad.',
    schema: [{ '@type': 'CollectionPage', '@id': `${SITE}/proyectos/#webpage`, url: `${SITE}/proyectos/`, name: 'Proyectos', about: person }, crumbs([{ name: 'Inicio', path: '/' }, { name: 'Proyectos', path: '/proyectos/' }])] },
  { path: '/contacto/', title: 'Contacto — Luis Jacobo Santos Roy', desc: 'Contacto para servicios de desarrollo, datos, diseño, identidad digital y automatización.',
    schema: [{ '@type': 'ContactPage', '@id': `${SITE}/contacto/#webpage`, url: `${SITE}/contacto/`, name: 'Contacto', about: person }, crumbs([{ name: 'Inicio', path: '/' }, { name: 'Contacto', path: '/contacto/' }])] },
  { path: '/gallery/',  title: 'Galería — Luis Jacobo Santos Roy', desc: 'Galería de líneas de trabajo: desarrollo, datos, diseño e identidad digital.',
    schema: [{ '@type': 'CollectionPage', '@id': `${SITE}/gallery/#webpage`, url: `${SITE}/gallery/`, name: 'Galería', about: person }, crumbs([{ name: 'Inicio', path: '/' }, { name: 'Galería', path: '/gallery/' }])] },
];

function prerenderRoutes() {
  return {
    name: 'prerender-routes',
    writeBundle(options) {
      const outDir = options.dir;
      const html = readFileSync(join(outDir, 'index.html'), 'utf8');
      writeFileSync(join(outDir, '404.html'), html);
      for (const r of routes) {
        let out = html
          .replace(/<title>.*?<\/title>/, `<title>${r.title}</title>`)
          .replace(/(<meta name="description" content=")[^"]*(")/, `$1${r.desc}$2`)
          .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${SITE}${r.path}$2`)
          .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${SITE}${r.path}$2`)
          .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${r.title}$2`)
          .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${r.desc}$2`);
        const extra = `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': r.schema })}</script>`;
        out = out.replace('</head>', `${extra}</head>`);
        const dir = join(outDir, r.path);
        mkdirSync(dir, { recursive: true });
        writeFileSync(join(dir, 'index.html'), out);
      }
    },
  };
}

export default defineConfig({
  plugins: [react(), prerenderRoutes()],
  server: { port: 3000, open: true },
  build: { emptyOutDir: true, outDir: 'dist', sourcemap: false, cssCodeSplit: true, modulePreload: { polyfill: false } },
  base: '/JacoboRoyDesarrolladorMexicano/',
});
