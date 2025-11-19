// src/components/Projects.jsx

import React from 'react';
import { projectData } from '../data/projects'; 
// Asegúrate de que los estilos del proyecto estén importados en App.css o Projects.css

const Projects = () => {
  return (
    <section id="projects" className="projects-container">
      <h2>🔨 Proyectos Destacados</h2>
      <p className="section-subtitle">
        Una muestra de mis habilidades en React, JavaScript y desarrollo web.
      </p>

      <div className="projects-grid">
        {projectData.map((project) => (
          <div key={project.id} className="project-card">
            
            {/* 🌟 LÓGICA PARA MOSTRAR LA IMAGEN 🌟 */}
            {project.img ? (
                // Si la propiedad 'img' existe, renderiza la imagen
                <img 
                    src={project.img} 
                    alt={`Captura del proyecto ${project.title}`} 
                    className="project-image"
                />
            ) : (
                // Si no hay imagen, muestra el placeholder
                <div className="project-image-placeholder">
                    <span>{project.title} - Imagen Pendiente</span>
                </div>
            )}
            
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            
            <div className="tech-stack">
              {project.tags.map((tag, index) => (
                <span key={index} className="tech-tag">{tag}</span>
              ))}
            </div>

            <div className="card-links">
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-live">
                  Demo en Vivo
                </a>
              )}
              <a href={project.repo} target="_blank" rel="noopener noreferrer" className="btn-repo">
                Repositorio
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;