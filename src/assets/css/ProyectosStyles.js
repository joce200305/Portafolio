import { colores } from './PortafolioStyles';

export const estilosProyectos = {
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
    padding: '20px 0',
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
    margin: '0 auto',
    height: '60px'
  },
  
  logoContainer: {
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
    padding: '8px 15px',
    position: 'relative',
    cursor: 'pointer',
    textDecoration: 'none',
    display: 'block'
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
  
  encabezadoPagina: {
    padding: '120px 8% 40px',
    position: 'relative',
    overflow: 'hidden',
    minHeight: '40vh',
    marginTop: '60px'
  },
  
  tituloPagina: {
    fontSize: '62px',
    fontWeight: '900',
    color: colores.texto,
    lineHeight: '70px',
    marginBottom: '15px',
    letterSpacing: '-1px'
  },
  
  subtituloPagina: {
    fontSize: '20px',
    color: colores.textoSecundario,
    fontWeight: '300',
    maxWidth: '600px',
    lineHeight: '28px'
  },
  
  contadorProyectos: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: '40px',
    padding: '20px',
    backgroundColor: 'rgba(26, 26, 46, 0.3)',
    borderRadius: '12px',
    border: '1px solid rgba(255, 107, 139, 0.2)'
  },
  
  numeroContador: {
    fontSize: '48px',
    fontWeight: '900',
    color: colores.acento,
    marginRight: '20px',
    textShadow: '0 0 10px rgba(0, 201, 183, 0.3)'
  },
  
  textoContador: {
    fontSize: '16px',
    color: colores.textoSecundario,
    flex: 1
  },
  
  seccion: {
    padding: '40px 8%',
    marginTop: '20px'
  },
  
  tituloSeccion: {
    fontSize: '42px',
    fontWeight: '800',
    color: colores.texto,
    marginBottom: '30px',
    paddingLeft: '20px',
    borderLeft: `4px solid ${colores.primario}`
  },
  
  contenedorCategorias: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: '12px',
    marginBottom: '40px'
  },
  
  categoria: {
    padding: '12px 24px',
    borderRadius: '25px',
    backgroundColor: 'rgba(26, 26, 46, 0.5)',
    border: `1px solid ${colores.borde}`,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    fontSize: '14px',
    color: colores.texto,
    fontWeight: '500',
    letterSpacing: '0.5px'
  },
  
  categoriaActiva: {
    backgroundColor: colores.primario,
    borderColor: colores.primario,
    boxShadow: '0 5px 10px rgba(255, 107, 139, 0.3)',
    color: colores.fondo,
    fontWeight: '700'
  },
  
  gridProyectos: {
    display: 'flex',
    flexDirection: 'column',
    gap: '30px',
    width: '100%'
  },
  
  tarjetaProyecto: {
    borderRadius: '16px',
    overflow: 'hidden',
    border: `1px solid ${colores.borde}`,
    backgroundColor: colores.tarjeta,
    position: 'relative',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    width: '100%'
  },
  
  imagenProyecto: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
    flexShrink: 0
  },
  
  overlayImagen: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '200px',
    backgroundColor: 'rgba(10, 10, 20, 0.7)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0,
    transition: 'opacity 0.3s ease'
  },
  
  overlayImagenVisible: {
    opacity: 1
  },
  
  iconoOverlay: {
    fontSize: '40px',
    color: colores.texto
  },
  
  contenidoTarjeta: {
    padding: '25px',
    flex: 1,
    display: 'flex',
    flexDirection: 'column'
  },
  
  tituloProyecto: {
    fontSize: '22px',
    fontWeight: '700',
    color: colores.texto,
    marginBottom: '12px',
    lineHeight: '1.3'
  },
  
  descripcionProyecto: {
    fontSize: '14px',
    color: colores.textoSecundario,
    lineHeight: '22px',
    marginBottom: '20px',
    flex: 1
  },
  
  contenedorTecnologias: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: '8px',
    marginBottom: '25px'
  },
  
  tecnologia: {
    backgroundColor: 'rgba(74, 109, 229, 0.15)',
    padding: '6px 12px',
    borderRadius: '12px',
    border: '1px solid rgba(74, 109, 229, 0.3)',
    flexShrink: 0
  },
  
  textoTecnologia: {
    fontSize: '12px',
    color: colores.secundario,
    fontWeight: '500'
  },
  
  contenedorBotones: {
    display: 'flex',
    flexDirection: 'row',
    gap: '12px',
    width: '100%'
  },
  
  botonAccion: {
    flex: 1,
    padding: '12px 8px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    backgroundColor: 'transparent',
    minWidth: '0'
  },
  
  botonCodigo: {
    backgroundColor: 'rgba(255, 107, 139, 0.1)',
    borderColor: colores.primario
  },
  
  botonDemo: {
    backgroundColor: 'rgba(74, 109, 229, 0.1)',
    borderColor: colores.secundario
  },
  
  botonGaleria: {
    backgroundColor: 'rgba(0, 201, 183, 0.1)',
    borderColor: colores.acento
  },
  
  textoBotonAccion: {
    fontSize: '13px',
    fontWeight: '600',
    color: colores.texto,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    textAlign: 'center'
  },
  
  botonPrimario: {
    backgroundColor: 'transparent',
    padding: '16px 32px',
    borderRadius: '8px',
    border: `2px solid ${colores.primario}`,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    display: 'block',
    margin: '20px auto 0'
  },
  
  textoBotonPrimario: {
    color: colores.texto,
    fontWeight: '600',
    fontSize: '14px',
    letterSpacing: '1px'
  },
  
  modalFondo: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(10, 10, 20, 0.97)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '40px',
    zIndex: 9999
  },
  
  modalContenido: {
    width: '85%',
    maxHeight: '85%',
    backgroundColor: colores.tarjeta,
    borderRadius: '20px',
    border: `1px solid ${colores.borde}`,
    overflow: 'hidden',
    boxShadow: '0 10px 20px rgba(255, 107, 139, 0.3)'
  },
  
  modalHeader: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '25px',
    borderBottom: `1px solid ${colores.borde}`,
    backgroundColor: 'rgba(10, 10, 20, 0.5)'
  },
  
  modalTitulo: {
    fontSize: '24px',
    fontWeight: '700',
    color: colores.texto,
    flex: 1
  },
  
  botonCerrar: {
    width: '40px',
    height: '40px',
    borderRadius: '20px',
    backgroundColor: colores.primario,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: `2px solid ${colores.fondo}`,
    cursor: 'pointer'
  },
  
  textoBotonCerrar: {
    color: colores.fondo,
    fontSize: '20px',
    fontWeight: 'bold'
  },
  
  listaImagenes: {
    padding: '25px',
    maxHeight: 'calc(85vh - 120px)',
    overflowY: 'auto'
  },
  
  imagenModal: {
    width: '100%',
    height: '350px',
    borderRadius: '12px',
    marginBottom: '20px',
    objectFit: 'contain',
    backgroundColor: 'rgba(20, 20, 34, 0.5)',
    border: `1px solid ${colores.borde}`
  },
  
  piePagina: {
    backgroundColor: colores.fondoClaro,
    padding: '30px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderTop: `1px solid ${colores.borde}`,
    marginTop: '80px',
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
    padding: '5px'
  },

  botonCerrarMenu: {
    position: 'absolute',
    top: '20px',
    right: '20px',
    background: 'none',
    border: 'none',
    color: colores.texto,
    fontSize: '24px',
    cursor: 'pointer',
    zIndex: 10001
  },

  menuOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(10, 10, 20, 0.98)',
    zIndex: 9998,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },

  menuContenido: {
    backgroundColor: colores.tarjeta,
    borderRadius: '12px',
    padding: '40px 30px',
    border: `1px solid ${colores.borde}`,
    width: '90%',
    maxWidth: '400px',
    position: 'relative'
  },

  menuItem: {
    display: 'block',
    padding: '15px 0',
    borderBottom: '1px solid rgba(255, 107, 139, 0.1)',
    textDecoration: 'none',
    textAlign: 'center'
  },

  menuItemTexto: {
    color: colores.texto,
    fontSize: '18px',
    fontWeight: '500',
    transition: 'color 0.3s ease'
  },

  menuItemActivo: {
    color: colores.primario
  },

  '@media (max-width: 768px)': {
    contenidoEncabezado: {
      padding: '0 5%',
      height: '70px'
    },
    encabezado: {
      padding: '0'
    },
    contenedorNavegacion: {
      display: 'none'
    },
    botonHamburguesa: {
      display: 'block'
    },
    encabezadoPagina: {
      padding: '100px 5% 30px',
      marginTop: '70px'
    },
    tituloPagina: {
      fontSize: '42px',
      lineHeight: '50px'
    },
    subtituloPagina: {
      fontSize: '16px',
      lineHeight: '24px'
    },
    seccion: {
      padding: '30px 5%'
    },
    tituloSeccion: {
      fontSize: '32px',
      marginBottom: '20px',
      paddingLeft: '15px'
    },
    gridProyectos: {
      gap: '25px'
    },
    tarjetaProyecto: {
      width: '100%'
    },
    contenedorBotones: {
      flexDirection: 'row',
      gap: '10px'
    },
    botonAccion: {
      padding: '12px 8px'
    },
    textoBotonAccion: {
      fontSize: '12px'
    },
    modalContenido: {
      width: '95%'
    },
    imagenProyecto: {
      height: '180px'
    },
    overlayImagen: {
      height: '180px'
    },
    contenidoTarjeta: {
      padding: '20px'
    },
    tituloProyecto: {
      fontSize: '20px'
    },
    descripcionProyecto: {
      fontSize: '13px',
      lineHeight: '20px'
    },
    contadorProyectos: {
      flexDirection: 'column',
      alignItems: 'flex-start',
      padding: '15px'
    },
    numeroContador: {
      marginRight: '0',
      marginBottom: '10px',
      fontSize: '40px'
    },
    contenedorCategorias: {
      justifyContent: 'center',
      gap: '10px',
      overflowX: 'auto',
      paddingBottom: '10px',
      flexWrap: 'nowrap'
    },
    categoria: {
      flexShrink: 0
    }
  },
  
  '@media (max-width: 480px)': {
    contenidoEncabezado: {
      height: '60px',
      padding: '0 4%'
    },
    encabezadoPagina: {
      padding: '90px 4% 20px',
      marginTop: '60px'
    },
    tituloPagina: {
      fontSize: '32px',
      lineHeight: '38px'
    },
    subtituloPagina: {
      fontSize: '14px',
      lineHeight: '22px'
    },
    seccion: {
      padding: '20px 4%'
    },
    tituloSeccion: {
      fontSize: '26px',
      marginBottom: '15px',
      paddingLeft: '10px'
    },
    numeroContador: {
      fontSize: '36px'
    },
    contadorProyectos: {
      padding: '15px',
      marginTop: '30px'
    },
    contenedorCategorias: {
      gap: '8px',
      marginBottom: '30px',
      justifyContent: 'flex-start'
    },
    categoria: {
      padding: '10px 18px',
      fontSize: '13px',
      flexShrink: 0
    },
    textoBotonAccion: {
      fontSize: '11px',
      padding: '0 5px'
    },
    imagenProyecto: {
      height: '160px'
    },
    overlayImagen: {
      height: '160px'
    },
    contenedorTecnologias: {
      gap: '6px',
      marginBottom: '15px'
    },
    tecnologia: {
      padding: '5px 10px'
    },
    textoTecnologia: {
      fontSize: '11px'
    },
    contenedorBotones: {
      gap: '8px'
    },
    botonAccion: {
      padding: '10px 6px'
    },
    botonPrimario: {
      padding: '14px 24px'
    },
    gridProyectos: {
      gap: '20px'
    }
  }
};