// src/components/About.jsx

import React from 'react';

const skillsData = [
    { title: "Frontend Core", skills: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Responsive Design"] },
    { title: "Herramientas & Librerías", skills: ["Git / GitHub", "Vite", "Redux (o Context API)", "Axios", "Formik"] },
    { title: "Backend/Database", skills: ["Firebase (Auth, Firestore)", "Node.js (Básico)", "MongoDB (Básico)"] },
    // Adapta o agrega las habilidades que usaste en tus proyectos
];

const About = () => {
  return (
    <section id="about" className="about-section">
      <h2>👤 Acerca de Mí, Ulises Zarate Concha</h2>
      
      <div className="about-content">
        <p className="about-intro">
          Soy un desarrollador con pasión por la creación de soluciones web interactivas y eficientes. Mi enfoque principal está en el desarrollo **Frontend con React**, donde busco siempre aplicar las mejores prácticas para asegurar código escalable y mantenible.
        </p>

        <p className="about-detail">
          Durante este parcial, he consolidado mi conocimiento en el **manejo avanzado de estados** (como se ve en mi proyecto CRUD), la **integración de servicios de terceros** (Firebase en la Red Social) y la **lógica de juegos** (TicTac y Escapa de SoyPan). Estoy listo para aplicar estas habilidades en un entorno profesional.
        </p>
      </div>

      <div className="skills-container">
        <h3>Habilidades Clave</h3>
        {skillsData.map((category) => (
            <div key={category.title} className="skill-category">
                <h4>{category.title}</h4>
                <div className="skill-list">
                    {category.skills.map((skill) => (
                        <span key={skill} className="tech-tag skill-tag">{skill}</span>
                    ))}
                </div>
            </div>
        ))}
      </div>
    </section>
  );
};

export default About;