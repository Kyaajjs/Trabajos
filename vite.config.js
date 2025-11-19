// vite.config.js

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// El nombre de tu repositorio en GitHub
const repoName = 'Trabajos'; 

export default defineConfig({
  plugins: [react()],
  
  // 🌟 ESTA LÍNEA ES CLAVE PARA GITHUB PAGES 🌟
  // Indica que todos los archivos deben buscarse dentro de la carpeta /Trabajos/
  base: `/${repoName}/`, 
});