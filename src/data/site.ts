// Single source of truth for business details. Edit here and every page, the footer,
// the sitemap-facing JSON-LD and the "open now" badge update together.

export const site = {
  name: 'St Leonards Mobile Repairs',
  url: 'https://stleonardsmobilerepairs.com.au',
  description:
    'Mobile phone, tablet, laptop and smart watch repairs at LG02/558 Pacific Hwy, St Leonards NSW 2065. Walk in or call 0493 594 288.',
  phone: '0493 594 288',
  phoneIntl: '+61493594288',
  email: '', // TODO: add the store email; it is shown only when set
  address: {
    street: 'LG02/558 Pacific Hwy',
    suburb: 'St Leonards',
    state: 'NSW',
    postcode: '2065',
  },
  // TODO: add real links. Empty values are hidden.
  social: { facebook: '', instagram: '', googleReviews: '' },
  // Web3Forms access key (free, https://web3forms.com). Set PUBLIC_WEB3FORMS_KEY in .env / Cloudflare.
  formKey: import.meta.env.PUBLIC_WEB3FORMS_KEY ?? '',
};

export const fullAddress = `${site.address.street}, ${site.address.suburb} ${site.address.state} ${site.address.postcode}`;
export const mapEmbedUrl = 'https://www.google.com/maps?q=-33.8235782,151.1949627&output=embed';
export const mapLinkUrl = 'https://maps.app.goo.gl/YXVXPA1JYXWs29wx7';

export const hours = [
  { day: 'Monday', open: '09:30', close: '18:00' },
  { day: 'Tuesday', open: '09:30', close: '18:00' },
  { day: 'Wednesday', open: '09:30', close: '18:00' },
  { day: 'Thursday', open: '09:30', close: '18:00' },
  { day: 'Friday', open: '09:30', close: '18:00' },
  { day: 'Saturday', open: '09:30', close: '18:00' },
  { day: 'Sunday', open: '10:00', close: '17:00' },
];

export function fmtTime(t: string) {
  const [h, m] = t.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hh = h % 12 === 0 ? 12 : h % 12;
  return `${hh}:${String(m).padStart(2, '0')} ${suffix}`;
}

export const services = [
  {
    slug: 'mobile-phone-repairs',
    title: 'Mobile phone repairs',
    icon: 'phone',
    short: 'Screens, batteries, charging ports and more for iPhone, Samsung, Google Pixel and other brands.',
    intro:
      'A cracked screen or a battery that no longer lasts the day is usually fixable. Bring your phone into our St Leonards store and we’ll look at what’s wrong and explain your options.',
    repairs: [
      'Cracked or unresponsive screen replacement',
      'Battery replacement',
      'Charging port repair',
      'Camera, speaker and microphone faults',
      'Water damage assessment',
      'Software problems and data transfer',
    ],
  },
  {
    slug: 'tablet-repairs',
    title: 'Tablet repairs',
    icon: 'tablet',
    short: 'Cracked glass, tired batteries and charging faults on iPads and Android tablets.',
    intro:
      'Tablets take a lot of knocks at home, school and work. We repair common faults on iPads and Android tablets so you can keep using the device you already have.',
    repairs: [
      'Cracked glass and screen replacement',
      'Battery replacement',
      'Charging port repair',
      'Tablet that won’t turn on or keeps restarting',
      'Software and update problems',
    ],
  },
  {
    slug: 'laptop-repairs',
    title: 'Laptop repairs',
    icon: 'laptop',
    short: 'Screen, battery, keyboard and performance repairs for Windows laptops and MacBooks.',
    intro:
      'From a broken screen to a laptop that has slowed to a crawl, we can diagnose the problem and tell you whether a repair makes sense.',
    repairs: [
      'Screen replacement',
      'Battery replacement',
      'Keyboard and trackpad faults',
      'Slow performance and operating system reinstall',
      'Overheating and fan cleaning',
      'Charging and power faults',
    ],
  },
  {
    slug: 'smart-watch-repairs',
    title: 'Smart watch repairs',
    icon: 'watch',
    short: 'Screen and battery repairs for Apple Watch, Samsung Galaxy Watch and other smart watches.',
    intro:
      'Small devices need careful hands. Ask us about repairs for your Apple Watch, Galaxy Watch or other smart watch.',
    repairs: [
      'Cracked screen or glass',
      'Battery replacement',
      'Charging problems',
      'Button faults',
    ],
  },
];

export const reasons = [
  { icon: 'wrench', title: 'Experienced technicians', text: 'Repairs are done in store by people who fix phones, tablets and laptops every day.' },
  { icon: 'tag', title: 'Clear, fair pricing', text: 'We tell you what is wrong and what it costs before any work starts.' },
  { icon: 'shield', title: 'Repairs backed by a warranty', text: 'Ask in store about the warranty that comes with your repair.' }, // TODO: state exact warranty terms
];

export const schemaHours = hours.map((h) => ({
  '@type': 'OpeningHoursSpecification',
  dayOfWeek: h.day,
  opens: h.open,
  closes: h.close,
}));
