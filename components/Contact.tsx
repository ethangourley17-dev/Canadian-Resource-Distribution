import React from 'react';
import { Mail, User } from 'lucide-react';
import { COMPANY_CONTACT_NAME, COMPANY_EMAIL } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-brand-700 font-bold uppercase tracking-widest text-sm mb-2">Get In Touch</h2>
        <h3 className="text-3xl md:text-5xl font-display font-bold text-rubber-900 mb-12">Contact The Broker</h3>

        <div className="bg-gray-50 rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100 flex flex-col items-center justify-center">
            
            <div className="w-20 h-20 bg-brand-100 rounded-full flex items-center justify-center text-brand-600 mb-6">
                <Mail size={40} />
            </div>

            <p className="text-lg text-rubber-500 mb-8 max-w-lg">
                For inquiries regarding current inventory, bulk pricing, or logistics solutions, please email our lead broker directly.
            </p>

            <div className="space-y-6 w-full max-w-md">
                <div className="flex items-center justify-center space-x-3 text-rubber-800">
                    <User className="text-brand-600" size={24} />
                    <span className="text-xl font-bold font-display">{COMPANY_CONTACT_NAME}</span>
                </div>

                <a 
                    href={`mailto:${COMPANY_EMAIL}`}
                    className="block w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-4 px-6 rounded-lg transition-colors duration-300 shadow-md flex items-center justify-center gap-3 text-lg"
                >
                    <Mail size={24} />
                    {COMPANY_EMAIL}
                </a>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;