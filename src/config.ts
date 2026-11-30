// Datos personales del sitio. Cambia aquí tus links y servicios;
// el resto del sitio los toma de este archivo.

export const site = {
  name: 'Edgardo',
  handle: '~/edgardo',

  // Links de la barra lateral y de la página de contacto.
  // Déjalos vacíos ('') para ocultarlos hasta tener la URL real.
  links: {
    github: '', // p. ej. 'https://github.com/tu-usuario'
    linkedin: '', // p. ej. 'https://www.linkedin.com/in/tu-usuario'
  },

  // CV descargable: pon el PDF en /public (p. ej. public/cv-edgardo.pdf)
  // y escribe aquí su ruta ('/cv-edgardo.pdf'). Vacío = se oculta el botón.
  cv: '',

  // Formulario de contacto: crea un formulario gratis en https://formspree.io
  // y copia su ID (lo que va después de /f/ en la URL) en la variable de
  // entorno PUBLIC_FORMSPREE_ID (archivo .env o variable del repo en GitHub).
  formspreeId: import.meta.env.PUBLIC_FORMSPREE_ID ?? '',
};
