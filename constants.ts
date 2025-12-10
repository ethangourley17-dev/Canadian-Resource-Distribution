import { Product, Service, NavItem } from './types';

export const COMPANY_NAME = "Canadian Resource Distribution";
export const COMPANY_EMAIL = "1845789ab@gmail.com";
export const COMPANY_CONTACT_NAME = "Blair Buckholtz";
export const LOCATION = "Edmonton, Alberta, Canada";

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Services', href: '#services' },
  { label: 'Sustainability', href: '#sustainability' },
  { label: 'Contact', href: '#contact' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'crumb-rubber',
    title: 'Crumb Rubber (Ambient & Cryo)',
    meshSize: '10-20 Mesh, 30-40 Mesh',
    description: 'High-purity recycled rubber granules produced from scrap tires. Available in ambient and cryogenic variants to suit specific binder requirements.',
    applications: ['Rubberized Asphalt', 'Playground Surfaces', 'Artificial Turf Infill', 'Molded Products'],
    iconName: 'Box'
  },
  {
    id: 'rubber-powder',
    title: 'Fine Rubber Powder',
    meshSize: '80 Mesh - 200 Mesh',
    description: 'Ultra-fine recycled rubber powder ideal for compounding and blending. Free of wire and fiber contamination.',
    applications: ['Rubber Compounding', 'Sealants & Coatings', 'Thermoplastic Blends', 'New Tire Manufacturing'],
    iconName: 'Layers'
  },
  {
    id: 'specialty',
    title: 'Colored & EPDM Granules',
    meshSize: 'Custom Sizes Available',
    description: 'Premium colored rubber granules for aesthetic applications requiring UV stability and specific color matching.',
    applications: ['Running Tracks', 'Landscape Mulch', 'Safety Tiles', 'Decorative Surfaces'],
    iconName: 'Activity'
  }
];

export const SERVICES: Service[] = [
  {
    title: 'Strategic Brokerage',
    description: 'We bridge the gap between granulators and end-users, ensuring you get the exact material specification needed for your production line without the administrative overhead.',
    iconName: 'Handshake'
  },
  {
    title: 'Logistics Management',
    description: 'From Edmonton to anywhere in Canada or internationally, we coordinate freight, rail, and trucking to ensure timely delivery of bulk bags or truckload quantities.',
    iconName: 'Truck'
  },
  {
    title: 'Quality Assurance',
    description: 'We verify material sheets and sieve analyses to guarantee the crumb rubber and powder you receive meets strict purity and mesh size standards.',
    iconName: 'ShieldCheck'
  },
  {
    title: 'Supply Chain Stability',
    description: 'Leveraging a vast network of recycling facilities to provide consistent volume, mitigating shortages and price volatility.',
    iconName: 'Globe'
  }
];