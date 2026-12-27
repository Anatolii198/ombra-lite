/* Ombra — one place to change everything about the cafe.
   Edit this file first: name, contacts, hours, currency, links. */
const CFG = {
  /* The cafe itself */
  name: 'Ombra',
  tagline: { en: 'Coffee bar', pl: 'Kawiarnia', uk: 'Кав’ярня' },

  /* Contacts. A phone written here is also used for the call button. */
  phone: '+48 22 100 20 30',
  email: 'hello@ombra.coffee',
  address: {
    en: '12 Mokotowska St, Warsaw',
    pl: 'Mokotowska 12, Warszawa',
    uk: 'вул. Мокотовська 12, Варшава'
  },
  /* A link, not an embedded map: no third-party script, no cookie banner. */
  mapUrl: 'https://maps.google.com/?q=Mokotowska+12+Warszawa',

  /* Opening hours, 24-hour clock. Use null for a closed day.
     The page works out by itself whether you are open right now. */
  hours: {
    mon: ['07:30', '19:00'],
    tue: ['07:30', '19:00'],
    wed: ['07:30', '19:00'],
    thu: ['07:30', '19:00'],
    fri: ['07:30', '21:00'],
    sat: ['09:00', '21:00'],
    sun: ['09:00', '17:00']
  },

  /* Money. Write plain numbers in the menu; this formats them.
     Change to 'EUR'/'de-DE' or 'USD'/'en-US' and every price follows. */
  currency: 'PLN',
  locale: { en: 'en-GB', pl: 'pl-PL', uk: 'uk-UA' },


  /* Social links. Leave a line empty and its icon disappears. */
  social: {
    instagram: 'https://instagram.com/',
    facebook: 'https://facebook.com/',
    tiktok: ''
  }
};
