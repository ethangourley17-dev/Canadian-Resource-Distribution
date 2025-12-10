import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1518659526437-02160a354af3?auto=format&fit=crop&q=80" 
          alt="Industrial material processing" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-rubber-900/95 via-rubber-900/80 to-rubber-900/40"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left pt-20">
        <div className="sm:max-w-2xl">
          <div className="inline-block px-4 py-1 mb-6 rounded-full border border-brand-400/30 bg-brand-900/30 backdrop-blur-sm">
            <span className="text-brand-400 font-semibold tracking-wide text-sm uppercase">Based in Edmonton, Alberta</span>
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-display font-bold text-white mb-6 leading-tight">
            Connecting Supply with <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-200">Demand</span>
          </h1>
          
          <p className="text-xl text-gray-300 mb-10 leading-relaxed font-light">
            Canadian Resource Distribution is your premier broker for high-quality crumb rubber, rubber powder, and recycled rubber products. We streamline the path from recycling facility to finished product.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#products" 
              className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-md text-white bg-brand-700 hover:bg-brand-600 transition-all duration-300 shadow-lg shadow-brand-900/20"
            >
              View Our Material
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
            <a 
              href="#contact" 
              className="inline-flex items-center justify-center px-8 py-4 border border-white/20 backdrop-blur-sm text-base font-medium rounded-md text-white hover:bg-white/10 transition-all duration-300"
            >
              Contact Broker
            </a>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hidden sm:block">
        <div className="w-8 h-12 rounded-full border-2 border-white/30 flex items-start justify-center p-1">
          <div className="w-1 h-3 bg-white/50 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;