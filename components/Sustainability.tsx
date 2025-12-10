import React from 'react';

const Sustainability: React.FC = () => {
  return (
    <section id="sustainability" className="relative py-24 bg-brand-900">
        <div className="absolute inset-0 overflow-hidden">
            <img 
                src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80"
                alt="Green forest texture" 
                className="w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-brand-900/80"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
            <div className="max-w-3xl mx-auto">
                <h2 className="text-3xl md:text-5xl font-display font-bold mb-8">Circular Economy in Action</h2>
                <div className="w-24 h-1 bg-brand-400 mx-auto mb-8"></div>
                <p className="text-xl leading-relaxed text-brand-50 mb-12">
                    Every pound of crumb rubber we distribute represents a tire diverted from a landfill. At Canadian Resource Distribution, we are proud to be a vital cog in the global effort to reduce waste and repurpose valuable materials.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="p-6 border border-white/20 rounded-lg backdrop-blur-sm">
                        <div className="text-4xl font-bold text-brand-300 mb-2">100%</div>
                        <div className="text-sm font-medium uppercase tracking-wider">Recycled Content</div>
                    </div>
                    <div className="p-6 border border-white/20 rounded-lg backdrop-blur-sm">
                        <div className="text-4xl font-bold text-brand-300 mb-2">Zero</div>
                        <div className="text-sm font-medium uppercase tracking-wider">Waste Philosophy</div>
                    </div>
                    <div className="p-6 border border-white/20 rounded-lg backdrop-blur-sm">
                        <div className="text-4xl font-bold text-brand-300 mb-2">Nationwide</div>
                        <div className="text-sm font-medium uppercase tracking-wider">Impact</div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
};

export default Sustainability;