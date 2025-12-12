import { colores } from './PortafolioStyles';

export const estilosSobreMi = {
  contenedor: {
    minHeight: '100vh',
    backgroundColor: colores.fondo,
    width: '100%'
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
  
  logoLink: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    textDecoration: 'none'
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
  
  contenido: {
    padding: '130px 8% 50px',
    maxWidth: '1200px',
    margin: '0 auto'
  },
  
  tarjeta: {
    backgroundColor: colores.tarjeta,
    borderRadius: '15px',
    padding: '30px',
    marginBottom: '20px',
    border: `1px solid ${colores.borde}`,
    boxShadow: '0 5px 15px rgba(0, 0, 0, 0.3)'
  },
  
  tituloSeccion: {
    fontSize: '28px',
    fontWeight: '800',
    color: colores.texto,
    marginBottom: '20px',
    paddingLeft: '15px',
    borderLeft: `4px solid ${colores.primario}`
  },
  
  historia: {
    fontSize: '16px',
    color: colores.textoSecundario,
    lineHeight: '28px',
    marginBottom: '15px'
  },
  
  gridHabilidades: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: '10px',
    marginTop: '10px'
  },
  
  habilidadTag: {
    backgroundColor: 'rgba(255, 107, 139, 0.1)',
    border: `1px solid ${colores.primario}`,
    padding: '8px 15px',
    borderRadius: '20px',
    marginBottom: '10px'
  },
  
  textoHabilidad: {
    color: colores.texto,
    fontWeight: '600',
    fontSize: '14px'
  },
  
  itemLista: {
    marginBottom: '25px',
    paddingBottom: '20px',
    borderBottom: `1px solid ${colores.borde}`
  },
  
  tituloItem: {
    fontSize: '20px',
    fontWeight: '700',
    color: colores.texto,
    marginBottom: '5px'
  },
  
  subtituloItem: {
    fontSize: '16px',
    color: colores.acento,
    marginBottom: '8px'
  },
  
  periodo: {
    fontSize: '14px',
    color: colores.textoSecundario,
    fontStyle: 'italic',
    marginBottom: '10px'
  },
  
  descripcionItem: {
    fontSize: '14px',
    color: colores.textoSecundario,
    lineHeight: '22px'
  },
  
  seccionCTA: {
    backgroundColor: 'rgba(255, 107, 139, 0.1)',
    border: `1px solid ${colores.primario}`,
    borderRadius: '15px',
    padding: '40px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '30px',
    textAlign: 'center'
  },
  
  textoCTA: {
    fontSize: '22px',
    color: colores.texto,
    fontWeight: '700',
    marginBottom: '20px'
  },
  
  botonCTA: {
    backgroundColor: colores.primario,
    padding: '15px 30px',
    borderRadius: '25px',
    boxShadow: '0 5px 15px rgba(255, 107, 139, 0.3)',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    border: 'none'
  },
  
  textoBotonCTA: {
    color: colores.texto,
    fontWeight: 'bold',
    fontSize: '16px',
    letterSpacing: '1px'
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
    botonNavegacion: {
      padding: '6px 10px'
    },
    contenido: {
      padding: '140px 5% 50px'
    },
    tarjeta: {
      padding: '20px'
    },
    tituloSeccion: {
      fontSize: '24px'
    },
    historia: {
      fontSize: '14px',
      lineHeight: '24px'
    },
    gridHabilidades: {
      justifyContent: 'center'
    },
    seccionCTA: {
      padding: '30px 20px'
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
    contenido: {
      padding: '160px 4% 30px'
    },
    tarjeta: {
      padding: '15px'
    },
    tituloSeccion: {
      fontSize: '20px'
    }
  }
};