import { colores } from './PortafolioStyles';

export const estilosSobreMi = {
  contenedor: {
    minHeight: '100vh',
    backgroundColor: colores.fondo,
    width: '100%'
  },
  
  encabezado: {
    backgroundColor: 'rgba(10, 10, 20, 0.85)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    padding: '20px 0',
    borderBottom: '1px solid rgba(255, 107, 139, 0.2)',
    zIndex: 1000
  },
  
  contenidoEncabezado: {
    padding: '0 8%'
  },
  
  tituloPagina: {
    fontSize: '42px',
    fontWeight: '900',
    color: colores.texto,
    marginBottom: '5px'
  },
  
  subtituloPagina: {
    fontSize: '18px',
    color: colores.textoSecundario
  },
  
  contenido: {
    padding: '30px 8% 50px'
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
  
  contenedorProgreso: {
    marginBottom: '20px'
  },
  
  encabezadoProgreso: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '8px'
  },
  
  textoProgreso: {
    fontSize: '16px',
    color: colores.texto,
    fontWeight: '600'
  },
  
  porcentajeProgreso: {
    fontSize: '14px',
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
    backgroundColor: colores.primario,
    borderRadius: '4px'
  },
  
  seccionCTA: {
    backgroundColor: 'rgba(255, 107, 139, 0.1)',
    border: `1px solid ${colores.primario}`,
    borderRadius: '15px',
    padding: '40px',
    display: 'flex',
    alignItems: 'center',
    marginTop: '20px',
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
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0 8px 20px rgba(255, 107, 139, 0.4)'
    }
  },
  
  textoBotonCTA: {
    color: colores.texto,
    fontWeight: 'bold',
    fontSize: '16px',
    letterSpacing: '1px'
  }
};