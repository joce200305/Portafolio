import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { estilosSobreMi } from '../assets/css/SobreMiStyles';

const SobreMi = () => {
  const [paginaActiva, setPaginaActiva] = useState('SobreMi');
  const location = useLocation();

  useEffect(() => {
    const ruta = location.pathname.substring(1) || '';
    setPaginaActiva(ruta === '' ? 'Home' : ruta);
  }, [location]);

  const habilidades = [
    { nombre: 'React Native', nivel: 85 },
    { nombre: 'JavaScript', nivel: 90 },
    { nombre: 'React.js', nivel: 80 },
    { nombre: 'Node.js', nivel: 75 },
    { nombre: 'Python', nivel: 70 },
    { nombre: 'PHP', nivel: 65 },
    { nombre: 'MySQL', nivel: 80 },
    { nombre: 'MongoDB', nivel: 70 },
    { nombre: 'Git/GitHub', nivel: 85 },
    { nombre: 'HTML/CSS', nivel: 95 },
  ];

 

  const educacion = [
    {
      titulo: 'Ingeniería en Sistemas Computacionales',
      institucion: 'Instituto Tecnologico de Milpa Alta II',
      periodo: '2021-2025',
      descripcion: 'Especialización en desarrollo de aplicaciones web y moviles'
    }
  ];

  const intereses = [
    'Desarrollo de aplicaciones móviles',
    'Inteligencia Artificial',
    'UI/UX Design',
    'Desarrollo de APIs',
    'Ciberseguridad',
    'Tecnologías emergentes'
  ];

  return (
    <div style={estilosSobreMi.contenedor}>
      <header style={estilosSobreMi.encabezado}>
        <div style={estilosSobreMi.contenidoEncabezado}>
          <Link to="/" style={estilosSobreMi.logoLink}>
            <div style={estilosSobreMi.logo}>J</div>
            <div style={estilosSobreMi.iniciales}>OCELYN·MELO</div>
          </Link>
          
          <div style={estilosSobreMi.contenedorNavegacion}>
            {['Home', 'Proyectos', 'SobreMi', 'Contacto'].map((item) => (
              <Link
                key={item}
                to={`/${item === 'Home' ? '' : item.toLowerCase()}`}
                style={estilosSobreMi.botonNavegacion}
              >
                {paginaActiva === item && (
                  <div style={estilosSobreMi.indicadorActivo} />
                )}
                <div style={estilosSobreMi.textoNavegacion}>
                  {item === 'Home' ? 'Inicio' : 
                   item === 'Proyectos' ? 'Proyectos' : 
                   item === 'SobreMi' ? 'Sobre Mí' : 
                   item === 'Contacto' ? 'Contacto' : item}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </header>

      <div style={estilosSobreMi.contenido}>
        <div style={estilosSobreMi.tarjeta}>
          <h2 style={estilosSobreMi.tituloSeccion}>Mi Historia</h2>
          <p style={estilosSobreMi.historia}>
            Soy una ingeniera en sistemas apasionada por el desarrollo de software.
          </p>
          <p style={estilosSobreMi.historia}>
            Mi viaje en el mundo de la programación comenzó durante mis estudios universitarios, donde descubrí lo interesante que puede ser programar.
          </p>
          <p style={estilosSobreMi.historia}>
            Me considero una aprendiz constante, siempre buscando nuevas tecnologías y metodologías para mejorar mis habilidades y ofrecer soluciones de mayor calidad.
          </p>
        </div>

        <div style={estilosSobreMi.tarjeta}>
          <h2 style={estilosSobreMi.tituloSeccion}>Habilidades técnicas</h2>
          <div style={estilosSobreMi.gridHabilidades}>
            {habilidades.map((habilidad, index) => (
              <div key={index} style={estilosSobreMi.habilidadTag}>
                <div style={estilosSobreMi.textoHabilidad}>{habilidad.nombre}</div>
              </div>
            ))}
          </div>
        </div>

        

        <div style={estilosSobreMi.tarjeta}>
          <h2 style={estilosSobreMi.tituloSeccion}>Educación</h2>
          {educacion.map((edu, index) => (
            <div key={index} style={estilosSobreMi.itemLista}>
              <h3 style={estilosSobreMi.tituloItem}>{edu.titulo}</h3>
              <div style={estilosSobreMi.subtituloItem}>{edu.institucion}</div>
              <div style={estilosSobreMi.periodo}>{edu.periodo}</div>
              <p style={estilosSobreMi.descripcionItem}>{edu.descripcion}</p>
            </div>
          ))}
        </div>

        <div style={estilosSobreMi.tarjeta}>
          <h2 style={estilosSobreMi.tituloSeccion}>Intereses</h2>
          <div style={estilosSobreMi.gridHabilidades}>
            {intereses.map((interes, index) => (
              <div key={index} style={estilosSobreMi.habilidadTag}>
                <div style={estilosSobreMi.textoHabilidad}>{interes}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={estilosSobreMi.seccionCTA}>
          <h3 style={estilosSobreMi.textoCTA}>¿Interesado en trabajar juntos?</h3>
          <Link to="/contacto">
            <button style={estilosSobreMi.botonCTA}>
              <div style={estilosSobreMi.textoBotonCTA}>CONTÁCTAME</div>
            </button>
          </Link>
        </div>
      </div>

      <footer style={estilosSobreMi.piePagina}>
        <div style={estilosSobreMi.textoPie}>
          © {new Date().getFullYear()} Jocelyn Melo · Desarrollado con React
        </div>
      </footer>
    </div>
  );
};

export default SobreMi;