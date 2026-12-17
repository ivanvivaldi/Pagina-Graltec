
/* ==========================================
   GRALTEC - EQUIPO LEVADIZO
   ========================================== */

// CATEGORÍAS TÉCNICAS

export const categoriasTecnicasLevadizo = [
  'Alimentación',
  'Potencia',
  'Consumo',
  'Corona',
  'Lubricación'
]


// FICHA TÉCNICA

const fichaTecnicaLevadizo = {
  alimentacion: '220V CA',
  potencia: '0,25 HP',
  consumo: '2 A',
  corona: 'Bronce',
  lubricacion: 'Baño de grasa de litio'
}


// GALERÍA DE FOTOGRAFÍAS
// Las rutas corresponden a la carpeta public de Vite.
// Podés agregar o quitar imágenes según necesites.

const galeriaLevadizo = [
  {
    src: '/imagenes/Motores/levadizo/GRALTEC_motor_levadizo_perspectiva_limpio.jpg',
    alt: 'Equipo Levadizo GRALTEC - vista principal',
    escala: 1
  },
  {
    src: '/imagenes/Motores/levadizo/GRALTEC_levadizo_motor_reductora_vertical.jpg',
    alt: 'Equipo Levadizo GRALTEC - vista lateral',
    escala: 1
  },
  {
    src: '/imagenes/Motores/levadizo/GRALTEC_levadizo_detalle_reductora_limpio.jpg',
    alt: 'Equipo Levadizo GRALTEC - detalle del mecanismo',
    escala: 1
  },
  {
    src: '/imagenes/Motores/levadizo/levadizos_texturas_naturales.jpg',
    alt: 'Equipo Levadizo GRALTEC - detalle de caja reductora',
    escala: 1
  }
]


// INFORMACIÓN DEL EQUIPO

export const equipoLevadizo = {
  nombre: 'Equipo Levadizo',

  titulo: 'Equipo Levadizo GRALTEC',

  especificaciones: [
    {
      nombre: categoriasTecnicasLevadizo[0],
      valor: fichaTecnicaLevadizo.alimentacion || 'A confirmar'
    },
    {
      nombre: categoriasTecnicasLevadizo[1],
      valor: fichaTecnicaLevadizo.potencia || 'A confirmar'
    },
    {
      nombre: categoriasTecnicasLevadizo[2],
      valor: fichaTecnicaLevadizo.consumo || 'A confirmar'
    },
    {
      nombre: categoriasTecnicasLevadizo[3],
      valor: fichaTecnicaLevadizo.corona
    },
    {
      nombre: categoriasTecnicasLevadizo[4],
      valor: fichaTecnicaLevadizo.lubricacion
    }
  ],

  galeria: galeriaLevadizo.filter(
    (imagen) => imagen.src.trim() !== ''
  )
}
