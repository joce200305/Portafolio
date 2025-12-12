import { colores } from './PortafolioStyles';

export const estilosContacto = {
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
    padding: '25px 0 15px',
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
    padding: '0 8%',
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
    cursor: 'pointer',
    textDecoration: 'none'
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
  
  contenidoScroll: {
    paddingTop: '120px',
    width: '100%'
  },
  
  seccionHero: {
    padding: '40px 8%',
    minHeight: '40vh',
    position: 'relative',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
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
  
  tituloPagina: {
    fontSize: '62px',
    fontWeight: '900',
    color: colores.texto,
    lineHeight: '70px',
    marginBottom: '20px',
    letterSpacing: '-1px'
  },
  
  subtituloPagina: {
    fontSize: '24px',
    color: colores.textoSecundario,
    fontWeight: '300',
    maxWidth: '600px',
    lineHeight: '32px'
  },
  
  seccion: {
    padding: '40px 8%',
    marginTop: '20px'
  },
  
  tituloSeccion: {
    fontSize: '42px',
    fontWeight: '800',
    color: colores.texto,
    marginBottom: '40px',
    paddingLeft: '20px',
    borderLeft: `4px solid ${colores.primario}`
  },
  
  gridContacto: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: '20px',
    marginBottom: '40px'
  },
  
  tarjetaContacto: {
    flex: '1 1 calc(25% - 15px)',
    minWidth: '200px',
    backgroundColor: colores.tarjeta,
    padding: '25px',
    borderRadius: '16px',
    border: `1px solid ${colores.borde}`,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    transition: 'all 0.3s ease',
    cursor: 'pointer'
  },
  
  iconoContacto: {
    fontSize: '40px',
    marginBottom: '15px'
  },
  
  tipoContacto: {
    fontSize: '18px',
    fontWeight: '700',
    color: colores.texto,
    marginBottom: '10px'
  },
  
  valorContacto: {
    fontSize: '14px',
    color: colores.textoSecundario,
    textAlign: 'center',
    lineHeight: '20px',
    wordBreak: 'break-all'
  },
  
  contenedorAcciones: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: '20px',
    marginBottom: '40px',
    justifyContent: 'center'
  },
  
  botonAccion: {
    flex: '1 1 calc(33.333% - 20px)',
    minWidth: '200px',
    backgroundColor: colores.tarjeta,
    padding: '20px',
    borderRadius: '16px',
    border: `1px solid ${colores.borde}`,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '15px',
    transition: 'all 0.3s ease',
    cursor: 'pointer'
  },
  
  iconoAccion: {
    fontSize: '30px'
  },
  
  textoAccion: {
    fontSize: '16px',
    fontWeight: '600',
    color: colores.texto
  },
  
  gridProyectos: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: '20px',
    marginBottom: '40px'
  },
  
  tarjetaProyecto: {
    flex: '1 1 calc(50% - 20px)',
    minWidth: '300px',
    backgroundColor: colores.tarjeta,
    padding: '30px',
    borderRadius: '16px',
    border: `1px solid ${colores.borde}`,
    display: 'flex',
    flexDirection: 'column',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    textDecoration: 'none'
  },
  
  iconoProyecto: {
    fontSize: '30px',
    marginBottom: '15px'
  },
  
  nombreProyecto: {
    fontSize: '18px',
    fontWeight: '700',
    color: colores.texto,
    marginBottom: '10px'
  },
  
  descProyecto: {
    fontSize: '14px',
    color: colores.textoSecundario,
    lineHeight: '20px'
  },
  
  codigoContacto: {
    backgroundColor: 'rgba(26, 26, 46, 0.5)',
    padding: '30px',
    borderRadius: '16px',
    border: `1px solid ${colores.borde}`,
    marginTop: '60px',
    fontFamily: "'Courier New', monospace",
    overflowX: 'auto'
  },
  
  lineaCodigo: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: '10px',
    whiteSpace: 'nowrap'
  },
  
  numeroLinea: {
    color: colores.textoSecundario,
    marginRight: '20px',
    fontSize: '14px',
    width: '30px',
    fontFamily: 'inherit',
    textAlign: 'right',
    userSelect: 'none'
  },
  
  codigo: {
    color: colores.acento,
    fontSize: '14px',
    fontFamily: 'inherit'
  },
  
  variableCodigo: {
    color: colores.primario,
    fontWeight: 'bold'
  },
  
  stringCodigo: {
    color: colores.exito
  },
  
  booleanCodigo: {
    color: '#f78c6c',
    fontWeight: 'bold'
  },
  
  infoAdicional: {
    backgroundColor: 'rgba(255, 107, 139, 0.05)',
    padding: '40px',
    borderRadius: '20px',
    border: '1px solid rgba(255, 107, 139, 0.2)',
    marginTop: '60px',
    marginBottom: '40px',
    display: 'flex',
    flexDirection: 'column'
  },
  
  tituloInfo: {
    fontSize: '28px',
    fontWeight: '800',
    color: colores.texto,
    marginBottom: '20px'
  },
  
  textoInfo: {
    fontSize: '16px',
    color: colores.textoSecundario,
    lineHeight: '28px',
    whiteSpace: 'pre-line',
    marginBottom: '30px'
  },
  
  botonVerMas: {
    backgroundColor: 'transparent',
    padding: '12px 30px',
    borderRadius: '12px',
    border: `2px solid ${colores.primario}`,
    fontSize: '14px',
    fontWeight: '600',
    letterSpacing: '1px',
    color: colores.primario,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    textAlign: 'center',
    textDecoration: 'none',
    alignSelf: 'flex-start'
  },
  
  textoBotonVerMas: {
    color: colores.primario,
    fontSize: '14px',
    fontWeight: '600',
    letterSpacing: '1px'
  },
  
  piePagina: {
    backgroundColor: colores.fondoClaro,
    padding: '30px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderTop: `1px solid ${colores.borde}`,
    marginTop: '40px',
    width: '100%'
  },
  
  textoPie: {
    color: colores.textoSecundario,
    fontSize: '12px',
    textAlign: 'center'
  },
  
  '@media (max-width: 1024px)': {
    tarjetaContacto: {
      flex: '1 1 calc(50% - 20px)'
    },
    botonAccion: {
      flex: '1 1 calc(50% - 20px)'
    }
  },
  
  '@media (max-width: 768px)': {
    contenidoEncabezado: {
      flexDirection: 'column',
      gap: '15px',
      padding: '0 5%'
    },
    contenedorNavegacion: {
      gap: '10px',
      flexWrap: 'wrap',
      justifyContent: 'center'
    },
    tituloPagina: {
      fontSize: '48px',
      lineHeight: '56px'
    },
    subtituloPagina: {
      fontSize: '20px',
      lineHeight: '28px'
    },
    tituloSeccion: {
      fontSize: '32px'
    },
    seccionHero: {
      padding: '40px 5%'
    },
    seccion: {
      padding: '40px 5%'
    },
    tarjetaContacto: {
      flex: '1 1 100%'
    },
    botonAccion: {
      flex: '1 1 100%'
    },
    tarjetaProyecto: {
      flex: '1 1 100%'
    },
    codigoContacto: {
      padding: '20px'
    }
  },
  
  '@media (max-width: 480px)': {
    contenedorNavegacion: {
      flexDirection: 'column',
      gap: '5px'
    },
    iniciales: {
      fontSize: '12px'
    },
    tituloPagina: {
      fontSize: '36px',
      lineHeight: '44px'
    },
    subtituloPagina: {
      fontSize: '18px',
      lineHeight: '26px'
    },
    tituloSeccion: {
      fontSize: '28px'
    },
    infoAdicional: {
      padding: '25px'
    }
  }
};