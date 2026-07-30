import config from '~/config.json';

export const getNavLinks = (t) => [
  {
    label: t('nav.services'),
    pathname: '/#project-1',
  },
  {
    label: t('nav.portfolio'),
    pathname: '/portfolio',
  },
  {
    label: t('nav.about'),
    pathname: '/#details',
  },
  {
    label: t('nav.contact'),
    pathname: '/contact',
  },
  {
    label: t('nav.blogs'),
    pathname: 'https://blog.salayan.com/blog',
    external: true,
  },
];

export const socialLinks = [
  {
    label: 'WhatsApp',
    url: `https://wa.me/${config.whatsapp.replace(/[^0-9]/g, '')}`,
    icon: 'whatsapp',
  },
  {
    label: 'Instagram',
    url: config.instagram,
    icon: 'instagram',
  },
  {
    label: 'Telegram',
    url: `https://t.me/${config.telegram.replace('@', '')}`,
    icon: 'telegram',
  },
  {
    label: 'Facebook',
    url: config.facebook,
    icon: 'facebook',
  },
];
