// Contenido del sitio. Todo sale de lumocancun.com; cambia aquí, no en los componentes.

export const contact = {
  whatsapp: '529981888048',
  whatsappLabel: '998 188 8048',
  hours: 'Lunes a sábado, de 9 a 18 h',
  instagram: 'https://www.instagram.com/_lumoarte',
  facebook: 'https://www.facebook.com/profile.php?id=61590896720550',
  maps: 'https://www.google.com/maps?cid=2574885880611067538',
};

export const waLink = (text?: string) =>
  `https://wa.me/${contact.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

// Fotos del sitio actual. Para producción, cópialas a /public y cambia esta base.
const IMG = 'https://lumocancun.com/_astro/';
export const img = (f: string) => `${IMG}${f}.webp`;
export const logo = img('logo-nav.DBPogVsw_23fG1n');

export type Work = { src: string; w: number; h: number; who: string; what: string; alt: string };

export const works: Work[] = [
  { src: img('gal-24.Bv4UdDA-_Zewz9F'), w: 1200, h: 1600, who: 'Hotel en Cancún', what: 'Unos 1,500 cuadros enmarcados para las habitaciones, producidos y entregados en un solo lote.', alt: 'Instalación de cuadros enmarcados en el pasillo de un hotel' },
  { src: img('gal-30.lKO3oLXS_1r1uil'), w: 1200, h: 1600, who: 'La Central Vinos & Licores', what: 'Señalética en acrílico negro con grabado dorado, igual en cada pieza.', alt: 'Tres letreros de acrílico negro y dorado de La Central Vinos & Licores' },
  { src: img('gal-10.CraZaOK7_Z1nhK3N'), w: 900, h: 1200, who: 'L’Oréal', what: 'Paletas de madera grabadas con el nombre de cada asistente a un evento.', alt: 'Paletas de madera grabadas con nombres' },
  { src: img('gal-32.BTfrRpHw_EOHXw'), w: 1600, h: 1200, who: 'Etiquetas de cuero', what: 'Cientos de etiquetas grabadas y cortadas en una sola lámina.', alt: 'Lámina de cuero con cientos de etiquetas grabadas a láser' },
  { src: img('gal-29.Z3dLdjY__Z18HUrb'), w: 1200, h: 1600, who: 'BeStar Generation', what: 'Placas de aluminio grabadas con el logo y la fecha del evento.', alt: 'Placas de aluminio grabadas con logo' },
  { src: img('gal-16.yt_DdRxj_ZRuQQw'), w: 1199, h: 1600, who: 'Llaveros Cancún', what: 'Una cama de impresión 3D completa, todos iguales.', alt: 'Cama de impresora 3D llena de llaveros Cancún tricolor' },
  { src: img('gal-42.WriprxMV_3nGaH'), w: 1600, h: 1200, who: 'Trofeos para un evento', what: 'Lote de trofeos dorados impresos en 3D.', alt: 'Lote de trofeos dorados impresos en 3D' },
];

export const souvenirPhoto = { src: img('gal-39.DIdbOE-t_Z17XWCL'), alt: 'Exhibidor de llaveros impresos en 3D en una tienda de souvenirs' };

export const steps = [
  { t: 'Cotización', d: 'Mándanos la pieza, la medida y cuántas necesitas. Te respondemos por WhatsApp con el precio por pieza para esa cantidad.' },
  { t: 'Aprobación', d: 'Apruebas el diseño y el material. En lotes grandes pedimos 50% de anticipo y el resto al entregar.' },
  { t: 'Producción', d: 'Casi siempre en menos de una semana. Los lotes grandes los calendarizamos contigo.' },
  { t: 'Entrega', d: 'Entregamos en Cancún y enviamos por DHL o Estafeta a Playa del Carmen, Tulum, Mérida y el resto de México.' },
  { t: 'Reposición', d: 'Guardamos tu archivo. Para repetir el lote basta un mensaje, y sale igual que el anterior.' },
];

export const faqs = [
  { q: '¿Hay pedido mínimo?', a: 'No. Pide la cantidad que necesites. Lo nuestro son los lotes de decenas a miles de piezas iguales, y entre más piezas, menor el costo por pieza.' },
  { q: '¿Cuánto tardan?', a: 'Contestamos por WhatsApp en horario de taller, de lunes a sábado de 9 a 18 h. La mayoría de los pedidos se entregan en menos de una semana.' },
  { q: '¿Cómo se paga?', a: 'Transferencia, efectivo o tarjeta. Emitimos factura (CFDI): pídela al cotizar y mándanos tus datos fiscales al confirmar.' },
  { q: '¿Cuál es el tamaño máximo?', a: 'En corte láser, 130 × 90 cm en una sola pieza; lo que sea más grande se arma en módulos. En impresión 3D, hasta 33 × 32 × 32.5 cm por pieza, también en varios colores.' },
  { q: '¿Hacen muebles o carpintería?', a: 'No. Somos un taller de fabricación digital: cortamos, grabamos e imprimimos en 3D a partir de un archivo. Tampoco imprimimos gran formato.' },
];
