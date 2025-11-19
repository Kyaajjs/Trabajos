// src/components/ProjectCard.jsx

import React from 'react';

const ProjectCard = ({ project }) => {
  const { title, tags, description, repo, live } = project;

  return (
    <div className="card project-card">
      {/* Puedes agregar la imagen aquí cuando las tengas. Por ahora, un placeholder. */}
      <div className="project-image-placeholder">
        {/* <img src={img} alt={`Captura de ${title}`} /> */}
        <p>[Vista Previa de {title}]</p>
      </div>

      <h3>{title}</h3>
      <p className="description">{description}</p>
      
      {/* Muestra las etiquetas (tags) */}
      <div className="tech-stack">
        {tags.map((tag) => (
          <span key={tag} className="tech-tag">{tag}</span>
        ))}
      </div>

      {/* Botones de Enlace */}
      <div className="card-links">
        
        {/* Solo muestra el botón 'Ver Demo' si existe el enlace 'live' */}
        {live && (
          <a href={live} target="_blank" rel="noopener noreferrer" className="btn-live">
            🚀 Ver Demo
          </a>
        )}
        
        {/* El enlace al repositorio es obligatorio */}
        <a href={repo} target="_blank" rel="noopener noreferrer" className="btn-repo">
          💾 Código Fuente
        </a>
      </div>
    </div>
  );
};

export default ProjectCard;