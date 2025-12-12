import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { estilosProyectos } from '../assets/css/ProyectosStyles';

import PM from '../assets/imagenes/PM.jpg'
import PM2 from '../assets/imagenes/PM2.jpg';
import PS from '../assets/imagenes/PS.jpg'
import PS2 from '../assets/imagenes/PS2.jpg';
import PP from '../assets/imagenes/PP.jpg'
import PP2 from '../assets/imagenes/PP2.jpg';
import tra from '../assets/imagenes/transformador.png';
import J1 from '../assets/imagenes/J1.jpg'
import J2 from '../assets/imagenes/J2.jpg';
import J3 from '../assets/imagenes/J3.jpg';
import A1 from '../assets/imagenes/A1.jpg';
import A2 from '../assets/imagenes/A2.jpg';
import G1 from '../assets/imagenes/G1.jpg'
import G2 from '../assets/imagenes/G2.jpg';
import U1 from '../assets/imagenes/U1.jpg';
import RP1 from '../assets/imagenes/RP1.png';
import RP2 from '../assets/imagenes/RP2.jpg'
import RP3 from '../assets/imagenes/RP3.jpg';
import RP4 from '../assets/imagenes/RP4.png';
import eli from '../assets/imagenes/Eliminar.png';
import lista from '../assets/imagenes/Lista.png'
import login from '../assets/imagenes/Login.png';
import modal from '../assets/imagenes/Modal.png';
import regis from '../assets/imagenes/Registro.png';
import PL1 from '../assets/imagenes/PL1.jpg';
import PL2 from '../assets/imagenes/PL2.jpg';
import PL3 from '../assets/imagenes/PL3.jpg';
import PL4 from '../assets/imagenes/PL4.jpg';
import PL5 from '../assets/imagenes/PL5.png';
import PL6 from '../assets/imagenes/PL6.jpg';
import C1 from '../assets/imagenes/C1.png';
import l1 from '../assets/imagenes/rea.png';
import l2 from '../assets/imagenes/rn.png';
import l3 from '../assets/imagenes/js.png';
import l4 from '../assets/imagenes/php.png';
import l5 from '../assets/imagenes/py.png';

const Proyectos = () => {
  const [paginaActiva, setPaginaActiva] = useState('Projects');
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('React Native');
  const [modalVisible, setModalVisible] = useState(false);
  const [imagenesSeleccionadas, setImagenesSeleccionadas] = useState([]);
  const [tituloProyectoSeleccionado, setTituloProyectoSeleccionado] = useState('');
  const [proyectoHover, setProyectoHover] = useState(null);
  const [menuVisible, setMenuVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const ruta = location.pathname.substring(1) || 'Home';
    setPaginaActiva(ruta === '' ? 'Home' : ruta);
  }, [location]);

  const proyectosPorCategoria = {
    'React Native': [
      {
        id: 1,
        titulo: "App de música tipo Spotify",
        descripcion: "Aplicación musical con reproductor integrado y visualización de videos musicales. Interfaz dinámica que cambia al interactuar con las portadas de álbumes.",
        tecnologias: ["React Native", "Expo"],
        imagen: l2,
        github: "https://github.com/joce200305/MusicaURL",
        demo: null,
        imagenesReferencia: [PM,PM2],
      },
      {
        id: 2,
        titulo: "App de sonidos - Halloween",
        descripcion: "Aplicación interactiva con efectos de sonido e imagenes temáticos de Halloween. Diseño visual atractivo",
        tecnologias: ["React Native", "Expo"],
        imagen: l2,
        github: "https://github.com/joce200305/AppsExamenUnidad2",
        demo: null,
        imagenesReferencia: [PS,PS2],
      },
      {
        id: 3,
        titulo: "App de películas - CRUD Completo",
        descripcion: "Sistema de gestión de películas con autenticación de usuarios, roles de administrador, panel de control y API REST integrada. Permite crear, leer, actualizar y eliminar contenido cinematográfico.",
        tecnologias: ["React Native", "API REST", "Expo"],
        imagen: l2,
        github: "https://github.com/joce200305/API---DROPLET",
        demo: null,
        imagenesReferencia: [PP, PP2],
      },
    ],
    'JavaScript': [
      {
        id: 4,
        titulo: "Transformador PHP a JavaScript",
        descripcion: "Herramienta web que convierte código PHP a JavaScript de forma automática.",
        tecnologias: ["JavaScript", "Node.js", "Express", "Syntax Highlighting"],
        imagen: l3,
        github: "https://github.com/joce200305/TRANSFORMADOR",
        demo: null,
        imagenesReferencia: [tra],
      },
      {
        id: 5,
        titulo: "Juego Dragon Ball",
        descripcion: "Juego de combate por turnos con personajes de Dragon Ball. Sistema de selección de personajes, ataques especiales, contador de victorias y modo revancha.",
        tecnologias: ["JavaScript", "CSS", "HTML5"],
        imagen: l3,
        github: "https://github.com/joce200305/JUEGO?classId=765f7c44-ddbd-449a-ba16-670bdb321f7f&assignmentId=d1873c06-edbe-4ee6-a788-3b0cced30c6f&submissionId=53533dd1-0417-232a-dfa4-2eee902ca652",
        demo: "https://noveno.codeseiryu.com.mx/JocelynJuego/",
        imagenesReferencia: [J1,J2, J3],
      },
      {
        id: 12,
        titulo: "API REST con MongoDB - Peliculas",
        descripcion: "API con autenticación JWT, CRUD, validación de datos y conexión a base de datos MongoDB.",
        tecnologias: ["JavaScript", "Node.js", "Express", "MongoDB", "JWT"],
        imagen: l3,
        github: "https://github.com/joce200305/APIFINAL?classId=61e04bea-3a41-4ea9-9aac-ff5c6bb494fc&assignmentId=84e7f18f-777c-4d83-b771-caec9330b1f2&submissionId=f22425d9-0710-9141-d995-2152b9926a23",
        demo: "https://novenosis.xyz:3014/peliculas_aventura",
        imagenesReferencia: [A1, A2]
      },
    ],
    'React': [
      {
        id: 6,
        titulo: "Galería de imágenes interactiva",
        descripcion: "Galería web con vista previa ampliada y descripciones detalladas.",
        tecnologias: ["React"],
        imagen: l1,
        github: "https://github.com/joce200305/Galeria",
        demo: null,
        imagenesReferencia: [G1,G2],
      },
      {
        id: 7,
        titulo: "Hooks de React",
        descripcion: "Aplicación demostrativa del uso de useState y useEffect. Permite cambiar colores de fondo en tiempo real y mostrar dinámicamente el texto ingresado.",
        tecnologias: ["React", "JavaScript", "Hooks"],
        imagen: l1,
        github: "https://github.com/joce200305/useState",
        demo: null,
        imagenesReferencia: [U1],
      },
      {
        id: 8,
        titulo: "Catálogo de películas con API",
        descripcion: "Plataforma web para explorar películas conectada a una API externa",
        tecnologias: ["React", "JavaScript"],
        imagen: l1,
        github: "https://github.com/joce200305/REACTAPIFINAL",
        demo: "https://noveno.codeseiryu.com.mx/Jocelyn/login?classId=3ae8d8db-d01a-467a-83f7-6b30a316558e&assignmentId=e8eb2449-8d0b-4ec5-9b06-762c4ba3323d&submissionId=627c92cf-e1b0-e51b-fa7c-5cf4070839db",
        imagenesReferencia: [RP1, RP2, RP3, RP4],
      },
    ],
    'PHP': [
      {
        id: 9,
        titulo: "Sistema Escolar CRUD",
        descripcion: "Plataforma web para gestión académica con módulos de calificaciones, profesores y materias. Incluye autenticación segura y panel de administración.",
        tecnologias: ["PHP", "JavaScript", "MySQL", "JWT"],
        imagen:l4,
        github: "https://github.com/joce200305/PROYECTO_SUITS",
        demo: null,
        imagenesReferencia: [eli, lista, login, modal, regis],
      },
    ],
    'Python': [
      {
        id: 10,
        titulo: "Sistema de autenticación CRUD",
        descripcion: "Incluye login, registro, cifrado de contraseñas y base de datos local.",
        tecnologias: ["Python", "Tkinter", "SQLite"],
        imagen: l5,
        github: "https://github.com/joce200305/Login",
        demo: null,
        imagenesReferencia: [PL1, PL2, PL3,PL4,PL5, PL6],
      },
      {
        id: 11,
        titulo: "Calculadora estadística",
        descripcion: "Herramienta para cálculo de medidas estadísticas: media, mediana y moda. Interfaz intuitiva con validación de datos y exportación de resultados.",
        tecnologias: ["Python"],
        imagen: l5,
        github: "https://github.com/joce200305/Calculadora_python",
        demo: null,
        imagenesReferencia: [C1],
      },
    ],
  };

  const categorias = Object.keys(proyectosPorCategoria);

  const abrirGaleriaImagenes = (imagenes, titulo) => {
    setImagenesSeleccionadas(imagenes);
    setTituloProyectoSeleccionado(titulo);
    setModalVisible(true);
  };

  const cerrarGaleriaImagenes = () => {
    setModalVisible(false);
    setImagenesSeleccionadas([]);
    setTituloProyectoSeleccionado('');
  };

  const totalProyectos = Object.values(proyectosPorCategoria).reduce(
    (total, proyectos) => total + proyectos.length,
    0
  );

  const renderizarTarjetaProyecto = (item, index) => (
    <div
      key={`proyecto_${item.id}`}
      style={estilosProyectos.tarjetaProyecto}
      onMouseEnter={() => setProyectoHover(item.id)}
      onMouseLeave={() => setProyectoHover(null)}
      onClick={() => abrirGaleriaImagenes(item.imagenesReferencia, item.titulo)}
    >
      <img
        src={item.imagen}
        alt={item.titulo}
        style={estilosProyectos.imagenProyecto}
      />
      <div style={{
        ...estilosProyectos.overlayImagen,
        ...(proyectoHover === item.id && estilosProyectos.overlayImagenVisible)
      }}>
        <div style={estilosProyectos.iconoOverlay}>👁️</div>
      </div>
      
      <div style={estilosProyectos.contenidoTarjeta}>
        <h3 style={estilosProyectos.tituloProyecto}>{item.titulo}</h3>
        <p style={estilosProyectos.descripcionProyecto}>{item.descripcion}</p>
        
        <div style={estilosProyectos.contenedorTecnologias}>
          {item.tecnologias.slice(0, 3).map((tech, index) => (
            <div key={`tech_${item.id}_${index}`} style={estilosProyectos.tecnologia}>
              <div style={estilosProyectos.textoTecnologia}>{tech}</div>
            </div>
          ))}
        </div>
        
        <div style={estilosProyectos.contenedorBotones}>
          <button
            style={{...estilosProyectos.botonAccion, ...estilosProyectos.botonCodigo}}
            onClick={(e) => {
              e.stopPropagation();
              window.open(item.github, '_blank');
            }}
          >
            <div style={estilosProyectos.textoBotonAccion}>💻 CÓDIGO</div>
          </button>
          
          {item.demo && (
            <button
              style={{...estilosProyectos.botonAccion, ...estilosProyectos.botonDemo}}
              onClick={(e) => {
                e.stopPropagation();
                window.open(item.demo, '_blank');
              }}
            >
              <div style={estilosProyectos.textoBotonAccion}>🌐 DEMO</div>
            </button>
          )}
          
          <button
            style={{...estilosProyectos.botonAccion, ...estilosProyectos.botonGaleria}}
            onClick={(e) => {
              e.stopPropagation();
              abrirGaleriaImagenes(item.imagenesReferencia, item.titulo);
            }}
          >
            <div style={estilosProyectos.textoBotonAccion}>🖼️ IMG</div>
          </button>
        </div>
      </div>
    </div>
  );

  const ModalMenu = () => {
    if (!menuVisible) return null;

    return (
      <div style={estilosProyectos.menuOverlay}>
        <div style={estilosProyectos.menuContenido}>
          <button 
            onClick={() => setMenuVisible(false)}
            style={estilosProyectos.botonCerrarMenu}
          >
            ✕
          </button>
          
          {['Home', 'Proyectos', 'SobreMi', 'Contacto'].map((item) => (
            <Link
              key={item}
              to={`/${item === 'Home' ? '' : item.toLowerCase()}`}
              style={estilosProyectos.menuItem}
              onClick={() => setMenuVisible(false)}
            >
              <div style={{
                ...estilosProyectos.menuItemTexto,
                ...(paginaActiva === item && { color: '#ff6b8b' })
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

  const ModalImagen = () => {
    if (!modalVisible) return null;

    return (
      <div style={estilosProyectos.modalFondo} onClick={cerrarGaleriaImagenes}>
        <div style={estilosProyectos.modalContenido} onClick={(e) => e.stopPropagation()}>
          <div style={estilosProyectos.modalHeader}>
            <div style={estilosProyectos.modalTitulo}>📸 {tituloProyectoSeleccionado}</div>
            <button onClick={cerrarGaleriaImagenes} style={estilosProyectos.botonCerrar}>
              <div style={estilosProyectos.textoBotonCerrar}>✕</div>
            </button>
          </div>
          
          <div style={estilosProyectos.listaImagenes}>
            {imagenesSeleccionadas.map((imagen, index) => (
              <img 
                key={index}
                src={imagen} 
                alt={`Imagen ${index + 1}`}
                style={estilosProyectos.imagenModal} 
              />
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div style={estilosProyectos.contenedor}>
      <header style={estilosProyectos.encabezado}>
        <div style={estilosProyectos.contenidoEncabezado}>
          <Link to="/" style={estilosProyectos.logoContainer}>
            <div style={estilosProyectos.logo}>J</div>
            <div style={estilosProyectos.iniciales}>OCELYN·MELO</div>
          </Link>
          
          <div style={estilosProyectos.contenedorNavegacion}>
            {['Home', 'Proyectos', 'SobreMi', 'Contacto'].map((item) => (
              <Link
                key={item}
                to={`/${item === 'Home' ? '' : item.toLowerCase()}`}
                style={estilosProyectos.botonNavegacion}
              >
                {paginaActiva === item && (
                  <div style={estilosProyectos.indicadorActivo} />
                )}
                <div style={estilosProyectos.textoNavegacion}>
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
            style={estilosProyectos.botonHamburguesa}
          >
            ☰
          </button>
        </div>
      </header>

      <ModalMenu />

      <section style={estilosProyectos.encabezadoPagina}>
        <h1 style={estilosProyectos.tituloPagina}>Proyectos</h1>
        <p style={estilosProyectos.subtituloPagina}>
          Colección de trabajos donde aplico diferentes tecnologías para crear soluciones innovadoras
        </p>
        
        <div style={estilosProyectos.contadorProyectos}>
          <div style={estilosProyectos.numeroContador}>{totalProyectos}</div>
          <div style={estilosProyectos.textoContador}>
            proyectos distribuidos en {categorias.length} categorías tecnológicas
          </div>
        </div>
      </section>

      <section style={estilosProyectos.seccion}>
        <h2 style={estilosProyectos.tituloSeccion}>Explorar por tecnología</h2>
        
        <div style={estilosProyectos.contenedorCategorias}>
          {categorias.map((categoria) => (
            <button
              key={categoria}
              style={{
                ...estilosProyectos.categoria,
                ...(categoriaSeleccionada === categoria && estilosProyectos.categoriaActiva)
              }}
              onClick={() => setCategoriaSeleccionada(categoria)}
            >
              {categoria}
            </button>
          ))}
        </div>
        
        <div style={estilosProyectos.gridProyectos}>
          {proyectosPorCategoria[categoriaSeleccionada].map((proyecto) => 
            renderizarTarjetaProyecto(proyecto)
          )}
        </div>
      </section>

      <section style={{...estilosProyectos.seccion, textAlign: 'center'}}>
        <div style={{
          backgroundColor: '#1a1a2e',
          width: '100%',
          maxWidth: '600px',
          margin: '0 auto',
          padding: '40px 20px',
          borderRadius: '16px',
          border: '1px solid #2a2a3e'
        }}>
          <h2 style={{...estilosProyectos.tituloSeccion, textAlign: 'center', borderLeft: 'none', paddingLeft: '0'}}>¿Quieres ver más?</h2>
          <p style={{...estilosProyectos.subtituloPagina, textAlign: 'center'}}>
            Explora todos mis proyectos, código fuente y contribuciones en GitHub
          </p>
          <button
            style={estilosProyectos.botonPrimario}
            onClick={() => window.open('https://github.com/joce200305', '_blank')}
          >
            <div style={estilosProyectos.textoBotonPrimario}>VISITAR GITHUB →</div>
          </button>
        </div>
      </section>

      <footer style={estilosProyectos.piePagina}>
        <div style={estilosProyectos.textoPie}>
          © {new Date().getFullYear()} Jocelyn Melo · Todos los proyectos están disponibles en GitHub
        </div>
      </footer>

      <ModalImagen />
    </div>
  );
};

export default Proyectos;