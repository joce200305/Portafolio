import { colores } from './PortafolioStyles';

export const estilosContacto = {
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
  
  seccionHero: {
    padding: '120px 8% 0',
    minHeight: '50vh',
    position: 'relative',
    overflow: 'hidden'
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
    letterSpacing: '-1px',
    transform: 'rotate(-1deg)'
  },
  
  subtituloPagina: {
    fontSize: '24px',
    color: colores.textoSecundario,
    fontWeight: '300',
    maxWidth: '600px',
    lineHeight: '32px'
  },
  
  seccion: {
    padding: '0 8%',
    marginTop: '60px'
  },
  
  tituloSeccion: {
    fontSize: '42px',
    fontWeight: '800',
    color: colores.texto,
    marginBottom: '40px',
    paddingLeft: '20px',
    borderLeft: `4px solid ${colores.primario}`,
    transform: 'rotate(-0.5deg)'
  },
  
  gridContacto: {
    display: 'flex',
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: '20px',
    marginBottom: '40px'
  },
  
  tarjetaContacto: {
    width: 'calc(25% - 15px)',
    backgroundColor: colores.tarjeta,
    padding: '25px',
    borderRadius: '16px',
    border: `1px solid ${colores.borde}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-5px)',
      borderColor: colores.primario
    }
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
    lineHeight: '20px'
  },
  
  formularioContainer: {
    backgroundColor: colores.tarjeta,
    padding: '40px',
    borderRadius: '20px',
    border: `1px solid ${colores.borde}`,
    marginTop: '30px'
  },
  
  grupoFormulario: {
    marginBottom: '25px'
  },
  
  etiqueta: {
    fontSize: '16px',
    fontWeight: '600',
    color: colores.texto,
    marginBottom: '10px',
    letterSpacing: '0.5px',
    display: 'block'
  },
  
  input: {
    backgroundColor: 'rgba(20, 20, 34, 0.5)',
    border: `1px solid ${colores.borde}`,
    borderRadius: '12px',
    padding: '15px 20px',
    fontSize: '16px',
    color: colores.texto,
    width: '100%',
    fontFamily: 'inherit'
  },
  
  inputError: {
    borderColor: colores.primario,
    borderWidth: '2px'
  },
  
  textarea: {
    backgroundColor: 'rgba(20, 20, 34, 0.5)',
    border: `1px solid ${colores.borde}`,
    borderRadius: '12px',
    padding: '15px 20px',
    fontSize: '16px',
    color: colores.texto,
    minHeight: '150px',
    width: '100%',
    fontFamily: 'inherit',
    resize: 'vertical'
  },
  
  textoError: {
    color: colores.primario,
    fontSize: '14px',
    marginTop: '8px'
  },
  
  botonEnviar: {
    backgroundColor: colores.primario,
    padding: '18px 40px',
    borderRadius: '12px',
    border: 'none',
    fontSize: '16px',
    fontWeight: '700',
    letterSpacing: '1px',
    color: colores.fondo,
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 5px 15px rgba(255, 107, 139, 0.3)',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 20px rgba(255, 107, 139, 0.4)'
    }
  },
  
  botonEnviarDesactivado: {
    backgroundColor: colores.borde,
    cursor: 'not-allowed',
    '&:hover': {
      transform: 'none',
      boxShadow: '0 5px 15px rgba(255, 107, 139, 0.3)'
    }
  },
  
  textoBotonEnviar: {
    color: colores.fondo,
    fontSize: '16px',
    fontWeight: '700',
    letterSpacing: '1px'
  },
  
  codigoContacto: {
    backgroundColor: 'rgba(26, 26, 46, 0.5)',
    padding: '30px',
    borderRadius: '16px',
    border: `1px solid ${colores.borde}`,
    marginTop: '60px',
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
    marginRight: '20px',
    fontSize: '14px',
    width: '30px',
    fontFamily: 'inherit'
  },
  
  codigo: {
    color: colores.acento,
    fontSize: '14px',
    fontFamily: 'inherit'
  },
  
  variableCodigo: {
    color: colores.primario
  },
  
  stringCodigo: {
    color: colores.exito
  },
  
  booleanCodigo: {
    color: '#f78c6c'
  },
  
  infoAdicional: {
    backgroundColor: 'rgba(255, 107, 139, 0.05)',
    padding: '40px',
    borderRadius: '20px',
    border: '1px solid rgba(255, 107, 139, 0.2)',
    marginTop: '60px',
    marginBottom: '40px'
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
    lineHeight: '28px'
  },
  
  piePagina: {
    backgroundColor: colores.fondoClaro,
    padding: '30px',
    display: 'flex',
    alignItems: 'center',
    borderTop: `1px solid ${colores.borde}`
  },
  
  textoPie: {
    color: colores.textoSecundario,
    fontSize: '12px',
    textAlign: 'center'
  }
};