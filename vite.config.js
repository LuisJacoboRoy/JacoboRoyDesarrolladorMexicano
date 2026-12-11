import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { services } from './src/data/services.js';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const SITE = 'https://luisjacoboroy.github.io/JacoboRoyDesarrolladorMexicano';
const person = { '@id': `${SITE}/#person` };
const img = (file, name) => ({ '@type': 'ImageObject', '@id': `${SITE}/images/servicios/${file}#image`, url: `${SITE}/images/servicios/${file}`, contentUrl: `${SITE}/images/servicios/${file}`, name, caption: name, width: 640, height: 360, encodingFormat: 'image/svg+xml', creator: person, creditText: 'Luis Jacobo Santos Roy' });
const profileImg = { '@type': 'ImageObject', '@id': `${SITE}/#profile-image`, url: `${SITE}/images/profile.jpg`, contentUrl: `${SITE}/images/profile.jpg`, name: 'Luis Jacobo Santos Roy', caption: 'Luis Jacobo Santos Roy, desarrollador y diseñador mexicano', creator: person };
const crumbs = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${SITE}${it.path}` })),
});
const routes = [
  { path: '/servicios/', image: 'desarrollo.svg', title: 'Servicios — Luis Jacobo Santos Roy', desc: 'Servicios de desarrollo de sistemas, análisis de datos, diseño institucional, diseño editorial, identidad digital SEO y automatización con IA.',
    schema: [{ '@type': 'CollectionPage', '@id': `${SITE}/servicios/#webpage`, url: `${SITE}/servicios/`, name: 'Servicios', isPartOf: { '@id': `${SITE}/#website` }, about: person, primaryImageOfPage: img('desarrollo.svg','Servicios de Luis Jacobo Santos Roy'), hasPart: services.map((s) => ({ '@id': `${SITE}/servicios/${s.slug}/#service` })) },
      { '@type': 'ItemList', name: 'Servicios', numberOfItems: services.length, itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name, url: `${SITE}/servicios/${s.slug}/`, image: `${SITE}/images/servicios/${s.image}` })) },
      { '@type': 'OfferCatalog', name: 'Servicios de Luis Jacobo Santos Roy', itemListElement: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', '@id': `${SITE}/servicios/${s.slug}/#service`, name: s.name, description: s.description, url: `${SITE}/servicios/${s.slug}/`, image: img(s.image, s.alt) } })) },
      crumbs([{ name: 'Inicio', path: '/' }, { name: 'Servicios', path: '/servicios/' }])] },
  ...services.map((s) => ({
    path: `/servicios/${s.slug}/`, image: s.image, title: `${s.name} — Luis Jacobo Santos Roy`, desc: s.description,
    schema: [{ '@type': 'WebPage', '@id': `${SITE}/servicios/${s.slug}/#webpage`, url: `${SITE}/servicios/${s.slug}/`, name: s.name, isPartOf: { '@id': `${SITE}/#website` }, about: person, primaryImageOfPage: img(s.image, s.alt), mainEntity: { '@id': `${SITE}/servicios/${s.slug}/#service` } },
      img(s.image, s.alt),
      { '@type': 'Service', '@id': `${SITE}/servicios/${s.slug}/#service`, name: s.name, description: s.description, serviceType: s.name, provider: person, areaServed: { '@type': 'Country', name: 'México' }, url: `${SITE}/servicios/${s.slug}/`, image: img(s.image, s.alt), category: s.category, keywords: s.keywords.join(', '), hasOfferCatalog: { '@type': 'OfferCatalog', name: `Entregables de ${s.name}`, itemListElement: s.deliverables.map((d) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: d } })) } },
      crumbs([{ name: 'Inicio', path: '/' }, { name: 'Servicios', path: '/servicios/' }, { name: s.name, path: `/servicios/${s.slug}/` }])],
  })),
  { path: '/about/', image: 'profile.jpg', title: 'Perfil — Luis Jacobo Santos Roy', desc: 'Perfil profesional de Luis Jacobo Santos Roy: desarrollador y diseñador mexicano, especialista en IT y análisis de datos.',
    schema: [{ '@type': 'ProfilePage', '@id': `${SITE}/about/#webpage`, url: `${SITE}/about/`, name: 'Perfil', mainEntity: person, primaryImageOfPage: profileImg, about: person }, profileImg, crumbs([{ name: 'Inicio', path: '/' }, { name: 'Perfil', path: '/about/' }])] },
  { path: '/proyectos/', image: 'datos.svg', title: 'Proyectos — Luis Jacobo Santos Roy', desc: 'Proyectos de sistemas electorales, monitoreo GPS, medios digitales e identidad de entidad.',
    schema: [{ '@type': 'CollectionPage', '@id': `${SITE}/proyectos/#webpage`, url: `${SITE}/proyectos/`, name: 'Proyectos', about: person, primaryImageOfPage: img('datos.svg','Proyectos de Luis Jacobo Santos Roy') }, { '@type': 'ItemList', name: 'Proyectos destacados', itemListElement: [['Sistemas electorales e institucionales','institucional.svg'],['Monitoreo GPS y análisis Sisco','datos.svg'],['Medios y plataformas digitales','contenidos.svg'],['Identidad digital y entidad','seo.svg']].map(([n,im],i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'CreativeWork', name: n, creator: person, image: img(im, n) } })) }, crumbs([{ name: 'Inicio', path: '/' }, { name: 'Proyectos', path: '/proyectos/' }])] },
  { path: '/contacto/', image: 'consultoria.svg', title: 'Contacto — Luis Jacobo Santos Roy', desc: 'Contacto para servicios de desarrollo, datos, diseño, identidad digital y automatización.',
    schema: [{ '@type': 'ContactPage', '@id': `${SITE}/contacto/#webpage`, url: `${SITE}/contacto/`, name: 'Contacto', about: person, primaryImageOfPage: img('consultoria.svg','Contacto con Luis Jacobo Santos Roy'), mainEntity: { '@type': 'ContactPoint', email: 'killerpollo22@msn.com', contactType: 'customer support', availableLanguage: ['es'] } }, crumbs([{ name: 'Inicio', path: '/' }, { name: 'Contacto', path: '/contacto/' }])] },
  { path: '/gallery/', image: 'editorial.svg',  title: 'Galería — Luis Jacobo Santos Roy', desc: 'Galería de líneas de trabajo: desarrollo, datos, diseño e identidad digital.',
    schema: [{ '@type': 'CollectionPage', '@id': `${SITE}/gallery/#webpage`, url: `${SITE}/gallery/`, name: 'Galería', about: person, primaryImageOfPage: img('editorial.svg','Galería de Luis Jacobo Santos Roy') }, { '@type': 'ImageGallery', name: 'Líneas de trabajo', creator: person, associatedMedia: services.map((s) => img(s.image, s.alt)) }, crumbs([{ name: 'Inicio', path: '/' }, { name: 'Galería', path: '/gallery/' }])] },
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
          .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${r.desc}$2`)
          .replace(/(<meta property="og:image" content=")[^"]*(")/, `$1${SITE}/images/${r.image === 'profile.jpg' ? 'profile.jpg' : `servicios/${r.image}`}$2`)
          .replace(/(<meta name="twitter:image" content=")[^"]*(")/, `$1${SITE}/images/${r.image === 'profile.jpg' ? 'profile.jpg' : `servicios/${r.image}`}$2`);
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
