import React from 'react';
import { MapPin, Target, TrendingUp } from 'lucide-react';
import { LOCATION } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <div>
            <h2 className="text-brand-700 font-bold uppercase tracking-widest text-sm mb-2">Our Company</h2>
            <h3 className="text-3xl md:text-4xl font-display font-bold text-rubber-900 mb-6">
              The Reliable Link in the Rubber Recycling Chain
            </h3>
            <p className="text-lg text-rubber-500 mb-6 leading-relaxed">
              Based out of <span className="font-semibold text-rubber-800">{LOCATION}</span>, Canadian Resource Distribution operates at the intersection of environmental responsibility and industrial necessity.
            </p>
            <p className="text-lg text-rubber-500 mb-8 leading-relaxed">
              We are not just a broker; we are supply chain partners. By understanding the unique mesh specifications and chemical properties required by manufacturers, we ensure that every shipment of crumb rubber or powder adds value to your production process while diverting waste from landfills.
            </p>

            <div className="space-y-4">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-brand-50 text-brand-700">
                    <MapPin className="h-6 w-6" />
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="text-lg leading-6 font-medium text-rubber-900">Western Canadian Hub</h4>
                  <p className="mt-2 text-base text-rubber-500">Strategically located in Alberta to serve both domestic and international markets efficiently.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-brand-50 text-brand-700">
                    <Target className="h-6 w-6" />
                  </div>
                </div>
                <div className="ml-4">
                  <h4 className="text-lg leading-6 font-medium text-rubber-900">Precision Sourcing</h4>
                  <p className="mt-2 text-base text-rubber-500">We match the exact granule size and polymer content to your technical data sheets.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <img 
                className="rounded-lg shadow-lg w-full h-64 object-cover transform translate-y-8" 
                src="https://images.unsplash.com/photo-1596796929424-4f8115594c7b?auto=format&fit=crop&q=80" 
                alt="Rubber material close up" 
              />
              <img 
                className="rounded-lg shadow-lg w-full h-64 object-cover" 
                src="https://images.unsplash.com/photo-1513828583688-601bf0456973?auto=format&fit=crop&q=80" 
                alt="Recycling facility" 
              />
            </div>
            {/* Decoration */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-brand-100 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-gray-200 rounded-full mix-blend-multiply filter blur-xl opacity-70"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;