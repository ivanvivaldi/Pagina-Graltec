
import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'

import Lightbox from '../../Components/Lightbox/Lightbox'

import {
  modelosBlindados,
  contenidoComunBlindados
} from './modelosBlindados'

import './EquiposBlindados.css'


function EquiposBlindados() {

  // MODELO SELECCIONADO SEGÚN LA URL

  const [searchParams, setSearchParams] = useSearchParams()

  const ids = Object.keys(modelosBlindados)

  const modeloSolicitado = searchParams.get('modelo')

  const modeloActivo = modelosBlindados[modeloSolicitado]
    ? modeloSolicitado
    : ids[0]

  const modelo = modelosBlindados[modeloActivo]


  // GALERÍA

  const [imagenActiva, setImagenActiva] = useState(0)

  const [imagenAmpliada, setImagenAmpliada] = useState(null)


  // CAMBIAR ENTRE LOS CUATRO MODELOS

  const cambiarModelo = (nuevoModelo) => {

    if (nuevoModelo === modeloActivo) return

    const nuevosParametros = new URLSearchParams(searchParams)

    nuevosParametros.set('modelo', nuevoModelo)

    setSearchParams(nuevosParametros)

  }


  // REINICIAR GALERÍA CUANDO CAMBIA EL MODELO

  useEffect(() => {

    setImagenActiva(0)
    setImagenAmpliada(null)

  }, [modeloActivo])


  // FOTOGRAFÍA SELECCIONADA

  const galeria = modelo.galeria || []

  const imagenPrincipal = galeria[imagenActiva] || (
    modelo.imagenPrincipal
      ? {
          src: modelo.imagenPrincipal,
          alt: modelo.titulo
        }
      : null
  )


  return (

    <main className="equipos-blindados">

      {/* ENCABEZADO */}

      <section className="blindados__encabezado">

        <div className="blindados__encabezado-contenido">

          <span className="blindados__subtitulo">
            AUTOMATISMOS GRALTEC
          </span>

          <h1 className="blindados__titulo">
            Equipos Blindados
          </h1>

          <p className="blindados__introduccion">
          Conocé nuestra línea de motores blindados para automatización de cortinas metálicas. Explorá los cuatro modelos disponibles, sus características técnicas y las opciones de instalación.
          </p>

        </div>

      </section>


      {/* SELECTOR DE MODELOS */}

      <section
        className="blindados__selector"
        aria-label="Modelos blindados"
      >

        <h2 className="blindados__seccion-titulo">
          Seleccioná tu modelo
        </h2>

        <div
          className="blindados__selector-botones"
          role="group"
          aria-label="Seleccionar modelo de motor semiblindado"
        >

          {ids.map((id) => (

            <button
              key={id}
              type="button"
              className={
                'blindados__selector-boton' +
                (modeloActivo === id ? ' activo' : '')
              }
              aria-pressed={modeloActivo === id}
              onClick={() => cambiarModelo(id)}
            >
              {modelosBlindados[id].nombre}
            </button>

          ))}

        </div>

      </section>


      {/* PRODUCTO PRINCIPAL */}

      <section className="blindados__producto">

        <div className="blindados__producto-imagen">

          {imagenPrincipal ? (

            <button
              type="button"
              className="blindados__imagen-ampliar"
              onClick={() =>
                galeria.length > 0 &&
                setImagenAmpliada(imagenActiva)
              }
              aria-label={`Ampliar fotografía del ${modelo.nombre}`}
              disabled={galeria.length === 0}
            >

              <img
                src={imagenPrincipal.src}
                alt={imagenPrincipal.alt}
                className="blindados__imagen-principal"
                style={{
                  transform: `scale(${imagenPrincipal.escala || 1})`
                }}
              />

              {galeria.length > 0 && (
                <span className="blindados__zoom">
                  Ampliar imagen +
                </span>
              )}

            </button>

          ) : (

            <div
              className="blindados__imagen-pendiente"
              role="status"
            >
              Fotografía del modelo pendiente
            </div>

          )}

        </div>


        {/* INFORMACIÓN DEL MOTOR */}

        <div className="blindados__producto-info">

          <span className="blindados__producto-etiqueta">
            MOTOR BLINDADO GRALTEC
          </span>

          <h2 className="blindados__producto-nombre">
            {modelo.nombre}
          </h2>


          {/* FICHA TÉCNICA */}

          <div className="blindados__ficha">

            <h3 className="blindados__ficha-titulo">
              Características técnicas
            </h3>

            <dl className="blindados__especificaciones">

              {modelo.especificaciones.map((dato) => (

                <div
                  key={dato.nombre}
                  className="blindados__especificacion"
                >

                  <dt>{dato.nombre}</dt>

                  <dd>{dato.valor}</dd>

                </div>

              ))}

            </dl>

          </div>


          {/*
            ETAPA FUTURA: posibilidad de solicitar correo electrónico para descargar manuales PDF.
          */}


          {/* BOTÓN DE CONSULTA */}

          <Link
            to="/Contacto#solicitar-presupuesto"
            className="blindados__boton-consulta"
          >
            Solicitar presupuesto
            <span aria-hidden="true">→</span>
          </Link>

        </div>

      </section>


      {/* GALERÍA */}

      {galeria.length > 0 && (

        <section className="blindados__galeria">

          <h2 className="blindados__seccion-titulo">
            Galería del {modelo.nombre}
          </h2>

          <p className="blindados__seccion-descripcion">
            Explorá las vistas y detalles constructivos
            del equipo.
          </p>

          <div className="blindados__galeria-grilla">

            {galeria.map((imagen, index) => (

              <button
                key={`${modeloActivo}-${index}`}
                type="button"
                className={
                  'blindados__galeria-item' +
                  (imagenActiva === index ? ' seleccionado' : '')
                }
                onClick={() => setImagenActiva(index)}
                aria-label={`Mostrar imagen ${index + 1} del ${modelo.nombre}`}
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


      {/* CARACTERÍSTICAS COMUNES DE LA FAMILIA */}

      <section className="blindados__caracteristicas">

        <h2 className="blindados__seccion-titulo">
          Características de la línea
        </h2>

        <div className="blindados__avisos">

          <div className="blindados__aviso">
            <h3>{contenidoComunBlindados.versiones.titulo}</h3>
            <p>{contenidoComunBlindados.versiones.descripcion}</p>
          </div>

          <div className="blindados__aviso">
            <h3>{contenidoComunBlindados.mandoDistancia.titulo}</h3>
            <p>{contenidoComunBlindados.mandoDistancia.descripcion}</p>
          </div>

        </div>

      </section>


      {/* CONSULTA FINAL */}

      <section className="blindados__cta">

        <h2>
          ¿Necesitás asesoramiento?
        </h2>

        <p>
          Contactanos para conocer más sobre
          nuestros equipos blindados.
        </p>

        <Link
          to="/Contacto#solicitar-presupuesto"
          className="blindados__cta-boton"
        >
          Consultar por {modelo.nombre}
          <span aria-hidden="true">→</span>
        </Link>

      </section>


      {/* LIGHTBOX */}

      {imagenAmpliada !== null && galeria.length > 0 && (

        <Lightbox
          key={`${modeloActivo}-${imagenAmpliada}`}
          imagenes={galeria}
          indiceInicial={imagenAmpliada}
          onClose={() => setImagenAmpliada(null)}
        />

      )}

    </main>

  )

}

export default EquiposBlindados
