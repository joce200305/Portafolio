import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { estilos, GlobalStyles} from '../assets/css/HomeStyles';

import imagenPerfil from "../assets/imagenes/pr.png"
import reactLogo from '../assets/tecnologias/React.png';
import nodeLogo from '../assets/tecnologias/Node.js.png';
import pythonLogo from '../assets/tecnologias/Python.png';
import htmlLogo from '../assets/tecnologias/HTML.png';
import cssLogo from '../assets/tecnologias/css.png';
import mysqlLogo from '../assets/tecnologias/mySQL..png';
import bootstrapLogo from '../assets/tecnologias/Bootstrap.png';
import webpackLogo from '../assets/tecnologias/web.png';
import mongodbLogo from '../assets/tecnologias/mongodb.png';
import gitLogo from '../assets/tecnologias/git.png';
import githubLogo from '../assets/tecnologias/github.png';
import phpLogo from '../assets/tecnologias/php.png';

const HomeScreen = () => {
  const [paginaActiva, setPaginaActiva] = useState('Home');
  const [menuVisible, setMenuVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const ruta = location.pathname.substring(1) || '';
    setPaginaActiva(ruta === '' ? 'Home' : ruta);
  }, [location]);

  const habilidades = [
    { 
      icono: '📱', 
      titulo: 'Apps móviles', 
      descripcion: 'React Native, Expo',
      destacada: true 
    },
    { 
      icono: '🌐', 
      titulo: 'Desarrollo web', 
      descripcion: 'Aplicaciones modernas y responsivas',
      destacada: false 
    },
    { 
      icono: '🔧', 
      titulo: 'Backend', 
      descripcion: 'APIs',
      destacada: false 
    },
    { 
      icono: '🎨', 
      titulo: 'Diseño UI/UX', 
      descripcion: 'Interfaces intuitivas y atractivas',
      destacada: false 
    }
  ];

  const tecnologias = [
    { nombre: 'React', logo: reactLogo },
    { nombre: 'Node.js', logo: nodeLogo },
    { nombre: 'Python', logo: pythonLogo },
    { nombre: 'HTML5', logo: htmlLogo },
    { nombre: 'CSS3', logo: cssLogo },
    { nombre: 'MySQL', logo: mysqlLogo },
    { nombre: 'Bootstrap', logo: bootstrapLogo },
    { nombre: 'Webpack', logo: webpackLogo },
    { nombre: 'MongoDB', logo: mongodbLogo },
    { nombre: 'Git', logo: gitLogo },
    { nombre: 'GitHub', logo: githubLogo },
    { nombre: 'PHP', logo: phpLogo },
  ];

  const ModalMenu = () => {
    if (!menuVisible) return null;

    return (
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(10, 10, 20, 0.98)',
        zIndex: 9999,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px'
      }}>
        <div style={{
          backgroundColor: estilos.colores.fondoClaro,
          borderRadius: '12px',
          padding: '30px',
          border: `1px solid ${estilos.colores.borde}`,
          width: '90%',
          maxWidth: '400px',
          position: 'relative'
        }}>
          <button 
            onClick={() => setMenuVisible(false)}
            style={{
              position: 'absolute',
              top: '15px',
              right: '15px',
              background: 'none',
              border: 'none',
              color: estilos.colores.texto,
              fontSize: '20px',
              cursor: 'pointer'
            }}
          >
            ✕
          </button>
          
          {['Home', 'Proyectos', 'SobreMi', 'Contacto'].map((item) => (
            <Link
              key={item}
              to={`/${item === 'Home' ? '' : item.toLowerCase()}`}
              style={{
                display: 'block',
                padding: '20px 0',
                borderBottom: '1px solid rgba(255, 107, 139, 0.1)',
                textDecoration: 'none'
              }}
              onClick={() => setMenuVisible(false)}
            >
              <div style={{
                color: paginaActiva === item ? estilos.colores.primario : estilos.colores.texto,
                fontSize: '18px',
                fontWeight: '500',
                textAlign: 'center',
                transition: 'color 0.3s ease'
              }}>
                {item === 'Home' ? 'Inicio' : 
                 item === 'Proyectos' ? 'Proyectos' : 
                 item === 'SobreMi' ? 'Sobre Mí' : 
                 item === 'Contacto' ? 'Contacto' : item}
              </div>
            </Link>
          ))}
        </div>
      </div>
    );
  };

  return (
    <>
      <GlobalStyles />
      <div style={estilos.contenedor}>
      
        <header style={estilos.encabezado}>
          <div style={estilos.contenidoEncabezado}>
            <Link to="/" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center' }}>
              <div style={estilos.logo}>J</div>
              <div style={estilos.iniciales}>OCELYN·MELO</div>
            </Link>
            
            <div style={estilos.contenedorNavegacion}>
              {['Home', 'Proyectos', 'SobreMi', 'Contacto'].map((item) => (
                <Link
                  key={item}
                  to={`/${item === 'Home' ? '' : item.toLowerCase()}`}
                  style={estilos.botonNavegacion}
                >
                  {paginaActiva === item && (
                    <div style={estilos.indicadorActivo} />
                  )}
                  <div style={estilos.textoNavegacion}>
                    {item === 'Home' ? 'Inicio' : 
                     item === 'Proyectos' ? 'Proyectos' : 
                     item === 'SobreMi' ? 'Sobre Mí' : 
                     item === 'Contacto' ? 'Contacto' : item}
                  </div>
                </Link>
              ))}
            </div>
            
            <button 
              onClick={() => setMenuVisible(true)}
              style={estilos.botonHamburguesa}
            >
              ☰
            </button>
          </div>
        </header>

        <ModalMenu />

        <section style={estilos.seccionHero}>
          <div style={estilos.patronFondo} />
          <div style={estilos.patronFondo2} />
          
          <div style={estilos.contenedorHero}>
            <div style={estilos.columnaIzquierda}>
              <div style={estilos.etiquetaSaludo}>Hola, soy</div>
              <h1 style={estilos.nombre}>
                <span style={estilos.nombreGradiente}>Jocelyn</span>
                <br />
                Melo
              </h1>
              <p style={estilos.titulo}>
                Ingeniera en sistemas especializada en el desarrollo de sistemas web y móviles.
              </p>
              
              <div style={estilos.contenedorBotones}>
                <Link to="/proyectos">
                  <button style={estilos.botonPrimario}>
                    <span style={estilos.textoBoton}>VER PROYECTOS</span>
                  </button>
                </Link>
                
                <Link to="/habilidades">
                  <button style={{
                    ...estilos.botonPrimario,
                    borderColor: '#4a6de5'
                  }}>
                    <span style={estilos.textoBoton}>VER HABILIDADES</span>
                  </button>
                </Link>
              </div>
            </div>
            
            <div style={estilos.columnaDerecha}>
              <div style={estilos.marcoImagen}>
                <img
                  src={imagenPerfil}
                  alt="Jocelyn Melo"
                  style={estilos.imagenPerfil}
                />
              </div>
            </div>
          </div>
        </section>

        <section style={estilos.seccionHabilidades}>
          <h2 style={estilos.tituloSeccion}>¿Qué puedo hacer?</h2>
          <div style={estilos.gridHabilidades}>
            {habilidades.map((habilidad, index) => (
              <div 
                key={`${habilidad.titulo}_${index}`}
                style={{
                  ...estilos.tarjetaHabilidad,
                  ...(habilidad.destacada ? estilos.tarjetaHabilidadDestacada : {})
                }}
              >
                <div style={estilos.numeroHabilidad}>0{index + 1}</div>
                <div style={estilos.iconoHabilidad}>{habilidad.icono}</div>
                <h3 style={estilos.tituloHabilidad}>{habilidad.titulo}</h3>
                <p style={estilos.descripcionHabilidad}>{habilidad.descripcion}</p>
              </div>
            ))}
          </div>
        </section>

        <section style={estilos.seccionTecnologias}>
          <h2 style={estilos.tituloSeccion}>Tecnologías</h2>
          <div style={estilos.collageTecnologias}>
            {tecnologias.map((tecnologia) => (
              <div 
                key={tecnologia.nombre}
                style={estilos.itemCollage}
              >
                <img
                  src={tecnologia.logo}
                  alt={tecnologia.nombre}
                  style={estilos.logoTecnologia}
                />
                <div style={estilos.nombreTecnologia}>{tecnologia.nombre}</div>
              </div>
            ))}
          </div>
        </section>

        <section style={estilos.seccionContacto}>
          <div style={estilos.contenidoContacto}>
            <div style={estilos.textoContacto}>
              <h2 style={estilos.tituloContacto}>
                Explora mi trabajo
              </h2>
              <p style={estilos.subtituloContacto}>
                Descubre todos mis proyectos y habilidades técnicas en las secciones dedicadas.
              </p>
              
              <div style={estilos.botonesContacto}>
                <Link to="/proyectos">
                  <button style={estilos.botonContactoPrimario}>
                    <span style={estilos.textoBotonContacto}>VER PROYECTOS</span>
                  </button>
                </Link>
                
                <Link to="/habilidades">
                  <button style={estilos.botonContactoSecundario}>
                    <span style={estilos.textoBotonContacto}>VER HABILIDADES</span>
                  </button>
                </Link>
              </div>
            </div>
            
            <div style={estilos.codigoContacto}>
              <div style={estilos.lineaCodigo}>
                <span style={estilos.numeroLinea}>1</span>
                <code style={estilos.codigo}>
                  <span style={estilos.variableCodigo}>const</span> navegacion = {'{'}
                </code>
              </div>
              <div style={estilos.lineaCodigo}>
                <span style={estilos.numeroLinea}>2</span>
                <code style={estilos.codigo}>
                  &nbsp;&nbsp;proyectos: <span style={estilos.stringCodigo}>"Ver todos"</span>,
                </code>
              </div>
              <div style={estilos.lineaCodigo}>
                <span style={estilos.numeroLinea}>3</span>
                <code style={estilos.codigo}>
                  &nbsp;&nbsp;habilidades: <span style={estilos.stringCodigo}>"Ver todas"</span>,
                </code>
              </div>
              <div style={estilos.lineaCodigo}>
                <span style={estilos.numeroLinea}>4</span>
                <code style={estilos.codigo}>
                  &nbsp;&nbsp;sobreMi: <span style={estilos.stringCodigo}>"Mi historia"</span>
                </code>
              </div>
              <div style={estilos.lineaCodigo}>
                <span style={estilos.numeroLinea}>5</span>
                <code style={estilos.codigo}>{'}'};</code>
              </div>
            </div>
          </div>
        </section>

        <footer style={estilos.piePagina}>
          <div style={estilos.textoPie}>
            © {new Date().getFullYear()} Jocelyn Melo · Desarrollado con React 
          </div>
        </footer>
      </div>
    </>
  );
};

export default HomeScreen;