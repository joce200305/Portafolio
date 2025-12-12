import { colores } from './PortafolioStyles';

export const estilosHabilidades = {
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
  
  tarjetaCategoria: {
    backgroundColor: colores.tarjeta,
    borderRadius: '15px',
    padding: '30px',
    marginBottom: '20px',
    border: `1px solid ${colores.borde}`,
    boxShadow: '0 5px 15px rgba(0, 0, 0, 0.3)'
  },
  
  tituloCategoria: {
    fontSize: '24px',
    fontWeight: '800',
    color: colores.texto,
    marginBottom: '20px',
    paddingLeft: '15px',
    borderLeft: `4px solid ${colores.acento}`
  },
  
  itemHabilidad: {
    marginBottom: '20px',
    paddingBottom: '20px',
    borderBottom: `1px solid ${colores.borde}`
  },
  
  encabezadoHabilidad: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '8px'
  },
  
  nombreHabilidad: {
    fontSize: '18px',
    fontWeight: '600',
    color: colores.texto
  },
  
  porcentajeHabilidad: {
    fontSize: '16px',
    color: colores.acento,
    fontWeight: 'bold'
  },
  
  barraProgreso: {
    height: '8px',
    backgroundColor: colores.borde,
    borderRadius: '4px',
    overflow: 'hidden'
  },
  
  nivelProgreso: {
    height: '100%',
    borderRadius: '4px'
  },
  
  leyenda: {
    backgroundColor: colores.tarjeta,
    borderRadius: '15px',
    padding: '30px',
    border: `1px solid ${colores.borde}`,
    marginTop: '20px'
  },
  
  tituloLeyenda: {
    fontSize: '20px',
    fontWeight: '700',
    color: colores.texto,
    marginBottom: '15px'
  },
  
  contenedorLeyenda: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
  },
  
  itemLeyenda: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center'
  },
  
  colorLeyenda: {
    width: '20px',
    height: '8px',
    borderRadius: '4px',
    marginRight: '10px'
  },
  
  textoLeyenda: {
    color: colores.textoSecundario,
    fontSize: '14px'
  },
  
  gridHabilidades: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: '15px',
    justifyContent: 'center',
    marginTop: '10px'
  },
  
  tarjetaHabilidadMini: {
    backgroundColor: colores.tarjeta,
    border: `1px solid ${colores.borde}`,
    borderRadius: '12px',
    padding: '20px',
    width: '150px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'column'
  },
  
  iconoHabilidad: {
    fontSize: '32px',
    marginBottom: '10px'
  },
  
  nombreHabilidadMini: {
    fontSize: '14px',
    color: colores.texto,
    fontWeight: '600',
    textAlign: 'center'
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
    contenido: {
      padding: '140px 5% 50px'
    },
    tarjetaCategoria: {
      padding: '20px'
    },
    tituloCategoria: {
      fontSize: '20px'
    },
    nombreHabilidad: {
      fontSize: '16px'
    },
    tarjetaHabilidadMini: {
      width: '130px',
      padding: '15px'
    },
    gridHabilidades: {
      gap: '10px'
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
    tarjetaCategoria: {
      padding: '15px'
    },
    tituloCategoria: {
      fontSize: '18px'
    },
    tarjetaHabilidadMini: {
      width: 'calc(50% - 10px)',
      padding: '12px'
    },
    gridHabilidades: {
      justifyContent: 'space-between'
    }
  }
};