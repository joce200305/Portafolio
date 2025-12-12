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
  contenedor: {
    minHeight: '100vh',
    backgroundColor: colores.fondo,
    width: '100%',
    overflowX: 'hidden'
  },
  
  encabezado: {
    backgroundColor: 'rgba(10, 10, 20, 0.95)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    padding: '20px 5%',
    borderBottom: '1px solid rgba(255, 107, 139, 0.2)',
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    width: '100%'
  },
  
  contenidoEncabezado: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    maxWidth: '1400px',
    margin: '0 auto',
    width: '100%'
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
    cursor: 'pointer',
    display: 'none'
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
  
  seccionHero: {
    minHeight: '95vh',
    paddingTop: '120px',
    padding: '120px 5% 60px',
    position: 'relative',
    overflow: 'hidden',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%'
  },
  
  patronFondo: {
    position: 'absolute',
    top: '-100px',
    right: '-100px',
    width: '300px',
    height: '300px',
    backgroundColor: colores.primario,
    opacity: 0.05,
    borderRadius: '200px',
    transform: 'rotate(45deg)'
  },
  
  patronFondo2: {
    position: 'absolute',
    bottom: '-150px',
    left: '-100px',
    width: '250px',
    height: '250px',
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
    gap: '40px',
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
    cursor: 'pointer'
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
    justifyContent: 'center',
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
  
  seccionHabilidades: {
    padding: '0 5%',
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
    transition: 'transform 0.3s ease'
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
  
  seccionTecnologias: {
    padding: '0 5%',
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
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid transparent',
    width: '110px',
    height: '110px',
    transition: 'all 0.3s ease'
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
  
  seccionContacto: {
    backgroundColor: 'rgba(255, 107, 139, 0.03)',
    marginTop: '100px',
    padding: '60px 5%',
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
    justifyContent: 'center',
    gap: '10px',
    boxShadow: '0 5px 15px rgba(255, 107, 139, 0.3)',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    border: 'none'
  },
  
  botonContactoSecundario: {
    backgroundColor: 'transparent',
    padding: '15px 30px',
    borderRadius: '8px',
    border: `1px solid ${colores.primario}`,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    transition: 'all 0.3s ease',
    cursor: 'pointer'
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
  
  piePagina: {
    backgroundColor: colores.fondoClaro,
    padding: '30px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderTop: `1px solid ${colores.borde}`,
    width: '100%'
  },
  
  textoPie: {
    color: colores.textoSecundario,
    fontSize: '12px',
    textAlign: 'center'
  },

  botonHamburguesa: {
    display: 'none',
    background: 'none',
    border: 'none',
    color: colores.texto,
    fontSize: '24px',
    cursor: 'pointer',
    padding: '5px',
    zIndex: 1001
  },

  '@media (max-width: 1024px)': {
    iniciales: {
      display: 'block'
    },
    contenedorHero: {
      flexDirection: 'column',
      gap: '40px'
    },
    tarjetaHabilidad: {
      width: 'calc(50% - 10px)'
    },
    contenidoContacto: {
      flexDirection: 'column'
    },
    codigoContacto: {
      maxWidth: '100%',
      width: '100%'
    },
    marcoImagen: {
      width: '320px',
      height: '320px'
    },
    seccionHero: {
      paddingTop: '140px'
    }
  },

  '@media (max-width: 768px)': {
    encabezado: {
      padding: '15px 5%'
    },
    contenedorNavegacion: {
      display: 'none'
    },
    botonHamburguesa: {
      display: 'block'
    },
    iniciales: {
      fontSize: '12px',
      marginLeft: '8px'
    },
    seccionHero: {
      padding: '100px 5% 40px',
      minHeight: 'auto'
    },
    nombre: {
      fontSize: '42px',
      lineHeight: '48px'
    },
    titulo: {
      fontSize: '18px',
      lineHeight: '26px',
      maxWidth: '100%'
    },
    tarjetaHabilidad: {
      width: '100%'
    },
    collageTecnologias: {
      gap: '12px'
    },
    itemCollage: {
      width: 'calc(33.333% - 8px)',
      height: '100px',
      padding: '12px'
    },
    logoTecnologia: {
      width: '32px',
      height: '32px'
    },
    marcoImagen: {
      width: '280px',
      height: '280px',
      transform: 'rotate(2deg)'
    },
    tituloSeccion: {
      fontSize: '32px',
      marginBottom: '30px'
    },
    tituloContacto: {
      fontSize: '28px',
      lineHeight: '36px'
    },
    subtituloContacto: {
      fontSize: '16px'
    },
    contenedorBotones: {
      flexDirection: 'column',
      width: '100%'
    },
    botonPrimario: {
      width: '100%',
      textAlign: 'center'
    },
    patronFondo: {
      width: '200px',
      height: '200px',
      right: '-50px'
    },
    patronFondo2: {
      width: '180px',
      height: '180px',
      left: '-50px'
    }
  },

  '@media (max-width: 480px)': {
    nombre: {
      fontSize: '36px',
      lineHeight: '42px'
    },
    titulo: {
      fontSize: '16px',
      lineHeight: '24px'
    },
    marcoImagen: {
      width: '240px',
      height: '240px'
    },
    itemCollage: {
      width: 'calc(50% - 6px)',
      height: '90px'
    },
    logoTecnologia: {
      width: '28px',
      height: '28px'
    },
    nombreTecnologia: {
      fontSize: '9px'
    },
    botonesContacto: {
      flexDirection: 'column'
    },
    botonContactoPrimario: {
      width: '100%'
    },
    botonContactoSecundario: {
      width: '100%'
    },
    codigoContacto: {
      padding: '20px',
      fontSize: '11px'
    },
    tituloSeccion: {
      fontSize: '28px'
    },
    tituloContacto: {
      fontSize: '24px',
      lineHeight: '32px'
    },
    seccionHabilidades: {
      marginTop: '60px'
    },
    seccionTecnologias: {
      marginTop: '60px'
    },
    seccionContacto: {
      marginTop: '60px',
      padding: '40px 5%'
    }
  }
};