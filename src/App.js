import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom'; 
import Home from './screens/Home';
import Proyectos from './screens/Proyectos';
import SobreMi from './screens/SobreMi';
import Habilidades from './screens/Habilidades';
import Contacto from './screens/Contacto';

function App() {
  return (
    <Router> 
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/proyectos" element={<Proyectos />} />
        <Route path="/sobremi" element={<SobreMi />} />
        <Route path="/habilidades" element={<Habilidades />} />
        <Route path="/contacto" element={<Contacto />} />
      </Routes>
    </Router>
  );
}

export default App;