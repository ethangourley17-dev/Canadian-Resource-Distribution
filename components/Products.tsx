import React from 'react';
import { Box, Layers, Activity, Check } from 'lucide-react';
import { PRODUCTS } from '../constants';

const Products: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch(iconName) {
      case 'Box': return <Box className="w-8 h-8 text-white" />;
      case 'Layers': return <Layers className="w-8 h-8 text-white" />;
      case 'Activity': return <Activity className="w-8 h-8 text-white" />;
      default: return <Box className="w-8 h-8 text-white" />;
    }
  };

  return (
    <section id="products" className="py-24 bg-rubber-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
         <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1"/>
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-brand-400 font-bold uppercase tracking-widest text-sm mb-2">Our Materials</h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold mb-6">Premium Recycled Rubber</h3>
          <p className="max-w-2xl mx-auto text-gray-400 text-lg">
            Sourced from top-tier Canadian granulators, ensuring consistent particle distribution and purity for high-performance applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PRODUCTS.map((product) => (
            <div key={product.id} className="bg-rubber-800 rounded-2xl p-8 border border-rubber-700 hover:border-brand-500 transition-colors duration-300 group flex flex-col h-full">
              <div className="mb-6 inline-block p-4 rounded-xl bg-gradient-to-br from-brand-600 to-brand-800 shadow-lg group-hover:shadow-brand-500/30 transition-shadow">
                {getIcon(product.iconName)}
              </div>
              
              <h4 className="text-2xl font-bold mb-2 font-display">{product.title}</h4>
              <p className="text-brand-400 font-mono text-sm mb-4">{product.meshSize}</p>
              
              <p className="text-gray-400 mb-8 flex-grow">
                {product.description}
              </p>

              <div className="border-t border-rubber-600 pt-6">
                <span className="block text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">Ideal Applications</span>
                <ul className="space-y-3">
                  {product.applications.map((app, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-400">
                      <Check className="w-4 h-4 text-brand-500 mr-2" />
                      {app}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;