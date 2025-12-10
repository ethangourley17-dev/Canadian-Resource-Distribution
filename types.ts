export interface Product {
  id: string;
  title: string;
  meshSize: string;
  description: string;
  applications: string[];
  iconName: 'Box' | 'Layers' | 'Activity';
}

export interface Service {
  title: string;
  description: string;
  iconName: 'Truck' | 'Handshake' | 'Globe' | 'ShieldCheck';
}

export interface NavItem {
  label: string;
  href: string;
}