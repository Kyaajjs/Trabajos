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