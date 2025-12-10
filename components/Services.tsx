import React from 'react';
import { Truck, Handshake, Globe, ShieldCheck } from 'lucide-react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch(iconName) {
      case 'Truck': return <Truck className="w-6 h-6" />;
      case 'Handshake': return <Handshake className="w-6 h-6" />;
      case 'Globe': return <Globe className="w-6 h-6" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6" />;
      default: return <Truck className="w-6 h-6" />;
    }
  };

  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-brand-700 font-bold uppercase tracking-widest text-sm mb-2">What We Do</h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold text-rubber-900 mb-6">Comprehensive Brokerage Services</h3>
          <p className="max-w-2xl mx-auto text-rubber-500 text-lg">
            We simplify the recycled rubber trade. Our expertise ensures that you receive the right product, at the right time, for the right price.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
              <div className="w-12 h-12 rounded-lg bg-brand-100 text-brand-600 flex items-center justify-center mb-4">
                {getIcon(service.iconName)}
              </div>
              <h4 className="text-xl font-bold text-rubber-900 mb-3">{service.title}</h4>
              <p className="text-rubber-500 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;