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

export const estilosBase = {
  contenedor: {
    minHeight: '100vh',
    backgroundColor: colores.fondo,
    width: '100%',
    overflowX: 'hidden'
  },
  
  contenedorScrollWeb: {
    width: '100%',
    height: '100vh',
    overflowY: 'auto',
    overflowX: 'hidden',
    scrollBehavior: 'smooth'
  },
  
  encabezadoPagina: {
    padding: '120px 8% 30px',
    position: 'relative'
  },
  
  tituloPagina: {
    fontSize: '52px',
    fontWeight: '900',
    color: colores.texto,
    marginBottom: '10px'
  },
  
  subtituloPagina: {
    fontSize: '18px',
    color: colores.textoSecundario,
    lineHeight: '24px',
    maxWidth: '600px'
  },
  
  seccion: {
    padding: '0 8%',
    margin: '40px 0 60px'
  },
  
  tituloSeccion: {
    fontSize: '36px',
    fontWeight: '800',
    color: colores.texto,
    marginBottom: '30px',
    transform: 'rotate(-1deg)',
    alignSelf: 'flex-start',
    paddingLeft: '20px',
    borderLeft: `4px solid ${colores.primario}`
  },
  
  tarjeta: {
    backgroundColor: colores.tarjeta,
    borderRadius: '16px',
    border: `1px solid ${colores.borde}`,
    padding: '30px',
    overflow: 'hidden'
  },
  
  tarjetaHover: {
    boxShadow: `0 10px 20px rgba(255, 107, 139, 0.2)`,
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-5px)'
    }
  },
  
  botonPrimario: {
    backgroundColor: 'transparent',
    padding: '14px 28px',
    borderRadius: '8px',
    border: `2px solid ${colores.primario}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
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
  
  tag: {
    backgroundColor: 'rgba(255, 107, 139, 0.15)',
    padding: '6px 12px',
    borderRadius: '20px',
    margin: '0 8px 8px 0',
    display: 'inline-block'
  },
  
  textoTag: {
    color: colores.primario,
    fontSize: '12px',
    fontWeight: '500'
  },
  
  piePagina: {
    backgroundColor: colores.fondoClaro,
    padding: '30px',
    alignItems: 'center',
    borderTop: `1px solid ${colores.borde}`
  },
  
  textoPie: {
    color: colores.textoSecundario,
    fontSize: '12px',
    textAlign: 'center'
  }
};