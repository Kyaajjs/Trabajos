// src/components/Hero.jsx

import React from 'react';

const Hero = () => {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-content">
        
        {/* Espacio para la foto de perfil */}
        <div className="profile-picture">
          {/* Aquí puedes poner tu etiqueta <img> cuando tengas la imagen */}
        </div>
        
        {/* Tu información principal */}
        <p className="greeting">¡Hola, soy!</p>
        <h1>Ulises Zarate Concha</h1>
        
        {/* Tu Título Profesional / Rol deseado */}
        <h2 className="title-role">Desarrollador Frontend Especializado en React</h2>
        
        {/* Una descripción breve y poderosa */}
        <p className="bio-summary">
          Construyo aplicaciones web modernas, rápidas y escalables. Durante el parcial, he trabajado en proyectos que demuestran mi dominio de la lógica JavaScript, el manejo de estados y el consumo de APIs.
        </p>

        {/* Botones de acción clave */}
        <div className="hero-actions">
          <a href="#projects" className="btn-primary">Ver Proyectos</a>
          <a href="#contact" className="btn-secondary">Contactar</a>
        </div>
      </div>
    </section>
  );
};

export default Hero;