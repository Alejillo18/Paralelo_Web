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

  // Canales de contacto. Lo que quede vacío no se muestra.
  // WhatsApp: uno por persona. Número en formato internacional sin signos (54 9 + código de área + número).
  whatsapp: [
    { nombre: 'Dylan', numero: '5493548632984' },
    { nombre: 'Nahuel', numero: '5493548401701' },
  ],
  instagram: 'paralelo.ec', // usuario sin @
  email: 'contacto.paraleloec@gmail.com',
  linkedin: 'https://www.linkedin.com/company/paralelo-estudio-creativo/',
};
