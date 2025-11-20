import React from 'react';
import { CONTENT } from '../constants';

export const Footer: React.FC = () => {
  const links = ['Products', 'Docs', 'Pricing', 'Trust Center', 'Careers', 'Contact'];

  return (
    <footer className="bg-slate-900 py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="text-slate-400 text-sm mb-4 md:mb-0">
          © {new Date().getFullYear()} GenAI Execution Partner.
        </div>
        <div className="flex space-x-6 mb-4 md:mb-0">
          {links.map(link => (
            <a key={link} href="#" className="text-slate-400 hover:text-white text-sm transition-colors">
              {link}
            </a>
          ))}
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 text-center md:text-right">
        <p className="text-xs text-slate-600">
          {CONTENT.legal.footerPrivacy}
        </p>
      </div>
    </footer>
  );
};