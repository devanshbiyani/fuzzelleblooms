export interface Service {
  id: string;
  name: string;
  slug: string;
  description: string;
  iconSvg: string; // SVG string
  keywords: string[];
}

export interface Location {
  id: string;
  name: string;
  slug: string;
  description: string;
}

export const services: Service[] = [
  {
    id: 'floral-gifts',
    name: 'Handcrafted Florals for Gifts',
    slug: 'florals-for-gifts',
    description: 'Create beautiful, personalized floral arrangements perfect for any occasion. Our expert florists craft bespoke bouquets using the freshest flowers, ensuring every gift is memorable and unique.',
    iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M4.098 19.902a3.75 3.75 0 0 0 5.304 0l6.401-6.402M6.75 21A3.75 3.75 0 0 1 3 17.25V4.125C3 3.504 3.504 3 4.125 3h5.25c.621 0 1.125.504 1.125 1.125v4.072M6.75 21a3.75 3.75 0 0 0 3.75-3.75V8.197M6.75 21h13.125c.621 0 1.125-.504 1.125-1.125v-5.25c0-.621-.504-1.125-1.125-1.125H12M10.5 8.197l2.88-2.88c.438-.439 1.15-.439 1.59 0l3.712 3.713c.44.44.44 1.152 0 1.592l-2.879 2.88M6.75 17.25h.008v.008H6.75v-.008Z" /></svg>`,
    keywords: ['handcrafted florals', 'floral gifts', 'personalized bouquets', 'gift flowers', 'Delhi florist'],
  },
  {
    id: 'floral-places',
    name: 'Floral Decorations for Places',
    slug: 'florals-for-places',
    description: 'Transform any space with our elegant floral decorations. From event venues to homes and offices, our custom arrangements create a stunning atmosphere that impresses and delights.',
    iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="m15.042 21.672 2.737-2.735c.39-.39.39-1.023 0-1.414l-3.131-3.131M9.752 21.672l2.737-2.735c.39-.39.39-1.023 0-1.414l-3.131-3.131M9.752 9.38l2.736 2.737c.39.39 1.023.39 1.414 0l3.131-3.131 1.717 1.717L10.295 2.141a.971.971 0 0 0-1.373 0L1.371 11.509c-.39.39-.39 1.023 0 1.414l3.131 3.131M2.328 18.648l2.737 2.735c.39.39 1.023.39 1.414 0l3.131-3.131M4.459 6.509l.563.563M9.752 6.509l.563.563M14.7 5.563l.563.563" /></svg>`,
    keywords: ['floral decorations', 'place decorations', 'venue florals', 'event flowers', 'floral installations', 'Delhi florist'],
  },
];

export const locations: Location[] = [
  {
    id: 'delhi-india',
    name: 'Delhi, India',
    slug: 'delhi-india',
    description: 'Serving clients in Delhi and surrounding areas with premium floral services.',
  },
];

export const contactDetails = {
  name: 'Fuzzelle Blooms',
  phone: '+91 98765 43210',
  email: 'info@fuzzelleblooms.com',
  address: 'Connaught Place, New Delhi, Delhi 110001, India',
  workingHours: 'Mon-Sat: 9 AM - 6 PM',
};
