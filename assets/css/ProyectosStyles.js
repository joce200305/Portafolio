import { colores } from './PortafolioStyles';

export const estilosProyectos = {
  contenedor: {
    minHeight: '100vh',
    backgroundColor: colores.fondo,
    width: '100%',
    overflowX: 'hidden'
  },
  
  encabezado: {
    backgroundColor: 'rgba(10, 10, 20, 0.85)',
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
  
  encabezadoPagina: {
    padding: '120px 8% 0',
    position: 'relative',
    overflow: 'hidden',
    minHeight: '40vh'
  },
  
  tituloPagina: {
    fontSize: '62px',
    fontWeight: '900',
    color: colores.texto,
    lineHeight: '70px',
    marginBottom: '15px',
    letterSpacing: '-1px',
    transform: 'rotate(-1deg)'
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
    border: '1px solid rgba(255, 107, 139, 0.2)',
    transform: 'rotate(0.5deg)'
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
    padding: '0 8%',
    marginTop: '60px'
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
    marginBottom: '40px',
    transform: 'rotate(-0.5deg)'
  },
  
  categoria: {
    padding: '14px 24px',
    borderRadius: '25px',
    backgroundColor: 'rgba(26, 26, 46, 0.5)',
    border: `1px solid ${colores.borde}`,
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  },
  
  categoriaActiva: {
    backgroundColor: colores.primario,
    borderColor: colores.primario,
    boxShadow: '0 5px 10px rgba(255, 107, 139, 0.3)'
  },
  
  textoCategoria: {
    color: colores.texto,
    fontSize: '14px',
    fontWeight: '500',
    letterSpacing: '0.5px'
  },
  
  textoCategoriaActiva: {
    color: colores.fondo,
    fontWeight: '700'
  },
  
  gridProyectos: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: '20px',
    justifyContent: 'flex-start'
  },
  
  tarjetaProyecto: {
    width: 'calc(33.333% - 14px)',
    minHeight: '380px',
    borderRadius: '16px',
    overflow: 'hidden',
    border: `1px solid ${colores.borde}`,
    backgroundColor: colores.tarjeta,
    position: 'relative',
    marginBottom: '20px',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    '&:hover': {
      transform: 'translateY(-5px)',
      borderColor: colores.primario
    }
  },
  
  imagenProyecto: {
    width: '100%',
    height: '200px',
    objectFit: 'cover'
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
    padding: '25px'
  },
  
  tituloProyecto: {
    fontSize: '22px',
    fontWeight: '700',
    color: colores.texto,
    marginBottom: '12px'
  },
  
  descripcionProyecto: {
    fontSize: '14px',
    color: colores.textoSecundario,
    lineHeight: '22px',
    marginBottom: '20px'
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
    border: '1px solid rgba(74, 109, 229, 0.3)'
  },
  
  textoTecnologia: {
    fontSize: '12px',
    color: colores.secundario,
    fontWeight: '500'
  },
  
  contenedorBotones: {
    display: 'flex',
    flexDirection: 'row',
    gap: '12px'
  },
  
  botonAccion: {
    flex: 1,
    padding: '12px 0',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid',
    cursor: 'pointer',
    transition: 'all 0.3s ease'
  },
  
  botonCodigo: {
    backgroundColor: 'rgba(255, 107, 139, 0.1)',
    borderColor: colores.primario,
    '&:hover': {
      backgroundColor: 'rgba(255, 107, 139, 0.2)'
    }
  },
  
  botonDemo: {
    backgroundColor: 'rgba(74, 109, 229, 0.1)',
    borderColor: colores.secundario,
    '&:hover': {
      backgroundColor: 'rgba(74, 109, 229, 0.2)'
    }
  },
  
  botonGaleria: {
    backgroundColor: 'rgba(0, 201, 183, 0.1)',
    borderColor: colores.acento,
    '&:hover': {
      backgroundColor: 'rgba(0, 201, 183, 0.2)'
    }
  },
  
  textoBotonAccion: {
    fontSize: '13px',
    fontWeight: '600',
    color: colores.texto
  },
  
  botonPrimario: {
    backgroundColor: 'transparent',
    padding: '16px 32px',
    borderRadius: '8px',
    border: `2px solid ${colores.primario}`,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    '&:hover': {
      backgroundColor: 'rgba(255, 107, 139, 0.1)'
    }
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
    padding: '25px'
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
    borderTop: `1px solid ${colores.borde}`,
    marginTop: '80px'
  }
};