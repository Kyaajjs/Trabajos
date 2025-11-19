// src/components/Navbar.jsx

import React from 'react';

const Navbar = () => {
    return (
        <header className="navbar-header">
            <nav className="navbar-container">
                {/* Logo o tu nombre como marca */}
                <div className="navbar-logo">
                    <a href="#hero">U. Z. C.</a> 
                </div>

                {/* Enlaces de Navegación */}
                <ul className="navbar-links">
                    <li><a href="#about">Acerca de Mí</a></li>
                    <li><a href="#projects">Proyectos</a></li>
                    <li><a href="#contact" className="btn-contact-nav">Contacto</a></li>
                </ul>
            </nav>
        </header>
    );
};

export default Navbar;