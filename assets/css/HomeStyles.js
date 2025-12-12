// HomeStyles.js - Convertido para React (CSS-in-JS)
import { createGlobalStyle } from 'styled-components';

export const colores = {
  fondo: '#0a0a14',
  fondoClaro: '#141422',
  primario: '#ff6b8b',
  secundario: '#4a6de5',
  acento: '#00c9b7',
  texto: '#e6e6fa',
  textoSecundario: '#a0a0c0',
  exito: '#00d4aa',
  tarjeta: '#1a1a2e',
  borde: '#2a2a3e',
  neón: '#00ffea'
};

export const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    background-color: ${colores.fondo};
    color: ${colores.texto};
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
    overflow-x: hidden;
  }

  a {
    text-decoration: none;
    color: inherit;
  }

  button {
    cursor: pointer;
    border: none;
    background: none;
    font-family: inherit;
  }
`;

export const estilos = {
  // Contenedores principales
  contenedor: {
    minHeight: '100vh',
    backgroundColor: colores.fondo,
    width: '100%'
  },
  
  // Header/Navbar
  encabezado: {
    backgroundColor: 'rgba(10, 10, 20, 0.85)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    paddingTop: '25px',
    paddingBottom: '15px',
    borderBottom: '1px solid rgba(255, 107, 139, 0.2)',
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000
  },
  
  contenidoEncabezado: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: '8%',
    maxWidth: '1400px',
    margin: '0 auto'
  },
  
  logo: {
    fontSize: '28px',
    fontWeight: '900',
    color: colores.primario,
    fontStyle: 'italic',
    textShadow: '0 0 10px rgba(255, 107, 139, 0.5)',
    cursor: 'pointer'
  },
  
  iniciales: {
    fontSize: '14px',
    color: colores.acento,
    fontWeight: '300',
    letterSpacing: '2px',
    marginLeft: '5px',
    cursor: 'pointer'
  },
  
  contenedorNavegacion: {
    display: 'flex',
    flexDirection: 'row',
    gap: '20px',
    alignItems: 'center'
  },
  
  botonNavegacion: {
    padding: '6px 15px',
    position: 'relative',
    cursor: 'pointer'
  },
  
  indicadorActivo: {
    position: 'absolute',
    bottom: '-5px',
    left: '15%',
    right: '15%',
    height: '2px',
    backgroundColor: colores.primario,
    borderRadius: '1px'
  },
  
  textoNavegacion: {
    color: colores.texto,
    fontWeight: '400',
    fontSize: '14px',
    letterSpacing: '0.5px',
    transition: 'color 0.3s ease'
  },
  
  // Hero Section
  seccionHero: {
    minHeight: '95vh',
    paddingTop: '120px',
    paddingHorizontal: '8%',
    position: 'relative',
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  
  patronFondo: {
    position: 'absolute',
    top: '-100px',
    right: '-100px',
    width: '400px',
    height: '400px',
    backgroundColor: colores.primario,
    opacity: 0.05,
    borderRadius: '200px',
    transform: 'rotate(45deg)'
  },
  
  patronFondo2: {
    position: 'absolute',
    bottom: '-150px',
    left: '-100px',
    width: '300px',
    height: '300px',
    backgroundColor: colores.acento,
    opacity: 0.03,
    borderRadius: '150px',
    transform: 'rotate(-30deg)'
  },
  
  contenedorHero: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '60px',
    maxWidth: '1400px',
    width: '100%'
  },
  
  columnaIzquierda: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start'
  },
  
  etiquetaSaludo: {
    fontSize: '14px',
    color: colores.primario,
    fontWeight: '600',
    letterSpacing: '3px',
    marginBottom: '15px',
    textTransform: 'uppercase'
  },
  
  nombre: {
    fontSize: '62px',
    fontWeight: '900',
    color: colores.texto,
    lineHeight: '70px',
    marginBottom: '15px',
    letterSpacing: '-1px'
  },
  
  nombreGradiente: {
    background: `linear-gradient(45deg, ${colores.primario}, ${colores.acento})`,
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent',
    display: 'inline-block'
  },
  
  titulo: {
    fontSize: '24px',
    color: colores.textoSecundario,
    fontWeight: '300',
    marginBottom: '30px',
    lineHeight: '32px',
    maxWidth: '500px'
  },
  
  contenedorBotones: {
    display: 'flex',
    flexDirection: 'row',
    gap: '15px',
    flexWrap: 'wrap'
  },
  
  botonPrimario: {
    backgroundColor: 'transparent',
    padding: '14px 28px',
    borderRadius: '8px',
    border: `2px solid ${colores.primario}`,
    position: 'relative',
    overflow: 'hidden',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    '&:hover': {
      backgroundColor: 'rgba(255, 107, 139, 0.1)'
    }
  },
  
  textoBoton: {
    color: colores.texto,
    fontWeight: '600',
    fontSize: '14px',
    letterSpacing: '1px',
    position: 'relative',
    zIndex: 1
  },
  
  columnaDerecha: {
    flex: '0.8',
    display: 'flex',
    alignItems: 'center',
    position: 'relative'
  },
  
  marcoImagen: {
    width: '380px',
    height: '380px',
    borderRadius: '20px',
    border: '1px solid rgba(255, 107, 139, 0.3)',
    padding: '10px',
    transform: 'rotate(5deg)',
    backgroundColor: 'rgba(26, 26, 46, 0.5)'
  },
  
  imagenPerfil: {
    width: '100%',
    height: '100%',
    borderRadius: '12px',
    border: `2px solid ${colores.acento}`,
    objectFit: 'cover'
  },
  
  badgeExperiencia: {
    position: 'absolute',
    bottom: '-20px',
    right: '-20px',
    backgroundColor: colores.acento,
    padding: '10px 20px',
    borderRadius: '20px',
    transform: 'rotate(-5deg)',
    boxShadow: `0 5px 10px rgba(0, 201, 183, 0.3)`
  },
  
  textoBadge: {
    color: colores.fondo,
    fontWeight: '800',
    fontSize: '12px'
  },
  
  // Habilidades Section
  seccionHabilidades: {
    paddingHorizontal: '8%',
    marginTop: '100px',
    position: 'relative',
    maxWidth: '1400px',
    width: '100%',
    margin: '100px auto 0'
  },
  
  tituloSeccion: {
    fontSize: '48px',
    fontWeight: '800',
    color: colores.texto,
    marginBottom: '40px',
    transform: 'rotate(-1deg)',
    alignSelf: 'flex-start',
    paddingLeft: '20px',
    borderLeft: `4px solid ${colores.primario}`
  },
  
  gridHabilidades: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: '20px',
    justifyContent: 'center'
  },
  
  tarjetaHabilidad: {
    backgroundColor: colores.tarjeta,
    width: 'calc(33.333% - 14px)',
    minHeight: '180px',
    padding: '25px',
    borderRadius: '12px',
    border: `1px solid ${colores.borde}`,
    position: 'relative',
    overflow: 'hidden',
    transition: 'transform 0.3s ease',
    '&:hover': {
      transform: 'translateY(-5px)'
    }
  },
  
  tarjetaHabilidadDestacada: {
    backgroundColor: 'rgba(255, 107, 139, 0.1)',
    borderColor: colores.primario,
    transform: 'translateY(-10px)'
  },
  
  numeroHabilidad: {
    position: 'absolute',
    top: '15px',
    right: '15px',
    fontSize: '48px',
    fontWeight: '900',
    color: 'rgba(255, 255, 255, 0.03)'
  },
  
  iconoHabilidad: {
    fontSize: '32px',
    marginBottom: '15px'
  },
  
  tituloHabilidad: {
    fontSize: '18px',
    fontWeight: '700',
    color: colores.texto,
    marginBottom: '8px'
  },
  
  descripcionHabilidad: {
    fontSize: '12px',
    color: colores.textoSecundario,
    lineHeight: '18px'
  },
  
  // Tecnologías Section
  seccionTecnologias: {
    paddingHorizontal: '8%',
    marginTop: '100px',
    maxWidth: '1400px',
    width: '100%',
    margin: '100px auto 0'
  },
  
  collageTecnologias: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: '15px',
    justifyContent: 'center'
  },
  
  itemCollage: {
    backgroundColor: colores.tarjeta,
    padding: '15px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid transparent',
    width: '110px',
    height: '110px',
    transition: 'all 0.3s ease',
    '&:hover': {
      borderColor: colores.acento,
      transform: 'scale(1.05)'
    }
  },
  
  logoTecnologia: {
    width: '40px',
    height: '40px',
    objectFit: 'contain'
  },
  
  nombreTecnologia: {
    fontSize: '10px',
    color: colores.texto,
    marginTop: '8px',
    textAlign: 'center'
  },
  
  // Contacto Section
  seccionContacto: {
    backgroundColor: 'rgba(255, 107, 139, 0.03)',
    marginTop: '100px',
    padding: '60px 8%',
    borderTop: '1px solid rgba(255, 107, 139, 0.1)',
    position: 'relative',
    overflow: 'hidden'
  },
  
  contenidoContacto: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '40px',
    maxWidth: '1400px',
    margin: '0 auto'
  },
  
  textoContacto: {
    flex: 1
  },
  
  tituloContacto: {
    fontSize: '42px',
    fontWeight: '900',
    color: colores.texto,
    marginBottom: '20px',
    lineHeight: '50px'
  },
  
  subtituloContacto: {
    fontSize: '18px',
    color: colores.textoSecundario,
    lineHeight: '28px',
    maxWidth: '400px'
  },
  
  botonesContacto: {
    display: 'flex',
    flexDirection: 'row',
    gap: '15px',
    marginTop: '30px',
    flexWrap: 'wrap'
  },
  
  botonContactoPrimario: {
    backgroundColor: colores.primario,
    padding: '15px 30px',
    borderRadius: '8px',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '10px',
    boxShadow: '0 5px 15px rgba(255, 107, 139, 0.3)',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 20px rgba(255, 107, 139, 0.4)'
    }
  },
  
  botonContactoSecundario: {
    backgroundColor: 'transparent',
    padding: '15px 30px',
    borderRadius: '8px',
    border: `1px solid ${colores.primario}`,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '10px',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    '&:hover': {
      backgroundColor: 'rgba(255, 107, 139, 0.1)'
    }
  },
  
  textoBotonContacto: {
    color: colores.texto,
    fontWeight: '600',
    fontSize: '14px',
    letterSpacing: '0.5px'
  },
  
  codigoContacto: {
    flex: '0.6',
    backgroundColor: 'rgba(26, 26, 46, 0.5)',
    padding: '30px',
    borderRadius: '12px',
    border: `1px solid ${colores.borde}`,
    maxWidth: '400px',
    fontFamily: "'Courier New', monospace"
  },
  
  lineaCodigo: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: '10px'
  },
  
  numeroLinea: {
    color: colores.textoSecundario,
    marginRight: '15px',
    fontSize: '12px',
    width: '20px',
    fontFamily: 'inherit'
  },
  
  codigo: {
    color: colores.acento,
    fontSize: '12px',
    fontFamily: 'inherit'
  },
  
  variableCodigo: {
    color: colores.primario
  },
  
  stringCodigo: {
    color: colores.exito
  },
  
  // Footer
  piePagina: {
    backgroundColor: colores.fondoClaro,
    padding: '30px',
    display: 'flex',
    alignItems: 'center',
    borderTop: `1px solid ${colores.borde}`,
    marginTop: '50px'
  },
  
  textoPie: {
    color: colores.textoSecundario,
    fontSize: '12px',
    textAlign: 'center'
  },
  
  // Responsive Styles
  '@media (max-width: 1200px)': {
    contenedorHero: {
      gap: '40px'
    },
    marcoImagen: {
      width: '320px',
      height: '320px'
    },
    tarjetaHabilidad: {
      width: 'calc(50% - 10px)'
    }
  },
  
  '@media (max-width: 992px)': {
    contenidoEncabezado: {
      paddingHorizontal: '5%'
    },
    seccionHero: {
      paddingHorizontal: '5%'
    },
    contenedorHero: {
      flexDirection: 'column',
      textAlign: 'center'
    },
    columnaIzquierda: {
      alignItems: 'center'
    },
    titulo: {
      textAlign: 'center'
    },
    contenidoContacto: {
      flexDirection: 'column'
    },
    codigoContacto: {
      maxWidth: '100%'
    }
  },
  
  '@media (max-width: 768px)': {
    nombre: {
      fontSize: '42px',
      lineHeight: '50px'
    },
    titulo: {
      fontSize: '18px'
    },
    marcoImagen: {
      width: '280px',
      height: '280px'
    },
    tarjetaHabilidad: {
      width: '100%'
    },
    itemCollage: {
      width: '85px',
      height: '85px'
    },
    logoTecnologia: {
      width: '30px',
      height: '30px'
    },
    contenedorNavegacion: {
      display: 'none'
    }
  }
};