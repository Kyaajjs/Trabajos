// src/App.jsx

import './App.css'; 

// 1. IMPORTAR TODOS LOS COMPONENTES
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  return (
    <div className="portfolio-app">
      {/* 2. RENDERIZAR LA BARRA DE NAVEGACIÓN (Navbar) */}
      <Navbar /> 
      
      <main>
        {/* 3. RENDERIZAR LAS SECCIONES PRINCIPALES EN ORDEN */}
        <Hero /> 
        <About /> 
        <Projects /> 
        <Contact /> 
      </main>
      
      <footer>
        {/* Información del pie de página */}
        <p className="footer-text">© 2025 Portafolio de Ulises Zarate Concha. Construido con React.</p>
      </footer>
    </div>
  );
}

export default App;