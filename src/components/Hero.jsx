// src/components/Hero.jsx

import React from 'react';

const CAT_AVATAR_URL = "https://lacasitadelosanimales.com/blog/wp-content/uploads/2021/11/cuidar-un-gatito-01.jpg"; 

const Hero = () => {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-content">
        
        <div className="profile-picture">
          <img 
            src={CAT_AVATAR_URL}
            alt="Avatar de gatito profesional" 
            style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }}
          />
        </div>
        
        <p className="greeting">¡Hola, soy!</p>
        <h1>Ulises Zarate Concha</h1>
        
        <h2 className="title-role">Desarrollador Frontend Especializado en React</h2>
        
        <p className="bio-summary">
          Construyo aplicaciones web modernas, rápidas y escalables. Durante el parcial, he trabajado en proyectos que demuestran mi dominio de la lógica JavaScript, el manejo de estados y el consumo de APIs.
        </p>

        <div className="hero-actions">
          <a href="#projects" className="btn-primary">Ver Proyectos</a> 
          <a href="#contact" className="btn-secondary">Contactar</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;