import React from 'react';
import { COMPANY_NAME } from '../constants';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-rubber-900 py-12 border-t border-rubber-800">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-gray-500 text-sm">
          &copy; {year} {COMPANY_NAME}. All rights reserved.
        </p>
        <p className="text-gray-600 text-xs mt-2">
            Edmonton, Alberta, Canada
        </p>
      </div>
    </footer>
  );
};

export default Footer;