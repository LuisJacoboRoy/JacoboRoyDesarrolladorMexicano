import React from 'react';
import '../styles/project-card.css';

function ProjectCard({ title, description, image, tags, link, sourceLink }) {
  return (
    <div className="project-card">
      {image && <img src={image} alt={`Ilustración de ${title}`} className="project-image" width="640" height="360" loading="lazy" decoding="async" />}
      <div className="project-content">
        <h3 className="project-title">{title}</h3>
        <p className="project-description">{description}</p>
        {tags && tags.length > 0 && (
          <div className="project-tags">
            {tags.map((tag, index) => (
              <span key={index} className="tag">{tag}</span>
            ))}
          </div>
        )}
        <div className="project-links">
          {link && (
            <a href={link} target="_blank" rel="noopener noreferrer" className="link-button" aria-label={`Previsualizar ${title}`}>
              Previsualizar
            </a>
          )}
          {sourceLink && (
            <a href={sourceLink} target="_blank" rel="noopener noreferrer" className="link-button secondary" aria-label={`Código fuente de ${title}`}>
              Código Fuente
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
