import { colores } from './PortafolioStyles';

export const estilosHabilidades = {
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
  }
};