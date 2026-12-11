
/* ==========================================
   GRALTEC - MODELOS BLINDADOS
   ========================================== */

export const categoriasTecnicasBlindados = [
  'Capacidad de elevación',
  'Potencia del motor',
  'Diámetro interior del manchón',
  'RPM del manchón de salida',
  'Velocidad de cortina',
  'Freno electromagnético',
  'Cojinetes a rulemán'
]

const listaModelos = [
  { id: 'TB-250', nombre: 'TB 250' },
  { id: 'TB-350', nombre: 'TB 350' },
  { id: 'TB-500', nombre: 'TB 500' },
  { id: 'TB-800', nombre: 'TB 800' }
]

// FICHAS TÉCNICAS (valores cargados por GRALTEC)
const fichasTecnicasBlindados = {
  'TB-250': {
    capacidad: '250 Kg',
    potencia: '0.75 HP',
    diametroManchon: '30 mm',
    rpmManchon: '6,5',
    velocidad: '3 m/min',
    freno: 'Incluido',
    cojinetes: 'Opcional'
  },
  'TB-350': {
    capacidad: '350 Kg',
    potencia: '1 HP',
    diametroManchon: '30 mm',
    rpmManchon: '6,5',
    velocidad: '3 m/min',
    freno: 'Incluido',
    cojinetes: 'Opcional'
  },
  'TB-500': {
    capacidad: '500 Kg',
    potencia: '1.25 HP',
    diametroManchon: '35 mm / 38 mm',
    rpmManchon: '3',
    velocidad: '2,3 m/min',
    freno: 'Incluido',
    cojinetes: 'Opcional'
  },
  'TB-800': {
    capacidad: '800 Kg',
    potencia: '2 HP',
    diametroManchon: '40 mm',
    rpmManchon: '3',
    velocidad: '2,3 m/min',
    freno: 'Incluido',
    cojinetes: 'Opcional'
  },
}

// GALERÍAS: rutas relativas a la carpeta public de Vite
const galeriasBlindados = {
  'TB-250': [
    {
      src: '/imagenes/Motores/TB250/GRALTEC_B250_PERFIL.jpg',
      alt: 'Motor blindado GRALTEC TB-250 - vista principal',
      escala: 1
    },
    {
      src: '/imagenes/Motores/TB250/GRALTEC_B250_ LADO1.jpg',
      alt: 'Motor blindado GRALTEC TB-250 - vista lateral',
      escala: 1
    },
    {
      src: '/imagenes/Motores/TB250/GRALTEC_250_AUTOMATICO.jpg',
      alt: 'Motor blindado GRALTEC TB-250 - detalle',
      escala: 1
    },
    {
      src: '/imagenes/Motores/TB250/GRALTEC_motor_LADO2.jpg',
      alt: 'Motor blindado GRALTEC TB-250 - detalle',
      escala: 1
    },
  ],
  'TB-350': [
    {
      src: '/imagenes/Motores/TB350/GRALTEC_TB350_PRINCIPAL.jpg',
      alt: 'Motor blindado GRALTEC TB-350 - vista principal',
      escala: 1
    },
    {
      src: '/imagenes/Motores/TB350/GRALTEC_B350_LADO1.jpg',
      alt: 'Motor blindado GRALTEC TB-350 - vista lateral',
      escala: 1
    },
    {
      src: '/imagenes/Motores/TB350/GRALTEC_detalle_mecanismo_azul_limpio.jpg',
      alt: 'Motor blindado GRALTEC TB-350 - detalle',
      escala: 1
    },
    {
      src: '/imagenes/Motores/TB350/GRALTEC_motor_azul_vista_posterior_limpio.jpg',
      alt: 'Motor blindado GRALTEC TB-350 - detalle',
      escala: 1
    },
  ],
  'TB-500': [
    {
      src: '/imagenes/Motores/TB500/GRALTEC_B500_250M_logo_corregido.jpg',
      alt: 'Motor blindado GRALTEC TB-500 - vista principal',
      escala: 1
    },
    {
      src: '/imagenes/Motores/TB500/GRALTEC_motor_azul_sin_cables.jpg',
      alt: 'Motor blindado GRALTEC TB-500 - vista lateral',
      escala: 1
    },
    {
      src: '/imagenes/Motores/TB500/GRALTEC_detalle_mecanismo_limpio.jpg',
      alt: 'Motor blindado GRALTEC TB-500 - detalle',
      escala: 1
    },
    {
      src: '/imagenes/Motores/TB500/GRALTEC_TB50_3.4.jpg',
      alt: 'Motor blindado GRALTEC TB-500 - detalle',
      escala: 1
    },
  ],
  'TB-800': [
    {
      src: '/imagenes/Motores/TB800/GRALTEC_B800_300M_vista_lateral_mejorada.jpg',
      alt: 'Motor blindado GRALTEC TB-800 - vista principal',
      escala: 1
    },
    {
      src: '/imagenes/Motores/TB800/Motorreductor Industrial Azul GRALTEC(6).png',
      alt: 'Motor blindado GRALTEC TB-800 - vista lateral',
      escala: 1
    },
    {
      src: '/imagenes/Motores/TB800/GRALTEC_detalle_mecanismo_limpio (1).jpg',
      alt: 'Motor blindado GRALTEC TB-800 - detalle',
      escala: 1
    },
    {
      src: '/imagenes/Motores/TB800/GRALTEC_B800_300M_etiqueta_reducida.jpg',
      alt: 'Motor blindado GRALTEC TB-800 - detalle',
      escala: 1
    },
  ],
}

const crearModelo = ({ id, nombre }) => ({
  id,
  nombre,
  titulo: `Motor Blindado ${nombre}`,
  especificaciones: categoriasTecnicasBlindados.map((categoria, index) => {
    const propiedad = ['capacidad', 'potencia', 'diametroManchon', 'rpmManchon', 'velocidad', 'freno', 'cojinetes'][index]
    return {
      nombre: categoria,
      valor: fichasTecnicasBlindados[id]?.[propiedad] || 'A confirmar'
    }
  }),
  galeria: (galeriasBlindados[id] || []).filter((imagen) => imagen.src.trim() !== '')
})

export const modelosBlindados = Object.fromEntries(
  listaModelos.map((modelo) => [modelo.id, crearModelo(modelo)])
)

export const contenidoComunBlindados = {
  versiones: {
    titulo: 'Disponibles en versiones trifásicas',
    descripcion: 'Los cuatro modelos de la línea blindada cuentan con una variante trifásica. Consultanos por la opción adecuada para tu instalación.'
  },
  mandoDistancia: {
    titulo: 'Tablero para comando a distancia',
    descripcion: 'Es posible incorporar un tablero para comando a distancia. Consultanos por su disponibilidad y configuración para cada instalación.'
  }
}
