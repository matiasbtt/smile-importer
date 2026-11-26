/* ────────────────────────────────────────────────────────────────
   ÚNICO ARCHIVO QUE NECESITÁS EDITAR PARA CAMBIAR EL CATÁLOGO
   Catálogo actualizado desde el inventario y las indicaciones del usuario.
   Fotografías de producto conservadas; combos con referencias propias.

   NUNCA publicar acá: el precio de mercado de referencia, los links de
   compra del proveedor, ni el cálculo de costos del Excel.
   ──────────────────────────────────────────────────────────────── */

export const CONTACTO = {
  // Números en formato internacional, solo dígitos (sin +, sin espacios, sin guiones).
  whatsapp: '59157703748', // línea comercial — todos los botones del sitio
  whatsappAlterno: '59171777847', // línea personal — solo en el footer
  nombreComercial: 'SMILE IMPORTER',
  email: 'matias.bellott@gmail.com',
  // Mensaje que aparece pre-escrito cuando el cliente abre el chat.
  mensajeBase: 'Hola, escribo desde el catálogo web de SMILE IMPORTER.',
};

/* Formatea el número para mostrarlo en pantalla: 59157703748 → +591 57703748 */
export function mostrarNumero(n) {
  return `+${n.slice(0, 3)} ${n.slice(3)}`;
}

/* Arma el link de WhatsApp. Si se pasa un producto, incluye nombre y referencia
   para que el pedido llegue identificado y no haya que preguntar qué quiere. */
export function linkWhatsApp(producto, numero = CONTACTO.whatsapp) {
  const texto = producto
    ? `${CONTACTO.mensajeBase} Consulta por: ${producto.nombre} (REF ${producto.ref}).`
    : CONTACTO.mensajeBase;
  return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
}

/* ────────────────────────────────────────────────────────────────
   CATÁLOGO
   `imagen`: ruta dentro de /public. Las fotos ya vienen normalizadas al
   fondo de marca #F5F5F7 y recortadas 4:5, según el manual de fotografía.
   Dejar en null si todavía no hay foto: la tarjeta muestra el marco de
   «fotografía pendiente» sola.
   `precio`: número en bolivianos, por unidad. null = a consultar.
   `caja`: solo si la referencia tiene precio por caja cerrada.
   ──────────────────────────────────────────────────────────────── */

export const MONEDA = 'Bs';

export const CATEGORIAS = [
  'Endodoncia',
  'Rotatorios',
  'Diagnóstico',
  'Operatoria',
  'Cirugía',
  'Prótesis',
];

export const PRODUCTOS = [
  {
    ref: 'E-01',
    nombre: 'Motor de endodoncia inalámbrico Y-SMART',
    categoria: 'Endodoncia',
    precio: 1750,
    stock: null,
    imagen: 'productos/e-01.webp',
    detalle:
      'Mango recto con contraángulo reductor, pantalla de torque y velocidad, base de carga y estuche. Incluye cargador, cable y llaves.',
  },
  {
    ref: 'E-02',
    nombre:
      'Unidad de cirugía e implantología con bomba de irrigación y contraángulo 1:5',
    categoria: 'Rotatorios',
    precio: 5590,
    stock: true,
    imagen: 'productos/e-02.webp',
    detalle:
      'Consola con bomba peristáltica, depósito graduado de 1000 ml, contraángulo multiplicador 1:5, pedal y manguera de irrigación.',
  },
  {
    ref: 'E-03',
    nombre: 'Colorímetro dental · escala clásica 16 tonos',
    categoria: 'Diagnóstico',
    precio: 250,
    stock: true,
    imagen: 'productos/e-03.webp',
    detalle:
      'Guía de color con 16 muestras A1–D4 sobre riel extraíble, con estuche e instructivo. Muestras autoclavables.',
  },
  {
    ref: 'E-04',
    nombre: 'Espejos intraorales de rodio',
    categoria: 'Diagnóstico',
    precio: 35,
    caja: { precio: 300, unidades: 10 },
    stock: true,
    imagen: 'productos/e-04.webp',
    detalle:
      'Superficie rodiada de reflexión sin distorsión, mango texturado antideslizante. Seis colores para codificar el instrumental por gabinete.',
  },
  {
    ref: 'E-05',
    nombre: 'Calentador de resina compuesta',
    categoria: 'Operatoria',
    precio: 1350,
    stock: true,
    imagen: 'productos/e-05.webp',
    detalle:
      'Base calefactora inclinable con ocho alojamientos para compules y jeringas, espejo frontal y soporte con recorte anatómico.',
  },
  {
    ref: 'E-06',
    nombre: 'Turbina de alta velocidad angulada',
    categoria: 'Rotatorios',
    precio: 590,
    stock: true,
    imagen: 'productos/e-06.webp',
    detalle:
      'Pieza de mano de alta velocidad con cabezal angulado y cuerpo estriado. Incluye llave de cabezal y perno de repuesto.',
  },
  {
    ref: 'E-07',
    nombre: 'Set de espátulas de resina · 6 piezas',
    categoria: 'Operatoria',
    precio: 370,
    stock: true,
    imagen: 'productos/e-07.webp',
    detalle:
      'Seis instrumentos de doble punta con recubrimiento antiadherente de titanio y mango estriado macizo, en blíster individual.',
  },
  {
    ref: 'E-08',
    nombre: 'Set de pinceles de resina',
    categoria: 'Operatoria',
    precio: 70,
    stock: true,
    imagen: 'productos/e-08.png',
    detalle:
      'Pinceles para modelado y estratificación de composite.',
  },
  {
    ref: 'E-09',
    nombre: 'Set de elevadores atraumáticos · 7 piezas',
    categoria: 'Cirugía',
    precio: 850,
    stock: true,
    imagen: 'productos/e-09.webp',
    detalle:
      'Siete periotomos de hoja fina con recubrimiento de titanio, mango estriado y anillo de color en el extremo para identificar cada curvatura.',
  },
  {
    ref: 'E-10',
    nombre: 'Cámara intraoral WiFi HD',
    categoria: 'Diagnóstico',
    precio: 760,
    stock: true,
    imagen: 'productos/e-10.webp',
    detalle:
      'Cámara inalámbrica con base de carga y transmisión WiFi a pantalla o móvil. Incluye estuche y manual. Modelo i401.',
  },
  {
    ref: 'E-11',
    nombre: 'Lupas de magnificación 3.5x',
    categoria: 'Diagnóstico',
    precio: 1450,
    stock: true,
    imagen: 'productos/e-11.webp',
    detalle:
      'Lupas binoculares 3.5x con distancia de trabajo de 500 mm, montadas sobre gafa de protección con puente y patillas ajustables.',
  },
  {
    ref: 'E-12',
    nombre: 'Elevadores de seno · 4 piezas',
    categoria: 'Cirugía',
    precio: 750,
    stock: true,
    imagen: 'productos/e-12.webp',
    detalle:
      'Cuatro instrumentos de doble punta con recubrimiento de nitruro de titanio y cuatro curvaturas, para elevación atraumática de membrana sinusal.',
  },
  {
    ref: 'E-13',
    nombre: 'Cubetas de impresión perforadas',
    categoria: 'Prótesis',
    precio: 90,
    stock: true,
    imagen: 'productos/e-13.webp',
    detalle:
      'Juego de cubetas superior e inferior perforadas, con mango y tope. Disponibles en tres colores.',
  },
  {
    ref: 'E-14',
    nombre: 'Endomotor inalámbrico NICIDENT',
    categoria: 'Endodoncia',
    precio: 1450,
    stock: true,
    imagen: 'productos/e-14-nicident-blanco.webp',
    detalle:
      'Endomotor inalámbrico con pantalla y controles P, + y −. El localizador de ápice se ofrece por separado o en combo.',
  },
  {
    ref: 'E-15',
    nombre: 'Espátulas de Recina Delgados',
    categoria: 'Prótesis',
    precio: 550,
    stock: true,
    imagen: 'productos/e-15.jpeg',
    detalle: 'Set de espátulas delgadas para trabajo de resina y prótesis, mango ergonómico y hoja de precisión.',
  },
  {
    ref: 'E-16',
    nombre: 'Lámpara de fotopolimerización Pro',
    categoria: 'Operatoria',
    precio: 2550,
    stock: null,
    imagen: 'productos/e-16.webp',
    detalle: 'Mango rosado y negro, con base negra. 1400 ciclos de polimerizado.',
  },
  {
    ref: 'E-17',
    nombre: 'Lámpara de fotopolimerización Normal',
    categoria: 'Operatoria',
    precio: 2250,
    stock: null,
    imagen: 'productos/e-17.webp',
    detalle: 'Mango gris plateado, con base gris. 1200 ciclos de polimerizado.',
  },
  {
    ref: 'E-18',
    nombre: 'Localizador de ápice',
    categoria: 'Endodoncia',
    precio: 1650,
    stock: null,
    imagen: 'productos/e-18-localizador-apical.webp',
    detalle: 'Localizador de ápice independiente con pantalla a color y soporte azul. Venta individual, sin endomotor.',
  },
  {
    ref: 'E-19',
    nombre: 'Equipo de rayos X dental portátil',
    categoria: 'Diagnóstico',
    precio: 10500,
    stock: null,
    imagen: 'productos/e-19-rayos-x-portatil.webp',
    detalle: 'Equipo de rayos X dental de formato portátil, con cuerpo compacto y asa lateral de sujeción. Presentación en caja.',
  },
  {
    ref: 'E-20',
    nombre: 'Set de turbinas con maletín',
    categoria: 'Rotatorios',
    precio: 1550,
    stock: null,
    imagen: 'productos/e-20-set-turbinas-maletin.webp',
    detalle: 'Set de piezas de mano odontológicas en maletín rígido, con interior de espuma y alojamientos individuales para organizar y transportar el instrumental.',
  },
  {
    ref: 'E-21',
    nombre: 'Localizador de ápice RUITODENT',
    categoria: 'Endodoncia',
    precio: 1300,
    stock: null,
    imagen: 'productos/e-21-localizador-ruitodent.webp',
    detalle: 'Localizador de ápice con pantalla, indicador de batería y control de sonido. Presentación en caja. Venta individual.',
  },
];

export const COMBOS = [
  {
    ref: 'C-01',
    nombre: 'Endomotor NICIDENT + localizador',
    precio: 2650,
    stock: null,
    imagen: 'productos/c-01.webp',
    componentes: ['E-14', 'E-18'],
    detalle: 'Incluye 1 endomotor inalámbrico NICIDENT y 1 localizador de ápice independiente.',
  },
  {
    ref: 'C-02',
    nombre: 'Endomotor Y-SMART + localizador',
    precio: 2850,
    stock: null,
    imagen: 'productos/c-02.webp',
    componentes: ['E-01', 'E-18'],
    detalle: 'Incluye 1 endomotor inalámbrico Y-SMART y 1 localizador de ápice independiente.',
  },
];
