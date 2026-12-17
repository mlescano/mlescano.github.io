import { getPermalink, getBlogPermalink, getAsset } from './utils/permalinks';

export const headerData = {
  links: [
    { text: 'Alcance', href: '/#alcance' },
    { text: 'Casos', href: '/#casos' },
    { text: 'Cómo trabajo', href: '/#gestion' },
    { text: 'Recorrido', href: '/#recorrido' },
    { text: 'Trayectoria', href: '/#trayectoria' },
    { text: 'Notas', href: '/#notas' },
    { text: 'Blog', href: '/blog' },
  ],
  actions: [{ text: 'Contacto', href: '/#contacto', variant: 'primary' }],
};

export const footerData = {
  links: [],
  secondaryLinks: [
    { text: 'martinlescano.com.ar', href: getPermalink('/') },
  ],
  socialLinks: [
    { ariaLabel: 'Github', icon: 'tabler:brand-github', href: 'https://github.com/mlescano' },
    { ariaLabel: 'LinkedIn', icon: 'tabler:brand-linkedin', href: 'https://www.linkedin.com/in/martinlescano/' },
  ],
  footNote: `
    © 2026 Martín Lescano · Responsable de Área de TI
  `,
};