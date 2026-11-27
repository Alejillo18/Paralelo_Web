// Datos editables del sitio. Completar los canales de contacto cuando se definan.
export const site = {
  name: 'Paralelo',
  tagline: 'Creatividad que se distingue',
  title: 'Paralelo Estudio Creativo | Fotografía y video en Punilla',
  description:
    'Estudio creativo de La Falda que trabaja en todo el Valle de Punilla: fotografía gastronómica y de indumentaria, tomas con dron, video y marketing para marcas, inmobiliarias y alojamientos.',
  locale: 'es-AR',
  areas: ['La Falda', 'Valle de Punilla'],

  // Clientes con permiso para mostrarse (usuario de Instagram sin @).
  clientes: [
    'puerta9indumentaria',
    'acbox_tallerdemotos',
    'basilico.pizzeriait',
    'rossiinmobiliaria',
    'lasdostorres_',
  ],

  // Canales de contacto. Dejar vacío ('') lo que todavía no exista:
  // el botón correspondiente aparece solo cuando se completa.
  whatsapp: '', // formato internacional sin signos, ej: 5493548XXXXXX
  instagram: 'paralelo.ec', // usuario sin @
  linkedin: 'https://www.linkedin.com/company/paralelo-estudio-creativo/',
  email: '', // ej: contacto@tudominio.com
};
