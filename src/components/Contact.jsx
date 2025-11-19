// src/components/Contact.jsx

import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <h2>📬 Hablemos</h2>
      <p className="section-subtitle">
        Estoy disponible para proyectos y nuevas oportunidades. No dudes en contactarme a través de mis redes o correo.
      </p>

      <div className="contact-links">
        {/* Reemplaza [TU CORREO] y [TU LINKEDIN] con tu información */}

        <a href="https://github.com/Kyaajjs" target="_blank" rel="noopener noreferrer" className="contact-link github-link">
          GitHub
        </a>
      </div>
    </section>
  );
};

export default Contact;