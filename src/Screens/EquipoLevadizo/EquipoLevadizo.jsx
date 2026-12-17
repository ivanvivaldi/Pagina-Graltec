
import { useState } from 'react'
import { Link } from 'react-router-dom'

import Lightbox from '../../Components/Lightbox/Lightbox'

import { equipoLevadizo } from './modeloLevadizo'

import './EquipoLevadizo.css'


function EquipoLevadizo() {

  // GALERÍA

  const [imagenActiva, setImagenActiva] = useState(0)

  const [imagenAmpliada, setImagenAmpliada] = useState(null)


  // FOTOGRAFÍA SELECCIONADA

  const galeria = equipoLevadizo.galeria || []

  const imagenPrincipal = galeria[imagenActiva] || null


  return (

    <main className="equipo-levadizo">

      {/* ENCABEZADO */}

      <section className="levadizo__encabezado">

        <div className="levadizo__encabezado-contenido">

          <span className="levadizo__subtitulo">
            AUTOMATISMOS GRALTEC
          </span>

          <h1 className="levadizo__titulo">
            Equipo Levadizo
          </h1>

          <p className="levadizo__introduccion">
            Conocé nuestro equipo de automatización
            para portones levadizos. Explorá sus
            características técnicas, componentes
            y detalles constructivos.
          </p>

        </div>

      </section>


      {/* PRODUCTO PRINCIPAL */}

      <section className="levadizo__producto">

        <div className="levadizo__producto-imagen">

          {imagenPrincipal ? (

            <button
              type="button"
              className="levadizo__imagen-ampliar"
              onClick={() => setImagenAmpliada(imagenActiva)}
              aria-label="Ampliar fotografía del Equipo Levadizo"
            >

              <img
                src={imagenPrincipal.src}
                alt={imagenPrincipal.alt}
                className="levadizo__imagen-principal"
                style={{
                  transform: `scale(${imagenPrincipal.escala ?? 1})`
                }}
              />

              <span className="levadizo__zoom">
                Ampliar imagen +
              </span>

            </button>

          ) : (

            <div
              className="levadizo__imagen-pendiente"
              role="status"
            >
              Fotografía del equipo pendiente
            </div>

          )}

        </div>


        {/* INFORMACIÓN DEL EQUIPO */}

        <div className="levadizo__producto-info">

          <span className="levadizo__producto-etiqueta">
            AUTOMATISMO GRALTEC
          </span>

          <h2 className="levadizo__producto-nombre">
            {equipoLevadizo.nombre}
          </h2>


          {/* FICHA TÉCNICA */}

          <div className="levadizo__ficha">

            <h3 className="levadizo__ficha-titulo">
              Características técnicas
            </h3>

            <dl className="levadizo__especificaciones">

              {equipoLevadizo.especificaciones.map((dato) => (

                <div
                  key={dato.nombre}
                  className="levadizo__especificacion"
                >

                  <dt>{dato.nombre}</dt>

                  <dd>{dato.valor}</dd>

                </div>

              ))}

            </dl>

          </div>


          {/*
            ETAPA FUTURA:
            Posibilidad de solicitar correo electrónico
            para descargar manuales PDF.
          */}


          {/* BOTÓN DE CONSULTA */}

          <Link
            to="/Contacto#solicitar-presupuesto"
            className="levadizo__boton-consulta"
          >
            Solicitar presupuesto
            <span aria-hidden="true">→</span>
          </Link>

        </div>

      </section>


      {/* GALERÍA */}

      {galeria.length > 0 && (

        <section className="levadizo__galeria">

          <h2 className="levadizo__seccion-titulo">
            Galería del Equipo Levadizo
          </h2>

          <p className="levadizo__seccion-descripcion">
            Explorá las diferentes vistas y detalles
            constructivos del equipo.
          </p>

          <div className="levadizo__galeria-grilla">

            {galeria.map((imagen, index) => (

              <button
                key={index}
                type="button"
                className={
                  'levadizo__galeria-item' +
                  (imagenActiva === index ? ' seleccionado' : '')
                }
                onClick={() => setImagenActiva(index)}
                aria-label={`Mostrar imagen ${index + 1} del Equipo Levadizo`}
                aria-pressed={imagenActiva === index}
              >

                <img
                  src={imagen.src}
                  alt={imagen.alt}
                  loading="lazy"
                />

              </button>

            ))}

          </div>

        </section>

      )}


      {/* CONSULTA FINAL */}

      <section className="levadizo__cta">

        <h2>
          ¿Necesitás asesoramiento?
        </h2>

        <p>
          Contactanos para conocer más sobre
          nuestro Equipo Levadizo y sus
          características de instalación.
        </p>

        <Link
          to="/Contacto#solicitar-presupuesto"
          className="levadizo__cta-boton"
        >
          Consultar por el Equipo Levadizo
          <span aria-hidden="true">→</span>
        </Link>

      </section>


      {/* LIGHTBOX */}

      {imagenAmpliada !== null && galeria.length > 0 && (

        <Lightbox
          key={imagenAmpliada}
          imagenes={galeria}
          indiceInicial={imagenAmpliada}
          onClose={() => setImagenAmpliada(null)}
        />

      )}

    </main>

  )

}

export default EquipoLevadizo
