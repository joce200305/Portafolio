import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { estilosHabilidades } from '../assets/css/HabilidadesStyles.js';

const Habilidades = () => {
  const [paginaActiva, setPaginaActiva] = useState('Habilidades');
  const location = useLocation();

  useEffect(() => {
    const ruta = location.pathname.substring(1) || '';
    setPaginaActiva(ruta === '' ? 'Home' : ruta);
  }, [location]);

  const categoriasHabilidades = {
    'Frontend': [
      { nombre: 'React.js', nivel: 85, color: '#61dafb' },
      { nombre: 'HTML5', nivel: 95, color: '#e34f26' },
      { nombre: 'CSS3', nivel: 90, color: '#1572b6' },
      { nombre: 'JavaScript', nivel: 90, color: '#f7df1e' },
      { nombre: 'Bootstrap', nivel: 80, color: '#7952b3' },
    ],
    'Backend': [
      { nombre: 'Node.js', nivel: 75, color: '#339933' },
      { nombre: 'Python', nivel: 70, color: '#3776ab' },
      { nombre: 'PHP', nivel: 65, color: '#777bb4' },
      { nombre: 'Express.js', nivel: 70, color: '#000000' },
    ],
    'Bases de Datos': [
      { nombre: 'MySQL', nivel: 80, color: '#4479a1' },
      { nombre: 'MongoDB', nivel: 70, color: '#47a248' }
     
    ],
    'Mobile': [
      { nombre: 'React Native', nivel: 85, color: '#61dafb' },
      { nombre: 'Expo', nivel: 80, color: '#000020' },
    ],
    'Herramientas': [
      { nombre: 'Git', nivel: 85, color: '#f05032' },
      { nombre: 'GitHub', nivel: 85, color: '#181717' },
      { nombre: 'VS Code', nivel: 90, color: '#007acc' }
     
    ]
  };

  const habilidadesGenerales = [
    { nombre: '📱 Desarrollo Móvil', icono: '📱' },
    { nombre: '🌐 Desarrollo Web', icono: '🌐' },
    { nombre: '🔧 Backend', icono: '🔧' },
    { nombre: '🎨 UI/UX', icono: '🎨' },
    { nombre: '📊 Bases de datos', icono: '📊' },
    { nombre: '⚡ APIs REST', icono: '⚡' },
    { nombre: '🔐 Autenticación', icono: '🔐' },
    { nombre: '🔄 Git/GitHub', icono: '🔄' },
  ];

  const coloresLeyenda = [
    { color: '#61dafb', texto: 'Avanzado (80-100%)' },
    { color: '#00c9b7', texto: 'Intermedio (60-79%)' },
    { color: '#ff6b8b', texto: 'Básico (40-59%)' },
    { color: '#2a2a3e', texto: 'En aprendizaje (0-39%)' }
  ];

  return (
    <div style={estilosHabilidades.contenedor}>
      <header style={estilosHabilidades.encabezado}>
        <div style={estilosHabilidades.contenidoEncabezado}>
          <Link to="/" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
            <div style={estilosHabilidades.logo}>J</div>
            <div style={estilosHabilidades.iniciales}>OCELYN·MELO</div>
          </Link>
          
          <div style={estilosHabilidades.contenedorNavegacion}>
            {['Home', 'Proyectos', 'SobreMi', 'Contacto'].map((item) => (
              <Link
                key={item}
                to={`/${item === 'Home' ? '' : item.toLowerCase()}`}
                style={estilosHabilidades.botonNavegacion}
              >
                {paginaActiva === item && (
                  <div style={estilosHabilidades.indicadorActivo} />
                )}
                <div style={estilosHabilidades.textoNavegacion}>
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

      <div style={estilosHabilidades.contenido}>
        <div style={estilosHabilidades.tarjetaCategoria}>
          <h2 style={estilosHabilidades.tituloCategoria}>Habilidades por Categoría</h2>
          
          {Object.entries(categoriasHabilidades).map(([categoria, habilidades], index) => (
            <div key={categoria} style={{ marginBottom: '30px' }}>
              <h3 style={{ color: '#e6e6fa', fontSize: '20px', marginBottom: '15px' }}>{categoria}</h3>
              {habilidades.map((habilidad, idx) => (
                <div key={idx} style={estilosHabilidades.itemHabilidad}>
                  <div style={estilosHabilidades.encabezadoHabilidad}>
                    <div style={estilosHabilidades.nombreHabilidad}>{habilidad.nombre}</div>
                    <div style={estilosHabilidades.porcentajeHabilidad}>{habilidad.nivel}%</div>
                  </div>
                  <div style={estilosHabilidades.barraProgreso}>
                    <div 
                      style={{
                        ...estilosHabilidades.nivelProgreso,
                        width: `${habilidad.nivel}%`,
                        backgroundColor: habilidad.color
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        <div style={estilosHabilidades.leyenda}>
          <h3 style={estilosHabilidades.tituloLeyenda}>Leyenda de Niveles</h3>
          <div style={estilosHabilidades.contenedorLeyenda}>
            {coloresLeyenda.map((item, index) => (
              <div key={index} style={estilosHabilidades.itemLeyenda}>
                <div style={{...estilosHabilidades.colorLeyenda, backgroundColor: item.color}} />
                <div style={estilosHabilidades.textoLeyenda}>{item.texto}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={estilosHabilidades.tarjetaCategoria}>
          <h2 style={estilosHabilidades.tituloCategoria}>Habilidades Generales</h2>
          <div style={estilosHabilidades.gridHabilidades}>
            {habilidadesGenerales.map((habilidad, index) => (
              <div key={index} style={estilosHabilidades.tarjetaHabilidadMini}>
                <div style={estilosHabilidades.iconoHabilidad}>{habilidad.icono}</div>
                <div style={estilosHabilidades.nombreHabilidadMini}>{habilidad.nombre}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{
          backgroundColor: 'rgba(255, 107, 139, 0.1)',
          border: '1px solid rgba(255, 107, 139, 0.2)',
          borderRadius: '15px',
          padding: '30px',
          marginTop: '20px',
          textAlign: 'center'
        }}>
          <h3 style={{ color: '#e6e6fa', fontSize: '22px', marginBottom: '15px' }}>
            ¿Interesado en mis habilidades técnicas?
          </h3>
          <p style={{ color: '#a0a0c0', marginBottom: '20px' }}>
            Explora mis proyectos para ver estas habilidades en acción
          </p>
          <Link to="/proyectos">
            <button style={{
              backgroundColor: '#ff6b8b',
              color: '#0a0a14',
              padding: '12px 30px',
              borderRadius: '25px',
              border: 'none',
              fontWeight: 'bold',
              fontSize: '16px',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}>
              VER PROYECTOS
            </button>
          </Link>
        </div>
      </div>

      <footer style={estilosHabilidades.piePagina}>
        <div style={estilosHabilidades.textoPie}>
          © {new Date().getFullYear()} Jocelyn Melo · Habilidades en constante evolución
        </div>
      </footer>
    </div>
  );
};

export default Habilidades;