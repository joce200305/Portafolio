import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { estilosContacto } from '../assets/css/ContactoStyles';

const Contacto = () => {
  const [paginaActiva, setPaginaActiva] = useState('Contacto');
  const location = useLocation();

  useEffect(() => {
    const ruta = location.pathname.substring(1) || '';
    setPaginaActiva(ruta === '' ? 'Home' : ruta);
  }, [location]);

  const metodosContacto = [
    {
      tipo: 'Email',
      valor: 'joss3061@gmail.com',
      icono: '📧',
      accion: () => {
        const subject = 'Contacto desde Portfolio';
        const body = 'Hola Jocelyn, te escribo desde tu portfolio...';
        window.open(`mailto:joss3061@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, '_blank');
      }
    },
    {
      tipo: 'GitHub',
      valor: 'github.com/joce200305',
      icono: '🐙',
      accion: () => window.open('https://github.com/joce200305', '_blank')
    },
    {
      tipo: 'Facebook',
      valor: 'facebook.com/jocelyn.mh.9',
      icono: '👤',
      accion: () => window.open('https://www.facebook.com/jocelyn.mh.9', '_blank')
    },
    {
      tipo: 'WhatsApp',
      valor: '+55 18 10 50 29',
      icono: '📱',
      accion: () => {
        const text = 'Hola Jocelyn, vi tu portfolio y me interesa contactarte...';
        window.open(`https://wa.me/5518105029?text=${encodeURIComponent(text)}`, '_blank');
      }
    },
    {
      tipo: 'Instagram',
      valor: '@mhjocelyn',
      icono: '📷',
      accion: () => window.open('https://instagram.com/mhjocelyn', '_blank')
    }
  ];

  const proyectosRecientes = [
    {
      nombre: 'App tipo Spotify',
      descripcion: 'Aplicación móvil para reproducir audios y videos',
      icono: '✅'
    },
    {
      nombre: 'App sonidos',
      descripcion: 'App con imagenes y sonidos de dia de brujas',
      icono: '🌐'
    }
  ];

  const manejarContactoDirecto = (tipo) => {
    if (window.confirm(`¿Quieres contactarme a través de ${tipo}?`)) {
      const metodo = metodosContacto.find(m => m.tipo === tipo);
      if (metodo) {
        metodo.accion();
      }
    }
  };

  const abrirWhatsApp = () => {
    const text = 'Hola Jocelyn, vi tu portfolio y me interesa contactarte...';
    window.open(`https://wa.me/5518105029?text=${encodeURIComponent(text)}`, '_blank');
  };

  const abrirInstagram = () => {
    window.open('https://instagram.com/mhjocelyn', '_blank');
  };

  const abrirFacebook = () => {
    window.open('https://www.facebook.com/jocelyn.mh.9', '_blank');
  };

  return (
    <div style={estilosContacto.contenedor}>
      <header style={estilosContacto.encabezado}>
        <div style={estilosContacto.contenidoEncabezado}>
          <Link 
            to="/" 
            style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', textDecoration: 'none' }}
          >
            <div style={estilosContacto.logo}>J</div>
            <div style={estilosContacto.iniciales}>OCELYN·MELO</div>
          </Link>
          
          <div style={estilosContacto.contenedorNavegacion}>
            {['Home', 'Proyectos', 'Habilidades', 'SobreMi', 'Contacto'].map((item) => {
              const ruta = item === 'Home' ? '' : item.toLowerCase();
              const texto = item === 'Home' ? 'Inicio' : 
                          item === 'Projects' ? 'Proyectos' : 
                          item === 'SobreMi' ? 'Sobre Mí' : 
                          item === 'Habilidades' ? 'Habilidades' : 
                          item === 'Contacto' ? 'Contacto' : item;
              
              return (
                <Link
                  key={item}
                  to={`/${ruta}`}
                  style={estilosContacto.botonNavegacion}
                >
                  {paginaActiva === item && (
                    <div style={estilosContacto.indicadorActivo} />
                  )}
                  <div style={estilosContacto.textoNavegacion}>
                    {texto}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </header>

      <div style={estilosContacto.contenidoScroll}>
        <section style={estilosContacto.seccionHero}>
          <div style={estilosContacto.patronFondo} />
          <h1 style={estilosContacto.tituloPagina}>Contacto</h1>
          <p style={estilosContacto.subtituloPagina}>
            ¿Listo para crear algo increíble juntos? Contáctame directamente
          </p>
        </section>

        <section style={estilosContacto.seccion}>
          <h2 style={estilosContacto.tituloSeccion}>📱 Medios de contacto</h2>
          
          <div style={estilosContacto.gridContacto}>
            {metodosContacto.map((metodo, indice) => (
              <div
                key={indice}
                style={estilosContacto.tarjetaContacto}
                onClick={() => manejarContactoDirecto(metodo.tipo)}
                role="button"
                tabIndex={0}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    manejarContactoDirecto(metodo.tipo);
                  }
                }}
              >
                <div style={estilosContacto.iconoContacto}>{metodo.icono}</div>
                <h3 style={estilosContacto.tipoContacto}>{metodo.tipo}</h3>
                <p style={estilosContacto.valorContacto}>{metodo.valor}</p>
              </div>
            ))}
          </div>
        </section>

        <section style={estilosContacto.seccion}>
          <h2 style={estilosContacto.tituloSeccion}>⚡ Contacto rápido</h2>
          
          <div style={estilosContacto.contenedorAcciones}>
            <div 
              style={estilosContacto.botonAccion}
              onClick={abrirWhatsApp}
              role="button"
              tabIndex={0}
              onKeyPress={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  abrirWhatsApp();
                }
              }}
            >
              <div style={estilosContacto.iconoAccion}>💬</div>
              <div style={estilosContacto.textoAccion}>WhatsApp</div>
            </div>
            
            <div 
              style={estilosContacto.botonAccion}
              onClick={abrirInstagram}
              role="button"
              tabIndex={0}
              onKeyPress={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  abrirInstagram();
                }
              }}
            >
              <div style={estilosContacto.iconoAccion}>📷</div>
              <div style={estilosContacto.textoAccion}>Instagram</div>
            </div>
            
            <div 
              style={estilosContacto.botonAccion}
              onClick={abrirFacebook}
              role="button"
              tabIndex={0}
              onKeyPress={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  abrirFacebook();
                }
              }}
            >
              <div style={estilosContacto.iconoAccion}>👤</div>
              <div style={estilosContacto.textoAccion}>Facebook</div>
            </div>
          </div>
        </section>

        <section style={estilosContacto.seccion}>
          <h2 style={estilosContacto.tituloSeccion}>💼 Proyectos recientes</h2>
          
          <div style={estilosContacto.gridProyectos}>
            {proyectosRecientes.map((proyecto, indice) => (
              <Link
                key={indice}
                to="/proyectos"
                style={estilosContacto.tarjetaProyecto}
              >
                <div style={estilosContacto.iconoProyecto}>{proyecto.icono}</div>
                <h3 style={estilosContacto.nombreProyecto}>{proyecto.nombre}</h3>
                <p style={estilosContacto.descProyecto}>{proyecto.descripcion}</p>
              </Link>
            ))}
          </div>
        </section>

        <section style={estilosContacto.seccion}>
          <div style={estilosContacto.codigoContacto}>
            <div style={estilosContacto.lineaCodigo}>
              <span style={estilosContacto.numeroLinea}>1</span>
              <code style={estilosContacto.codigo}>
                <span style={estilosContacto.variableCodigo}>const</span> contactoJocelyn = {'{'}
              </code>
            </div>
            <div style={estilosContacto.lineaCodigo}>
              <span style={estilosContacto.numeroLinea}>2</span>
              <code style={estilosContacto.codigo}>
                &nbsp;&nbsp;whatsapp: <span style={estilosContacto.stringCodigo}>"+55 18 10 50 29"</span>,
              </code>
            </div>
            <div style={estilosContacto.lineaCodigo}>
              <span style={estilosContacto.numeroLinea}>3</span>
              <code style={estilosContacto.codigo}>
                &nbsp;&nbsp;instagram: <span style={estilosContacto.stringCodigo}>"@mhjocelyn"</span>,
              </code>
            </div>
            <div style={estilosContacto.lineaCodigo}>
              <span style={estilosContacto.numeroLinea}>4</span>
              <code style={estilosContacto.codigo}>
                &nbsp;&nbsp;facebook: <span style={estilosContacto.stringCodigo}>"facebook.com/jocelyn.mh.9"</span>,
              </code>
            </div>
            <div style={estilosContacto.lineaCodigo}>
              <span style={estilosContacto.numeroLinea}>5</span>
              <code style={estilosContacto.codigo}>
                &nbsp;&nbsp;respuesta: <span style={estilosContacto.booleanCodigo}>true</span>
              </code>
            </div>
            <div style={estilosContacto.lineaCodigo}>
              <span style={estilosContacto.numeroLinea}>6</span>
              <code style={estilosContacto.codigo}>{'}'};</code>
            </div>
          </div>
        </section>

        <section style={estilosContacto.seccion}>
          <div style={estilosContacto.infoAdicional}>
            <h3 style={estilosContacto.tituloInfo}>📋 Información adicional</h3>
            <p style={estilosContacto.textoInfo}>
              • Disponible para proyectos freelance{"\n"}
              • Especializada en React Native y desarrollo móvil{"\n"}
              • Trabajo remoto y presencial{"\n"}
              • Respuesta en menos de 24 horas{"\n"}
              • Consultas iniciales gratuitas
            </p>
            
            <Link 
              to="/sobremi"
              style={estilosContacto.botonVerMas}
            >
              <span style={estilosContacto.textoBotonVerMas}>Más sobre mí →</span>
            </Link>
          </div>
        </section>

        <footer style={estilosContacto.piePagina}>
          <div style={estilosContacto.textoPie}>
            © {new Date().getFullYear()} Jocelyn Melo · Desarrollado con React 
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Contacto;